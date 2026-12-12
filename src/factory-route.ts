import { Router } from "express"
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";
import { EmployeeRoute } from "./core/employee/infrastructure/adapters/input/routes/employee.route";

export class FactoryRoute {
    constructor(
        private readonly userRoute: UserRoute,
        private readonly authRoute: AuthRoute,
        private readonly employee: EmployeeRoute
    ) { }

    get router() {
        const router = Router();

        router.use("/users", this.userRoute.router);
        router.use("/auth", this.authRoute.router);
        router.use("/employee", this.employee.router)
        
        return router;
    }
}