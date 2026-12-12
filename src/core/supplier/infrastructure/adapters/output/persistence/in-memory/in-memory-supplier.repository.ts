import type { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import type { CreateSupplierCommand } from "../../../../../domain/commands/create-supplier.command";
import type { UpdateSupplierCommand } from "../../../../../domain/commands/update-supplier.command";
import type { SupplierRepositoryPort } from "../../../../../domain/ports/output/supplier-repository.port";
import { Supplier } from "../../../../../domain/value-objects/supplier";
import { SupplierCreatedAt } from "../../../../../domain/value-objects/supplier-created-at";
import { SupplierEmail } from "../../../../../domain/value-objects/supplier-email";
import { SupplierId } from "../../../../../domain/value-objects/supplier-id";
import { SupplierName } from "../../../../../domain/value-objects/supplier-name";
import { SupplierPhone } from "../../../../../domain/value-objects/supplier-phone";

export class InMemorySupplierRepository implements SupplierRepositoryPort {
  private suppliers: Supplier[] = [
    new Supplier(
      new SupplierId("111111"),
      new SupplierName("proveedor-demo"),
      new SupplierEmail("proveedor@demo.com"),
      new SupplierPhone(123456789),
      new SupplierCreatedAt(new Date()),
    ),
  ];

  async save(createSupplierCommand: CreateSupplierCommand): Promise<void> {
    const { email, suppliername, phone, createdAt } = createSupplierCommand;
    const supplier = new Supplier(
      new SupplierId((this.suppliers.length + 1).toString()),
      new SupplierName(suppliername.value),
      new SupplierEmail(email.value),
      new SupplierPhone(phone.value),
      new SupplierCreatedAt(createdAt.value),
    );

    this.suppliers.push(supplier);
  }

  async update(updateSupplierCommand: UpdateSupplierCommand): Promise<void> {
    const { id, email, suppliername, phone, createdAt } = updateSupplierCommand;
    this.suppliers = this.suppliers.map((supplier) =>
      supplier.id.value === id.value
        ? new Supplier(
            new SupplierId(id.value),
            new SupplierName(suppliername.value),
            new SupplierEmail(email.value),
            new SupplierPhone(phone.value),
            new SupplierCreatedAt(createdAt.value),
          )
        : supplier,
    );
  }

  async delete(supplierId: SupplierId): Promise<void> {
    this.suppliers = this.suppliers.filter(
      (supplier) => supplier.id.value !== supplierId.value,
    );
  }

  async findOneById(supplierId: SupplierId): Promise<Supplier | null> {
    return (
      this.suppliers.find((supplier) => supplier.id.value === supplierId.value) ??
      null
    );
  }

  async findOneByEmail(supplierEmail: SupplierEmail): Promise<Supplier | null> {
    return (
      this.suppliers.find(
        (supplier) => supplier.email.value === supplierEmail.value,
      ) ?? null
    );
  }

  async findAll(_paginationCommand: PaginationCommand): Promise<Supplier[] | null> {
    return this.suppliers;
  }
}
