"use server"

import { ValidateToken } from "@/app/actions";
import { SelectProps } from "@/components/select";
import { db } from "@/lib/db";
import { PaymentMethodFormData, UserAddress, UserPaymentMethod, Users } from "@/lib/types";
import { ActionResult, UpdateDefaultPaymentMethodAction } from "@/lib/types/Action";
import { revalidatePath } from "next/cache";


export async function getPaymentMethod(id?: string): Promise<UserPaymentMethod | UserPaymentMethod[] | null> {
  console.log('Payment method ID',id);
  const user =  await ValidateToken();
  if (!user) return null;

  const connection = await db.getConnection();
  try {
    const [result] = await connection.execute(`
      SELECT 
        pm.id AS paymentMethodID,
        pm.user_id AS userID,
        pm.is_default AS isDefault,
        pm.payment_type_id AS paymentTypeID,
        pm.account_number AS accountNumber,
        pt.value,
        pt.status_id AS paymentTypeStatusID,
        pts.value AS paymentTypeStatusValue
      FROM payment_method pm
      LEFT JOIN payment_type pt ON pt.id = pm.payment_type_id 
      LEFT JOIN payment_type_status pts ON pt.status_id = pts.id 
      ${
        id ? 
        'WHERE pm.id = ? AND pm.user_id = ?' :
        'WHERE pm.user_id = ?'
      }
      
      `, 
      id ? [id, user.id] : [user.id]
      
    );
    
    if ((result as UserPaymentMethod[]).length === 0) return null;
    const formattedResult = (result as UserPaymentMethod[]).map((row: UserPaymentMethod) => ({
      ...row,
      isDefault: Boolean(row.isDefault)
    }));
    console.log('Payment methods',formattedResult)
    return id ? (formattedResult[0] || null) : (formattedResult || null);
  } catch (error) {
    console.error("Error getting user:", error);
    return null;
  } finally {
    connection.release();
  }
}

export async function updatePaymentMethod(data: PaymentMethodFormData): Promise<ActionResult> {
  const user: Users = await ValidateToken();
  if (!user) return {message: 'User not found!', success: false};

  const connection = await db.getConnection();

  try {
    
    const {
      paymentMethodID,
      paymentTypeID,
      // isDefault,
      accountNumber,
    } = data;

    console.log('updatePaymentMethod data', data)

    await connection.beginTransaction();

    if (!paymentMethodID) {
      connection.execute(
        `
          INSERT INTO
          payment_method
          (user_id, payment_type_id, account_number)
          VALUES
          (?, ?, ?)
        `,
        [user.id, paymentTypeID, accountNumber]
      );

    } else {
      await connection.execute(
        `
          UPDATE 
          payment_method 
          SET 
          payment_type_id = ?, 
          account_number = ?
          WHERE id = ?
        `,
        [paymentTypeID, accountNumber, paymentMethodID]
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

export async function updateDefaultPayment(data: UpdateDefaultPaymentMethodAction): Promise<ActionResult> {
  const user: Users = await ValidateToken();
  if (!user) return {message: 'User not found!', success: false};

  const connection = await db.getConnection();

  try {
    
    const {
      paymentMethodID,
      isDefault,
    } = data;

    await connection.beginTransaction();

    await connection.execute(
      `
        UPDATE payment_method 
        SET is_default = CASE 
          WHEN id = ? THEN TRUE 
          ELSE FALSE 
        END
        WHERE user_id = ?
      `,
      [paymentMethodID, user.id]
    );

    

    await connection.commit();
    revalidatePath("/account/payment-methods");
    return {message: 'Success', success: true}; 
  } catch (error) {
    await connection.rollback();
    return {message: 'Failed', success: false}; 
  } finally {
    connection.release();
  }
}

export async function getPaymentOptions(): Promise<SelectProps['options']> {
  const connection = await db.getConnection();
  
  try {
    const [paymentOptions] = await connection.query(`SELECT * FROM payment_type`);
    console.log('PAYMENT TYPE OPTIONS', paymentOptions)
    const payments = (paymentOptions as any[]).map(item => ({label: item.value, value: item.id}))

    return payments.filter(item => item.value !== 1) as SelectProps['options'];
  } catch (error) {
    return [] as SelectProps['options'];
  } finally {
    connection.release();
  }
}