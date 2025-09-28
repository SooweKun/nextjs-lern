import type { RegisterForm } from "@/modules/registrarion/shemas/registration.shema"
import  { prisma } from "@/shared/utils/db"
import * as bcrypt from "bcrypt"

class RegistrationService {
    async registerUser(dto: RegisterForm){
        const existingUser = await prisma.user.findUnique({
            where: {
                email: dto.email
            }
        })

        if(existingUser){
            throw new Error("Пользователь с таким email уже существует");
        }

        const saltRounds = 10;
        const passwordHash = await bcrypt.hash(dto.password, saltRounds);

        const newUser = await prisma.user.create({
            data: {
                email: dto.email,
                dateBirth: dto.date,
                name: dto.name,
                password: passwordHash,
            },
            select: {
                id: true,
                email: true,
                name: true,
                dateBirth: true,
                createdAt: true
            }
        })

        return newUser
    }
}

export const registrationService = new RegistrationService();