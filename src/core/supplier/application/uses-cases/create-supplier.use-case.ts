import { CreateSupplierCommand } from "../../domain/commands/create-supplier.command";
import type { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierCreatedAt } from "../../domain/value-objects/supplier-created-at";
import { SupplierEmail } from "../../domain/value-objects/supplier-email";
import { SupplierName } from "../../domain/value-objects/supplier-name";
import { SupplierPhone } from "../../domain/value-objects/supplier-phone";
import type { CreateSupplierRequest } from "../dtos/requests/create-supplier.request";

interface UseCase {
  execute(createSupplierRequest: CreateSupplierRequest): Promise<void>;
}

export class CreateSupplierUseCase implements UseCase {
  constructor(
    private readonly supplierRepositoryPort: SupplierRepositoryPort,
  ) {}

  async execute(createSupplierRequest: CreateSupplierRequest): Promise<void> {
    const { suppliername, email, phone, createdAt } = createSupplierRequest;

    const command = new CreateSupplierCommand(
      new SupplierName(suppliername),
      new SupplierEmail(email),
      new SupplierPhone(phone),
      new SupplierCreatedAt(createdAt ?? new Date()),
    );

    return this.supplierRepositoryPort.save(command);
  }
}
