"use server"

import { db } from "@/lib/db";
import bcrypt from "bcrypt";
import { sendMail } from "../actions";
import { passwordResetSuccessEmailTemplate } from "@/lib/utils";

export async function resetPassword({userID, password, token} : {userID: number; password: string; token: string}) {
  const connection = await db.getConnection();
  try {

    const [accountResult] = await connection.execute(`
      SELECT user_id, first_name, email_address FROM user_contact WHERE user_id = ?
    `, [userID]);

    if ((accountResult as any[]).length === 0) {
      return {
        success: false,
        message: "Account not found!",
      };
    }

    const fName = (accountResult as any[])[0].first_name;
    const emailAddress = (accountResult as any[])[0].email_address;

    const [resetExistResult] = await connection.execute(
      `SELECT * FROM password_resets 
      WHERE user_id = ? 
      AND is_used = 0 
      AND expires_at > NOW()
      ORDER BY expires_at DESC 
      LIMIT 1`, 
      [userID]
    );

    if ((resetExistResult as any[]).length === 0) return {success: false, message: "Password reset link seems to be expired or already used."};

    const passwordResetID = (resetExistResult as any[])[0].id;

    if (password && password.length < 6) return {success: false, message: 'Password must be at least six (6) characters!'};

    const newPassword = await bcrypt.hash(password, 10);

    await connection.beginTransaction();

    await connection.execute(
      `UPDATE users SET password = ? WHERE id = ?`,
      [newPassword, userID]
    ); 

    await connection.execute(
      `UPDATE password_resets SET is_used = 1 WHERE id = ?`,
      [passwordResetID]
    ); 

    await connection.commit();

    await sendMail(emailAddress, "Password reset success", passwordResetSuccessEmailTemplate(fName));

    return {success: true, message: "Password reset success! You can login now with your new password"};
  } catch (error) {
    console.error(error);
    await connection.rollback();
    return {success: false, message: "Something went wrong."};
  } finally {
    connection.release();
  }
}

export async function validateResetPasswordToken(token: string) {
  const connection = await db.getConnection();

  try {
    const [tokensResult] = await connection.execute(`SELECT * FROM password_resets WHERE is_used = 0 AND expires_at > NOW()`);
    
    let matchedEntry = null;
    for (const row of tokensResult as any[]) {
      const match = await bcrypt.compare(token, row.token);
      if (match) {
        matchedEntry = row;
        break;
      }
    }

    if (!matchedEntry) return {success: false, message: "Sorry, your request seems to be expired or already used."};

    console.log('VALIDATE RESET TOKEN', matchedEntry);
    return {success: true, message: "Password reset link is valid", data: { userID: matchedEntry.user_id}};
  } catch (error) {
    console.error(error);
    return {success: false, message: "Something went wrong"};
  } finally {
    connection.release();
  }
}