"use server"

import { db } from "@/lib/db";
import { randomBytes } from "crypto";
import bcrypt from "bcrypt";
import { generateCode, sendMail, sendSMS } from "../actions";
import { passwordResetEmailTemplate, verificationCodeEmailTemplate } from "@/lib/utils";

export async function sendPasswordResetLink(email: string) {
   const connection = await db.getConnection();
    try {

      const [accountResult] = await connection.query("SELECT user_id, first_name FROM user_contact WHERE email_address = ?", [email]);

      const userID = (accountResult as any[])[0].user_id;
      const fName = (accountResult as any[])[0].first_name;

      if ((accountResult as any[]).length === 0) {
        return {
          success: true,
          message: "Password reset link has been sent to your email, make sure to check your spam/junk folder.",
        };
      }

      const [resetExistResult] = await connection.execute(
        `SELECT * FROM password_resets 
        WHERE user_id = ? 
        AND is_used = 0 
        AND expires_at > NOW()
        ORDER BY expires_at DESC 
        LIMIT 1`, 
        [userID]
      );

      const hasPendingRequest = (resetExistResult as any[]).length > 0;

      if (hasPendingRequest) return {success: false, message: "We've already sent your password reset link to your email. If you can't see password reset link in your inbox, try to check your spam/junk folder."}; 

      const token = randomBytes(16).toString('hex');
      const hashedToken = await bcrypt.hash(token, 10);
      const expiration = new Date(Date.now() + 15 * 60 * 1000);
      const resetLink = `${process.env.NEXT_PUBLIC_BASE_URL}/reset-password?token=${token}`;

      console.log(userID, token, hashedToken, expiration, resetLink);

      await connection.beginTransaction();

      await connection.execute(`
        INSERT INTO password_resets 
        (user_id, token, expires_at) 
        VALUES 
        (?, ?, ?)
      `, [userID, hashedToken, expiration])

      await connection.commit();

      await sendMail(email, "Reset your password", passwordResetEmailTemplate(resetLink, fName));

      return {success: true, message: "Password reset link has been sent to your email, make sure to check your spam/junk folder."};
    } catch (error) {
      console.error(error);
      await connection.rollback();
      return {success: false, message: "Something went wrong."};
    } finally {
      connection.release();
    }
}


export async function sendPasswordResetOTP(type: string, email: string, phone: string) {
   const connection = await db.getConnection();
    try {

      const [accountResult] = await connection.execute(`
        SELECT user_id, first_name 
        FROM user_contact
        ${type === "email" ? 'WHERE email_address = ?' : 'WHERE phone_number = ?' }
      `, [
        type === "email" ? email : phone
      ]);
      
      if ((accountResult as any[]).length === 0) {
        return {
          success: true,
          message: `OTP confirmation has been sent to your ${ type === "email" ? 'email, make sure to check your spam/junk folder.' : 'phone number.'}`,
        };
      }
      
      const userID = (accountResult as any[])[0].user_id;
      const fName = (accountResult as any[])[0].first_name;

      const [resetExistResult] = await connection.execute(
        `SELECT * FROM password_resets 
        WHERE user_id = ? 
        AND is_used = 0 
        AND is_confirmed = 0 
        AND expires_at > NOW()
        ORDER BY expires_at DESC 
        LIMIT 1`, 
        [userID]
      );

      const hasPendingRequest = (resetExistResult as any[]).length > 0;

      if (hasPendingRequest) return {success: false, message: `We've already sent an OTP confirmation to your ${ type === "email" ? "email. If you can't see password reset link in your inbox, try to check your spam/junk folder." : "phone number"}`}; 

      const token = randomBytes(16).toString('hex');
      const otp = await generateCode();
      const hashedOTP = await bcrypt.hash(otp, 10);
      const expiration = new Date(Date.now() + 5 * 60 * 1000);
      const resetLink = `${process.env.NEXT_PUBLIC_BASE_URL}/reset-password/${token}`;

      await connection.beginTransaction();

      await connection.execute(`
        INSERT INTO password_resets 
        (user_id, token, otp, expires_at) 
        VALUES 
        (?, ?, ?, ?)
      `, [userID, token, hashedOTP, expiration])

      await connection.commit();
      
      if (type === "email") await sendMail(email, "OTP Confirmation to reset your password", verificationCodeEmailTemplate(otp, fName, resetLink));
      if (type === "sms") await sendSMS(phone, `Your one-time PIN is ${otp}. This code will be valid for five minutes. For your security, never share your OTP to anyone.`);
      

      return {
        success: true, 
        message: `OTP confirmation has been sent to ${type === "email" ? 'your email, make sure to check your spam/junk folder' : 'phone number'}.`,
        token
      };
    } catch (error) {
      console.error(error);
      await connection.rollback();
      return {success: false, message: "Something went wrong."};
    } finally {
      connection.release();
    }
}