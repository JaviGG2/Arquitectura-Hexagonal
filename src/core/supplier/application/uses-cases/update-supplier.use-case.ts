import { UpdateSupplierCommand } from "../../domain/commands/update-supplier.command";
import type { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierCreatedAt } from "../../domain/value-objects/supplier-created-at";
import { SupplierEmail } from "../../domain/value-objects/supplier-email";
import { SupplierId } from "../../domain/value-objects/supplier-id";
import { SupplierName } from "../../domain/value-objects/supplier-name";
import { SupplierPhone } from "../../domain/value-objects/supplier-phone";
import type { UpdateSupplierRequest } from "../dtos/requests/update-supplier.request";

interface UseCase {
  execute(updateSupplierRequest: UpdateSupplierRequest): Promise<void>;
}

export class UpdateSupplierUseCase implements UseCase {
  constructor(
    private readonly supplierRepositoryPort: SupplierRepositoryPort,
  ) {}

  async execute(updateSupplierRequest: UpdateSupplierRequest): Promise<void> {
    const { id, suppliername, email, phone, createdAt } = updateSupplierRequest;

    const command = new UpdateSupplierCommand(
      new SupplierId(id),
      new SupplierName(suppliername),
      new SupplierEmail(email),
      new SupplierPhone(phone),
      new SupplierCreatedAt(createdAt),
    );

    return this.supplierRepositoryPort.update(command);
  }
}
