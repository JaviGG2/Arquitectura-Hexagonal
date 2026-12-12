import { SupplierCreatedAt } from "./supplier-created-at";
import { type SupplierEmail } from "./supplier-email";
import { SupplierId } from "./supplier-id";
import { SupplierName } from "./supplier-name";
import { SupplierPhone } from "./supplier-phone";

export class Supplier {
  public id: SupplierId;
  public suppliername: SupplierName;
  public email: SupplierEmail;
  public phone: SupplierPhone;
  public createdAt: SupplierCreatedAt;

  constructor(
    id: SupplierId,
    suppliername: SupplierName,
    email: SupplierEmail,
    phone: SupplierPhone,
    createdAt: SupplierCreatedAt,
  ) {
    this.id = id;
    this.suppliername = suppliername;
    this.email = email;
    this.phone = phone;
    this.createdAt = createdAt;
  }

  public mapToPrimitive() {
    return {
      id: this.id.value,
      suppliername: this.suppliername.value,
      email: this.email.value,
      phone: this.phone.value,
      createdAt: this.createdAt.value,
    };
  }
}
export { SupplierPhone };
