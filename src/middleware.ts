import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const url = request.nextUrl
  const hostname = request.headers.get('host')

  // Domain utama platform Anda
  const rootDomain = 'tree.empty.my.id'
  const isLocal = hostname?.includes('localhost')

  // Abaikan request untuk file statis, api, dan internal Next.js
  if (
    url.pathname.startsWith('/_next') ||
    url.pathname.startsWith('/api') ||
    url.pathname.startsWith('/favicon.ico') ||
    url.pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // Jika hostname ada dan bukan domain utama (dan bukan localhost murni)
  if (hostname && hostname !== rootDomain && !isLocal) {
    // Lakukan rewrite secara internal. 
    // Kita akan menangani ini di route khusus nantinya jika diperlukan,
    // atau langsung mengarahkan ke halaman profil user.
    // Contoh: links.deni.id -> tree.empty.my.id/deni
    
    // Untuk saat ini, kita asumsikan hostname adalah domain kustom yang valid.
    // Kita kirim ke route internal khusus yang akan mencari profil berdasarkan domain.
    return NextResponse.rewrite(new URL(`/_domain/${hostname}${url.pathname}`, request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all paths except for:
     * 1. /api routes
     * 2. /_next (Next.js internals)
     * 3. /_static (inside /public)
     * 4. all root files inside /public (e.g. /favicon.ico)
     */
    '/((?!api/|_next/|_static/|_vercel|[\\w-]+\\.\\w+).*)',
  ],
}
