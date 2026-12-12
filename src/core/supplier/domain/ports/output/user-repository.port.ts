import type { CreateSupplierCommand } from "../../commands/create-supplier.command";
import type { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";
import type { UpdateSupplierCommand } from "../../commands/update-supplier.command";
import type { Supplier } from "../../value-objects/supplier";
import type { SupplierEmail } from "../../value-objects/supplier-email";
import type { SupplierId } from "../../value-objects/supplier-id";

export abstract class SupplierRepositoryPort {
  abstract save(createSupplierCommand: CreateSupplierCommand): Promise<void>;
  abstract update(updateSupplierCommand: UpdateSupplierCommand): Promise<void>;
  abstract delete(supplierId: SupplierId): Promise<void>;
  abstract findOneById(supplierId: SupplierId): Promise<Supplier | null>;
  abstract findOneByEmail(
    supplierEmail: SupplierEmail,
  ): Promise<Supplier | null>;
  abstract findAll(
    paginationCommand: PaginationCommand,
  ): Promise<Supplier[] | null>;
}
