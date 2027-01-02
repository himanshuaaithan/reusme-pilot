import { NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl
    const token = request.cookies.get('token')?.value

    const isAuthRoute = pathname.startsWith('/ui/auth/')
    const isDashboardRoute = pathname.startsWith('/ui/dashboard/')

    if (pathname === '/' && token) {
        return NextResponse.redirect(new URL('/ui/dashboard/homepage', request.url))
    }

    if (pathname === '/' && !token) {
        return NextResponse.redirect(new URL('/ui/auth/login', request.url))
    }

    if (isDashboardRoute && !token) {
        return NextResponse.redirect(new URL('/ui/auth/login', request.url))
    }

    if (isAuthRoute && token) {
        return NextResponse.redirect(new URL('/ui/dashboard/homepage', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/', '/ui/auth/:path*', '/ui/dashboard/:path*'],
}
