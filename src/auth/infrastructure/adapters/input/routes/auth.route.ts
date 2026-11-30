import { Router } from "express"
import { AuthController } from "../controllers/auth.controller";

export class AuthRoute {
    constructor(
        private readonly authController: AuthController
    ) { }

    get router() {
        const router = Router();

        router.post("/sign-in", this.authController.signIn);
        router.post("/sign-up", this.authController.signUp);

        return router;
    }
}