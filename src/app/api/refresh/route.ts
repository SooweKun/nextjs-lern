import { type NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { prisma } from '@/shared/utils/db';

export async function POST(request: NextRequest) {
  try {
    console.log(request.url);
    const refreshToken = request.cookies.get('refreshToken')?.value;

    if (!refreshToken) {
      return NextResponse.json({ message: 'Refresh token not found' }, { status: 401 });
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET!) as { userId: string };
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });

    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 403 });
    }

    const newAccessToken = jwt.sign(
      { userId: user.id, username: user.name },
      process.env.JWT_SECRET!,
      { expiresIn: 120 }
    );
    
    return NextResponse.json({ accessToken: newAccessToken });

  } catch {
    return NextResponse.json({ message: 'Invalid or expired refresh token' }, { status: 403 });
  }
}