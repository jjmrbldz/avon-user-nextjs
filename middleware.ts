import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET || "my_secret_key";

export function middleware(req: NextRequest) {
  console.log('middleware is running')
  const protectedRoutes = ["/account"];
  const token = req.cookies.get("token")?.value;
  console.log(token, SECRET_KEY)
  if (token) {
    if (req.nextUrl.pathname === '/login' || req.nextUrl.pathname === '/register') {
      return NextResponse.redirect(new URL("/", req.url));
    }
  } else {
    if (protectedRoutes.some((route) => req.nextUrl.pathname.startsWith(route))) {
      // Get token from cookies
  
      if (!token) {
        return NextResponse.redirect(new URL("/login", req.url));
      }
  
      try {
        jwt.verify(token, SECRET_KEY);
        return NextResponse.next(); // Token is valid, allow request
      } catch (error) {
        return NextResponse.redirect(new URL("/login", req.url)); // Invalid token
      }
    }
    
    return NextResponse.next();
  }

}