import { Router } from "express"
import { EmployeeController } from "../controllers/employee.controller";

export class EmployeeRoute {
    constructor(
        private readonly employeeController: EmployeeController
    ) { }

    get router() {
        const router = Router();

        router.post("/", this.employeeController.create);
        router.put("/:id", this.employeeController.update);
        router.delete("/:id", this.employeeController.delete);
        router.get("/:id", this.employeeController.findOneById);
        router.get("/:email", this.employeeController.findOneByEmail);
        router.get("/", this.employeeController.findAllEmployees);

        return router;
    }
}