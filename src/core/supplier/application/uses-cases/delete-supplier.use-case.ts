import type { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierId } from "../../domain/value-objects/supplier-id";

interface UseCase {
  execute(supplierId: string): Promise<void>;
}

export class DeleteSupplierUseCase implements UseCase {
  constructor(
    private readonly supplierRepositoryPort: SupplierRepositoryPort,
  ) {}

  async execute(supplierId: string): Promise<void> {
    return this.supplierRepositoryPort.delete(new SupplierId(supplierId));
  }
}
