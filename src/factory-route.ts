import { Router } from "express";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";
import { EmployeeRoute } from "./core/employee/infrastructure/adapters/input/routes/employee.route";
import type { SupplierRoute } from "./core/supplier/infrastructure/adapters/input/routes/supplier.route";
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";
import { CustomerRoute } from "./core/customer/infrastructure/adapters/input/routes/user.route";

export class FactoryRoute {
  constructor(
    private readonly userRoute: UserRoute,
    private readonly authRoute: AuthRoute,
    private readonly employeeRoute: EmployeeRoute,
    private readonly supplierRoute: SupplierRoute,
    private readonly customerRoute: CustomerRoute
  ) {}

  get router() {
    const router = Router();

    router.use("/users", this.userRoute.router);
    router.use("/auth", this.authRoute.router);
    router.use("/employee", this.employeeRoute.router);
    router.use("/suppliers", this.supplierRoute.router);
    router.use("/customer", this.customerRoute.router)

    return router;
  }
}
