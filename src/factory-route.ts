import { Router } from "express"
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";

export class FactoryRoute {
    constructor(
        private readonly userRoute: UserRoute,
        private readonly authRoute: AuthRoute,
    ) { }

    get router() {
        const router = Router();

        router.use("/users", this.userRoute.router);
        router.use("/auth", this.authRoute.router);
        
        return router;
    }
}