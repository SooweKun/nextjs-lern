import { NextResponse } from "next/server";
import { authorizationController } from "./controller";
import { z } from 'zod/v4'

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const result = await authorizationController.authorization(body);
        return NextResponse.json(result, {status: 200})

    } catch (error) {
        if(error instanceof z.ZodError) {
            return NextResponse.json({message: "ошибка валидации"}, {status: 400})
        }

        console.error(error); 
        return NextResponse.json({ message: 'Внутренняя ошибка сервера' }, { status: 500 });
    }
}