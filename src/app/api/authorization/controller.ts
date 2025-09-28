import { type AuthForm, AuthFormShema } from "@/modules/authorization/shemas/authorization.shema";
import { authorizationService } from "./service";

class AuthorizationController {
    async authorization(body: AuthForm) {
        const validateData: AuthForm = AuthFormShema.parse(body);

        const user = await authorizationService.authorizationUser(validateData);

        return {
            message: "авторизация прошла успешно",
            user
        }
    }
}

export const authorizationController = new AuthorizationController();