import { NextResponse } from "next/server";
import { z } from 'zod/v4'
import { registrationController } from "./controller";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const result = await registrationController.register(body);

        const response = NextResponse.json(
            {
                message: result.message,
                user: result.user,
                accessToken: result.accessToken,
            },
            { status: 201 }
        );

        response.cookies.set('refreshToken', result.refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 120, 
            path: '/',
        });

        return response
    }
    catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({message: "ошибка валидации"}, {status: 400})
        }

        console.error(error); 
        return NextResponse.json({ message: 'Внутренняя ошибка сервера' }, { status: 500 });
    }
}