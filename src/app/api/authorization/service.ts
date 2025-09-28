import { type AuthForm } from "@/modules/authorization/shemas/authorization.shema";
import { prisma } from "@/shared/utils/db";
import * as bcrypt from "bcrypt"

class AuthorizationService {
    async authorizationUser(dto: AuthForm) {
        const existingUser = await prisma.user.findUnique({
            where: {
                email: dto.email
            }
        })

        if (!existingUser) {
            throw new Error("Пользователь с таким email не существует");
        }

        const isValidPassword = await bcrypt.compare(dto.password, existingUser.password);

        if (!isValidPassword) {
            throw new Error("Неверный пароль");
        }

        return existingUser;
    }
}

export const authorizationService = new AuthorizationService();