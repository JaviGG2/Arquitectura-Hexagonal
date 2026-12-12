import { ManagerError } from "../../../../common/domain/errors/manager.error";
import type { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierId } from "../../domain/value-objects/supplier-id";
import type { SupplierResponse } from "../dtos/responses/supplier.response";

interface UseCase {
  execute(supplierId: string): Promise<SupplierResponse | null>;
}

export class FindOneSupplierByIdUseCase implements UseCase {
  constructor(
    private readonly supplierRepositoryPort: SupplierRepositoryPort,
  ) {}

  async execute(supplierId: string): Promise<SupplierResponse | null> {
    const supplier = await this.supplierRepositoryPort.findOneById(
      new SupplierId(supplierId),
    );

    if (!supplier) throw ManagerError.notFound("Proveedor no existe");

    const { id, suppliername, email, phone, createdAt } =
      supplier.mapToPrimitive();

    return { id, suppliername, email, phone, createdAt };
  }
}
