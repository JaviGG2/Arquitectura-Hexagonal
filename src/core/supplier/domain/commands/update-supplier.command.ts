import type { SupplierCreatedAt } from "../value-objects/supplier-created-at";
import type { SupplierEmail } from "../value-objects/supplier-email";
import type { SupplierId } from "../value-objects/supplier-id";
import type { SupplierName } from "../value-objects/supplier-name";
import type { SupplierPhone } from "../value-objects/supplier-phone";

export class UpdateSupplierCommand {
  constructor(
    public id: SupplierId,
    public suppliername: SupplierName,
    public email: SupplierEmail,
    public phone: SupplierPhone,
    public createdAt: SupplierCreatedAt,
  ) {}
}
