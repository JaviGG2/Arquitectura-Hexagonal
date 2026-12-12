import type { SupplierCreatedAt } from "../value-objects/supplier-created-at";
import { SupplierEmail } from "../value-objects/supplier-email";
import { SupplierName } from "../value-objects/supplier-name";
import { SupplierPhone } from "../value-objects/supplier-phone";

export class CreateSupplierCommand {
  constructor(
    public suppliername: SupplierName,
    public email: SupplierEmail,
    public phone: SupplierPhone,
    public createdAt: SupplierCreatedAt,
  ) {}
}
