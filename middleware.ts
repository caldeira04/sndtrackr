import { NextRequest, NextResponse } from 'next/server'
import { decrypt } from './lib/session'
import { cookies } from 'next/headers'

const protectedRoutes = [
    '/profile/:username',
    '/log',
    '/explore',
    '/feed',
]

const publicRoutes = [
    '/',
    '/register'
]

export default async function middleware(req: NextRequest) {
    const path = req.nextUrl.pathname
    const isProtected = path.startsWith('/profile') || protectedRoutes.includes(path)
    const isPublic = publicRoutes.includes(path)

    const cookie = req.cookies.get('session')?.value
    const session = await decrypt(cookie)

    if (isProtected && !session?.userId) {
        return NextResponse.redirect(new URL('/register', req.nextUrl))
    }

    if (
        isPublic &&
        session?.userId &&
        !req.nextUrl.pathname.startsWith('/feed')
    ) {
        return NextResponse.redirect(new URL('/feed', req.nextUrl))
    }

    const lang = req.cookies.get('lang')?.value || 'en'
    const res = NextResponse.next()
    res.headers.set('x-lang', lang)

    return res
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)']
}
