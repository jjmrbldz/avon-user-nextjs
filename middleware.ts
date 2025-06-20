import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import c from 'ansi-colors'

export async function middleware(req: NextRequest) {
  const protectedRoutes = ["/account", "/cart"];
  const cookieStore = await cookies();
  const token = cookieStore.get("userToken")?.value;
  
  if (token) {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/validateToken`, {
        method: 'POST',
        body: JSON.stringify(token)
      });

      if (res.status === 200) {
        if (req.nextUrl.pathname === '/login' || req.nextUrl.pathname === '/register') {
          return NextResponse.redirect(new URL("/", req.url));
        } else {
          return NextResponse.next();
        }
      } else {
        cookieStore.delete('userToken');
        return NextResponse.redirect(new URL("/login", req.url));
      }
    } catch (error) {
      cookieStore.delete('userToken');
      console.error(error);
      return NextResponse.redirect(new URL("/login", req.url)); 
    }
  } else {
    if (protectedRoutes.some((route) => req.nextUrl.pathname.startsWith(route))) {
      console.log(c.bgYellowBright.bold("[WARNING]:"), c.yellow.bold("🚫 Accessing Protected Route"), c.dim.italic("Redirecting to Login"));
      if (!token) {
        return NextResponse.redirect(new URL("/login", req.url));
      }
    }
    
    return NextResponse.next();
  }

}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}