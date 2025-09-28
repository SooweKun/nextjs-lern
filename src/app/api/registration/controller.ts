import {RegisterFormShema, type RegisterForm} from "@/modules/registrarion/shemas/registration.shema"
import { registrationService } from "./service"
import jwt from 'jsonwebtoken';

class RegistrationController {
    async register( body: RegisterForm ) {
        const validateData: RegisterForm = RegisterFormShema.parse(body);

        const newUser = await registrationService.registerUser(validateData);

        const accessToken = jwt.sign(
            { id: newUser.id, name: newUser.name },
            process.env.JWT_SECRET!,
            { expiresIn: 60 }
        )

        const refreshToken = jwt.sign(
            { id: newUser.id },
            process.env.JWT_SECRET!,
            { expiresIn: 120 }
        )

        return {
            message: "успешная регистрация",
            user: newUser,
            accessToken,
            refreshToken
        }
    }
}

export const registrationController = new RegistrationController();