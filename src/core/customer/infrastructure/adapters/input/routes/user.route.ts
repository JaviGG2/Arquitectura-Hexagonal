import { Router } from "express"
import { CustomerController } from "../controllers/customer.controller";

export class CustomerRoute {
    constructor(
        private readonly customerController: CustomerController
    ) { }

    get router() {
        const router = Router();

        router.post("/", this.customerController.create);
        router.put("/", this.customerController.update);
        router.delete("/:id", this.customerController.delete);
        router.get("/:id", this.customerController.findOneById);
        router.get("/:email", this.customerController.findOneByEmail);
        router.get("/", this.customerController.findAllCustomers);

        return router;
    }
}