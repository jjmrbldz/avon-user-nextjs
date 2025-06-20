import c from 'ansi-colors'
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const SECRET_KEY = process.env.JWT_SECRET || "my_secret_key";

export async function POST(req: Request) {
  try {
    const token = await req.json();
    if (!token) return NextResponse.json(null, { status: 401 });

    const decoded = jwt.verify(token, SECRET_KEY) as jwt.JwtPayload;
    console.log(c.greenBright.bold("✅ VALID TOKEN"))
    return NextResponse.json(decoded, {status: 200});
    
  } catch (error) {
    ((await cookies()).delete('userToken'))
    console.log(c.bgRed.bold("[ERROR]:"), c.red.bold("❌ Token Verification Failed!"), c.dim.italic("It's either expired or invalid"));
    return NextResponse.json(null, { status: 401 });
  }
}