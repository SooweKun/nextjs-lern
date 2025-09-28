import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export function Authmiddleware (request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  if (pathname === '/') {
      return NextResponse.redirect(new URL('/test', request.url));
  }
  
  return null;
}