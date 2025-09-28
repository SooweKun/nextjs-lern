import { NextResponse, type NextRequest } from 'next/server'
import { Authmiddleware } from './middleware/auth'
import { Tokenmiddleware } from './middleware/token'
 
export async function middleware(request: NextRequest) {

  const authResponse = Authmiddleware (request);
  if (authResponse) {
    return authResponse;
  }

  const tokenResponse = await Tokenmiddleware(request);
  if (tokenResponse) {
    return tokenResponse;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};