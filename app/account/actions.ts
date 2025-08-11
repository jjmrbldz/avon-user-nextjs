'use server'

import { db } from "@/lib/db";
import { AddressFormData, InformationFormData, Users } from "@/lib/types";
import { signJWT, ValidateToken } from "../actions";
import bcrypt from "bcrypt";
import c from "ansi-colors";
import { ActionResult, UpdateDefaultAddressAction } from "@/lib/types/Action";
import { revalidatePath } from "next/cache";

export async function getUser() {
  const user =  await ValidateToken();
  if (!user) return;

  const connection = await db.getConnection();
  try {

    const {id} = user;

    const [result] = await connection.execute(`
      SELECT 
      u.id,
      u.username,
      uc.first_name AS firstName,
      uc.last_name AS lastName,
      uc.email_address AS emailAddress,
      uc.phone_number AS phoneNumber,
      COALESCE(
        IF(COUNT(a.id) = 0, JSON_ARRAY(), 
          JSON_ARRAYAGG(
            JSON_OBJECT(
              'userID', ua.user_id,
              'addressID', a.id,
              'isDefault', ua.is_default = 1,
              'label', ua.label,
              'unitNumber', a.unit_number,
              'street', a.street,
              'adressLine1', a.address_line1,
              'adressLine2', a.address_line2,
              'city', a.city,
              'region', a.region,
              'postalCode', a.postal_code,
              'countryID', c.id,
              'countryName', c.name
            )
          )
        ), JSON_ARRAY()
      ) AS address
      FROM users u
      LEFT JOIN user_contact uc ON uc.user_id = u.id
      LEFT JOIN user_address ua ON ua.user_id = u.id
      LEFT JOIN address a ON a.id = ua.address_id 
      LEFT JOIN country c ON c.id = a.country_id 
      WHERE u.id = ?
      GROUP BY u.id, u.username, uc.first_name, uc.last_name, uc.email_address;
      `, 
      [id]
    );

    if ((result as Users[]).length === 0) return null;
    // console.log((result as Users[])[0])
    return (result as Users[])[0];
  } catch (error) {
    console.error("Error getting user:", error);
    return null;
  } finally {
    connection.release();
  }
}

export async function updateUser(data: InformationFormData): Promise<ActionResult> {
  const connection = await db.getConnection();
  try {

    const {
      id, 
      username, 
      password, 
      firstName, 
      lastName, 
      emailAddress, 
      phoneNumber
    } = {
      id: data.id,
      username: data.username?.trim(),
      password: data.password?.trim(),
      firstName: data.firstName?.trim(),
      lastName: data.lastName?.trim(),
      emailAddress: data.emailAddress?.trim(),
      phoneNumber: data.phoneNumber?.trim(),
    };

    if (!id) return {message: 'User not found!', success: false};

    if (password && password.length < 6) return {message: 'Password must be at least six (6) characters!', success: false};

    if (!username
      || !firstName
      || !lastName
      || !emailAddress
      || !phoneNumber
    ) {
      return {message: 'Missing required fields!', success: false};
    }

    const newPassword = password ? await bcrypt.hash(password, 10) : null;

    await connection.beginTransaction();

    let result01;

    if (newPassword) {
      result01 = await connection.execute(
        `UPDATE users SET username = ?, password = ? WHERE id = ?`,
        [username, newPassword, id]
      );
    } else {
      result01 = await connection.execute(
        `UPDATE users SET username = ? WHERE id = ?`,
        [username, id]
      );
    }

    // console.log(c.blue("Result01 (User):"), result01);
  
    const result02 = await connection.execute(
      `UPDATE user_contact SET first_name = ?, last_name = ?, email_address = ?, phone_number = ? WHERE user_id = ?`,
      [firstName, lastName, emailAddress, phoneNumber, id]
    );

    // console.log(c.magenta("Result02 (Contact):"), result02);
    
    if ((result01 as any).affectedRows === 0 || (result02 as any).affectedRows === 0) {
      return {message: "User not found, no changes made", success: false };
    }
    
    await connection.commit();
    await signJWT({ id, username });

    return {message: 'Information updated successfully!', success: true};
  } catch (error) {
    console.error(error);
    await connection.rollback();
    return {message: 'Something went wrong', success: false};
  } finally {
    connection.release();
  }
}

export async function updateUserAddress(data: AddressFormData): Promise<ActionResult> {
  const user: Users = await ValidateToken();
  if (!user) return {message: 'User not found!', success: false};

  const connection = await db.getConnection();
  console.log(c.blue("User:"), user);
  console.log(c.magenta("User Address Payload:"), data);

  try {
    
    const {
      addressID,
      // isDefault,
      label,
      unitNumber,
      street,
      adressLine1 = "",
      adressLine2 = "",
      city,
      region,
      postalCode,
      countryID,
    } = data;

    await connection.beginTransaction();

    
    const [userAddressResult] = await connection.query('SELECT * FROM user_address where user_id = ?', [user.id]);
    const setDefaultAddress: boolean = (userAddressResult as []).length > 0 && (userAddressResult as any[]).some(item => item.is_default) ? false : true;
    console.log(setDefaultAddress, userAddressResult);

    if (!addressID) {
      const [addressInsertResult] = await connection.execute(
        `
          INSERT INTO
          address
          (unit_number, street, address_line1, address_line2, city, region, postal_code, country_id)
          VALUES
          (?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [unitNumber, street, adressLine1, adressLine2, city, region, postalCode, countryID]
      );

      const addressInsertID: number = (addressInsertResult as any).insertId;

      const [userAddressInsertResult] = await connection.execute(
        `
          INSERT INTO
          user_address
          (user_id, address_id, is_default, label)
          VALUES
          (?, ?, ?, ?)
        `,
        [user.id, addressInsertID, setDefaultAddress, label]
      );
    } else {
      const [addressUpdateResult] = await connection.execute(
        `
          UPDATE 
          address 
          SET 
          unit_number = ?, 
          street = ?,
          address_line1 = ?,
          address_line2 = ?,
          city = ?, 
          region = ?, 
          postal_code = ?, 
          country_id = ? 
          WHERE id = ?
        `,
        [unitNumber, street, adressLine1, adressLine2, city, region, postalCode, countryID, addressID]
      );

      const [userAddressUpdateResult] = await connection.execute(
        `
          UPDATE 
          user_address 
          SET 
          label = ?
          WHERE user_id = ? 
          AND address_id = ?
        `,
        [label, user.id, addressID]
      );

    }

    await connection.commit();
    return {message: 'Success', success: true}; 
  } catch (error) {
    console.error(error)
    await connection.rollback();
    return {message: 'Failed', success: false}; 
  } finally {
    connection.release();
  }
}

export async function updateDefaultAddress(data: UpdateDefaultAddressAction): Promise<ActionResult> {
  const user: Users = await ValidateToken();
  if (!user) return {message: 'User not found!', success: false};

  const connection = await db.getConnection();
  console.log(c.blue("User:"), user);
  console.log(c.magenta("User Address Payload:"), data);

  try {
    
    const {
      addressID,
      isDefault,
    } = data;

    await connection.beginTransaction();

    await connection.execute(
      `
        UPDATE user_address 
        SET is_default = CASE 
          WHEN address_id = ? THEN TRUE 
          ELSE FALSE 
        END
        WHERE user_id = ?
      `,
      [addressID, user.id]
    );

    

    await connection.commit();
    revalidatePath("/account/address");
    return {message: 'Success', success: true}; 
  } catch (error) {
    await connection.rollback();
    return {message: 'Failed', success: false}; 
  } finally {
    connection.release();
  }
}