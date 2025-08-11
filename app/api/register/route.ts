import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const connection = await db.getConnection();
  await connection.beginTransaction();

  try {
    const { firstName, lastName, email, phoneNumber, username, password, confirmPassword } = await req.json();

    // Validate input
    if (!firstName || !lastName || !email || !phoneNumber || !username || !password || !confirmPassword) {
      return NextResponse.json({ message: "Please complete all fields" }, { status: 400 });
    }
    
    if (password !== confirmPassword) {
        return NextResponse.json({ message: "Password doesn't match" }, { status: 400 });
    }

    // Check if user already exists
    const [existingUsername] = await connection.query("SELECT * FROM users WHERE username = ?", [username]);
    const [existingEmailPhone] = await connection.query("SELECT * FROM user_contact WHERE email_address = ? OR phone_number = ?", 
        [email, phoneNumber]);

    if (Array.isArray(existingUsername) && existingUsername.length > 0) {
      return NextResponse.json({ message: "Username already taken" }, { status: 400 });
    }

    if (Array.isArray(existingEmailPhone) && existingEmailPhone.length > 0) {
      return NextResponse.json({ message: "Email or phone already exists" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user into database
    const [userResult] = await connection.query("INSERT INTO users (username, password, role_id) VALUES (?, ?, ?)", [
      username,
      hashedPassword,
      2,
    ]);

    const userId = (userResult as any).insertId;
    
    console.log('INSERTED USER: ', userResult, userId);

    // Insert contact info into `user_contact` table
    await connection.query(
      "INSERT INTO user_contact (user_id, first_name, last_name, email_address, phone_number) VALUES (?, ?, ?, ? ,?)",
      [userId, firstName, lastName, email, phoneNumber]
    );

    await connection.query(
      "INSERT INTO payment_method (user_id, payment_type_id, is_default) VALUES (?, ?, ?)",
      [userId, 1, true]
    );

    await connection.commit(); // Commit transaction

    return NextResponse.json({ message: "User registered successfully" }, { status: 200 });

  } catch (error) {
    await connection.rollback();
    console.error("Registration error:", error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  } finally {
    connection.release();
  }
}