import { Supplier } from "../../../../../domain/value-objects/supplier";
import { SupplierCreatedAt } from "../../../../../domain/value-objects/supplier-created-at";
import { SupplierEmail } from "../../../../../domain/value-objects/supplier-email";
import { SupplierId } from "../../../../../domain/value-objects/supplier-id";
import { SupplierName } from "../../../../../domain/value-objects/supplier-name";
import { SupplierPhone } from "../../../../../domain/value-objects/supplier-phone";

export class SupplierMapper {
  static toDomain(data: { [key: string]: any }): Supplier {
    const { id, _id, suppliername, username, email, phone, createdAt } = data;
    return new Supplier(
      new SupplierId((id || _id).toString()),
      new SupplierName(suppliername ?? username),
      new SupplierEmail(email),
      new SupplierPhone(Number(phone)),
      new SupplierCreatedAt(new Date(createdAt)),
    );
  }
}
