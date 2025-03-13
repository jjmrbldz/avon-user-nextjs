'use server'

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";
import { Users } from "./types";

const SECRET_KEY = process.env.JWT_SECRET || "my_secret_key";

export async function LogoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('token'); // Clear the auth token
  redirect("/"); // Redirect to home page
}

export async function ValidateToken() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      console.log("No token found");
      return null;
    }

    const decoded = jwt.verify(token, SECRET_KEY) as jwt.JwtPayload;

    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      console.log("Token has expired");
      return null;
    }

    console.log('Decoded Token: ', decoded)

    return decoded as unknown as Users;
  } catch (error) {
    console.error("Error validating token:", error);
    redirect('/');
    return null;
  }
}