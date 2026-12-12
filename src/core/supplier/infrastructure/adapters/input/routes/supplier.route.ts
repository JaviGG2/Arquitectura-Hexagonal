import { Router } from "express";
import { SupplierController } from "../controllers/supplier.controller";

export class SupplierRoute {
  constructor(private readonly supplierController: SupplierController) {}

  get router() {
    const router = Router();

    router.post("/", this.supplierController.create);
    router.put("/:id", this.supplierController.update);
    router.delete("/:id", this.supplierController.delete);
    router.get("/by-email/:email", this.supplierController.findOneByEmail);
    router.get("/:id", this.supplierController.findOneById);
    router.get("/", this.supplierController.findAll);

    return router;
  }
}
