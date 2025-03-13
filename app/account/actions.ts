'use server'

import { db } from "@/lib/db";
import { Users } from "@/lib/types";
import { ValidateToken } from "@/lib/actions";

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
              'addressID', a.id,
              'isDefault', ua.is_default,
              'unitNumber', a.unit_number,
              'street', a.street,
              'adressLine1', a.address_line1,
              'adressLine2', a.address_line2,
              'city', a.city,
              'region', a.region,
              'postalCode', a.postal_code,
              'countryID', a.country_id
            )
          )
        ), JSON_ARRAY()
      ) AS address
      FROM users u
      LEFT JOIN user_contact uc ON uc.user_id = u.id
      LEFT JOIN user_address ua ON ua.user_id = u.id
      LEFT JOIN address a ON a.id = ua.address_id 
      WHERE u.id = ?
      GROUP BY u.id, u.username, uc.first_name, uc.last_name, uc.email_address;
      `, 
      [id]
    );

    if ((result as Users[]).length === 0) return null;

    return (result as Users[])[0];
  } catch (error) {
    console.error("Error getting user:", error);
    return null;
  } finally {
    connection.release();
  }
}

export async function updateUser(data: Users) {
  try {
    console.log(data)
    return null
  } catch (error) {
    console.error(error)
  }
}
