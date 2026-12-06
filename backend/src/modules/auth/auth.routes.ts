import AuthController from "./auth.controller";
import BaseRouter, { RouteConfig } from "../../routes/router";
import ValidationMiddleware from "../../middleware/validate.middleware";
import authSchema from "./auth.schema";
import AuthMiddleware from "../../middleware/auth.middleware";

class AuthRouter extends BaseRouter {
    protected routes(): RouteConfig[] {
        return [
            {
                method: "post",
                path: "/login",
                middlewares: [
                    ValidationMiddleware.validateBody(authSchema.login)
                ],
                handler: AuthController.login
            },
            {
                method: "post",
                path: "/register",
                middlewares: [
                    ValidationMiddleware.validateBody(authSchema.register)
                ],
                handler: AuthController.register
            },
            {
                method: "post",
                path: "/logout",
                middlewares: [
                    AuthMiddleware.authenticateUser
                ],
                handler: AuthController.logout
            },

            {
                method: "post",
                path: "/refresh-token",
                middlewares: [
                ],
                handler: AuthController.refreshToken
            },
        ]
    }
}

export default new AuthRouter().router;
