import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose'; 

const publicPaths = [
    '/api/authorization', 
    '/api/registration',  
    '/api/refresh',       
];

const getJwtSecret = () => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET is not defined in environment variables');
    }
    return new TextEncoder().encode(secret);
}

export async function Tokenmiddleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    if (!path.startsWith('/api/')) {
        return null;
    }

    if (publicPaths.some(p => path.startsWith(p))) {
        return null; 
    }
    
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return NextResponse.json({ message: 'Требуется токен' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    try {
        await jwtVerify(token, getJwtSecret());
        return null; 
    } catch {
        return NextResponse.json({ message: 'Невалидный токен' }, { status: 401 });
    }
}