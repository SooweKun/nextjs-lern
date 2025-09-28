import * as z from 'zod/v4'; 

export const AuthFormShema = z.object({
    email: z
        .string() 
        .email({ message: 'Некорректный email' }),
    password: z
        .string()
        .min(8, { message: 'Пароль должен содержать минимум 8 символов' })
        .regex(/[A-Z]/, { message: 'Пароль должен содержать хотя бы одну заглавную букву' })
        .regex(/[0-9]/, { message: 'Пароль должен содержать хотя бы одну цифру' }),
})
.strict(); 

export type AuthForm = z.infer<typeof AuthFormShema>;