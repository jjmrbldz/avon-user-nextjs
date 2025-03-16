import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { db } from "@/lib/db";
import { Users } from "@/lib/types";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { signJWT } from "@/app/actions";

export async function POST(req: Request) {
  const connection = await db.getConnection();
  await connection.beginTransaction();

  try {
    const cookieStore = await cookies();
    const { username, password } = await req.json();

    // Validate input
    if ( !username || !password ) {
      return NextResponse.json({ message: "Please complete all fields" }, { status: 400 });
    }


    // Check if user already exists
    const [row] = await connection.query("SELECT * FROM users WHERE username = ?", [username]);

    const user = row as unknown as Users[];

    console.log('USER',user);

    if (user.length === 0) {
        return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const validPassword = await bcrypt.compare(password, user[0]?.password ?? "");

    if (!validPassword) {
    return NextResponse.json({ message: "Incorrect password" }, {status: 400});
    }

    const token = await signJWT({ id: user[0].id, username: user[0].username })

    // const token = jwt.sign({ id: user[0].id, username: user[0].username }, process.env.JWT_SECRET ?? "my_secret_key", {
    //   expiresIn: "1h",
    // });

    await connection.commit();
    // cookieStore.set('token', token);

    return NextResponse.json({ message: "Login successful", token }, {status: 200});

  } catch (error) {
    await connection.rollback();
    console.error("Login error:", error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  } finally {
    connection.release();
  }
}