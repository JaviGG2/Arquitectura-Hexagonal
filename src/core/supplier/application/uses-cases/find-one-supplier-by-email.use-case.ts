import { ManagerError } from "../../../../common/domain/errors/manager.error";
import type { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierEmail } from "../../domain/value-objects/supplier-email";
import type { SupplierResponse } from "../dtos/responses/supplier.response";

interface UseCase {
  execute(supplierEmail: string): Promise<SupplierResponse | null>;
}

export class FindOneSupplierByEmailUseCase implements UseCase {
  constructor(
    private readonly supplierRepositoryPort: SupplierRepositoryPort,
  ) {}

  async execute(supplierEmail: string): Promise<SupplierResponse | null> {
    const supplier = await this.supplierRepositoryPort.findOneByEmail(
      new SupplierEmail(supplierEmail),
    );

    if (!supplier) throw ManagerError.notFound("Proveedor no existe");

    const { id, suppliername, email, phone, createdAt } = supplier.mapToPrimitive();

    return { id, suppliername, email, phone, createdAt };
  }
}
