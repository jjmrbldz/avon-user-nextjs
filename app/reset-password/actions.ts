"use server"

import { db } from "@/lib/db";
import bcrypt from "bcrypt";
import { sendMail } from "../actions";
import { passwordResetSuccessEmailTemplate } from "@/lib/utils";
import { revalidatePath } from "next/cache";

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
      AND token = ? 
      AND is_used = 0 
      AND is_confirmed = 1 
      AND expires_at > NOW()
      `, 
      [userID, token]
    );

    if ((resetExistResult as any[]).length === 0) return {success: false, message: "Password reset link seems to be expired or already used."};

    if (password && password.length < 6) return {success: false, message: 'Password must be at least six (6) characters!'};

    const newPassword = await bcrypt.hash(password, 10);

    await connection.beginTransaction();

    await connection.execute(
      `UPDATE users SET password = ? WHERE id = ?`,
      [newPassword, userID]
    ); 

    await connection.execute(
      `UPDATE password_resets SET is_used = 1 WHERE token = ?`,
      [token]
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
    const [tokensResult] = await connection.execute(`SELECT * FROM password_resets WHERE is_used = 0 AND expires_at > NOW() AND token = ?`, [token]);

    if ((tokensResult as any[]).length === 0) return {success: false, message: "Sorry, your OTP confirmation code seems to be expired or already used."};

    const {user_id, expires_at, is_confirmed} = (tokensResult as any[])[0];
  
    const isConfirmed = is_confirmed === 1;

    return {success: true, message: "Password reset request is valid", data: { userID: user_id, expiresAt: expires_at, isConfirmed } };
  } catch (error) {
    console.error(error);
    return {success: false, message: "Something went wrong"};
  } finally {
    connection.release();
  }
}

export async function confirmOTP(token: string, otp: string) {
  const connection = await db.getConnection();

  try {
    const [otpResult] = await connection.execute(`SELECT * FROM password_resets WHERE is_used = 0 AND is_confirmed = 0 AND expires_at > NOW() AND token = ?`, [token]);

    if ((otpResult as any[]).length === 0) return {success: false, message: "Failed to confirm OTP, it seems to be expired or already used."};

    const hashedOTP =  (otpResult as any[])[0].otp;
    
    const isOTPCorrect = await bcrypt.compare(otp, hashedOTP);

    if (!isOTPCorrect) return {success: false, message: "You have entered incorrect OTP."};

    await connection.beginTransaction();
    await connection.execute(`
      UPDATE password_resets SET is_confirmed = 1 WHERE token = ?
    `, [token]);

    await connection.commit();
    revalidatePath('/reset-password');
    return {success: true, message: "OTP confirmed." };
  } catch (error) {
    console.error(error);
    await connection.rollback();
    return {success: false, message: "Something went wrong"};
  } finally {
    connection.release();
  }
}