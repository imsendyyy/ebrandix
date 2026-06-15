import { NextResponse } from "next/server";

export function middleware(req: any) {
    const token = req.cookies.get("admin_token")?.value;
    const path = req.nextUrl.pathname;

    // ✅ Allow login page always
    if (path === "/admin/login") {
        return NextResponse.next();
    }

    // ✅ Protect admin routes
    if (path.startsWith("/admin")) {
        if (!token) {
            return NextResponse.redirect(new URL("/admin/login", req.url));
        }

        return NextResponse.next();
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*"],
};