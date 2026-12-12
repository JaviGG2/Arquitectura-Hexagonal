import type { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import type { CreateSupplierCommand } from "../../../../../domain/commands/create-supplier.command";
import type { UpdateSupplierCommand } from "../../../../../domain/commands/update-supplier.command";
import type { SupplierRepositoryPort } from "../../../../../domain/ports/output/supplier-repository.port";
import type { Supplier } from "../../../../../domain/value-objects/supplier";
import type { SupplierEmail } from "../../../../../domain/value-objects/supplier-email";
import type { SupplierId } from "../../../../../domain/value-objects/supplier-id";
import { SupplierModel } from "./models/supplier.model";
import { SupplierMapper } from "./supplier.mapper";

export class MongoSupplierRepository implements SupplierRepositoryPort {
  async save(createSupplierCommand: CreateSupplierCommand): Promise<void> {
    const { email, suppliername, phone, createdAt } = createSupplierCommand;

    const supplier = await SupplierModel.create({
      suppliername: suppliername.value,
      email: email.value,
      phone: phone.value,
      createdAt: createdAt.value,
    });

    await supplier.save();
  }

  async update(updateSupplierCommand: UpdateSupplierCommand): Promise<void> {
    const { id, email, suppliername, phone, createdAt } = updateSupplierCommand;
    await SupplierModel.findByIdAndUpdate(id.value, {
      suppliername: suppliername.value,
      email: email.value,
      phone: phone.value,
      createdAt: createdAt.value,
    });
  }

  async delete(supplierId: SupplierId): Promise<void> {
    await SupplierModel.findByIdAndDelete(supplierId.value);
  }

  async findOneById(supplierId: SupplierId): Promise<Supplier | null> {
    const supplier = await SupplierModel.findById(supplierId.value);
    if (!supplier) return null;
    return SupplierMapper.toDomain(supplier);
  }

  async findOneByEmail(supplierEmail: SupplierEmail): Promise<Supplier | null> {
    const supplier = await SupplierModel.findOne({ email: supplierEmail.value });
    if (!supplier) return null;
    return SupplierMapper.toDomain(supplier);
  }

  async findAll(
    _paginationCommand: PaginationCommand,
  ): Promise<Supplier[] | null> {
    const suppliers = await SupplierModel.find();
    return suppliers.map((supplier) => SupplierMapper.toDomain(supplier));
  }
}
