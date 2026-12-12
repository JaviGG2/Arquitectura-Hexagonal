import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";

import type { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import type { SupplierResponse } from "../dtos/responses/supplier.response";

interface UseCase {
  execute(
    paginationRequest: PaginationRequest,
  ): Promise<SupplierResponse[] | null>;
}

export class FindAllSupplierUseCase implements UseCase {
  constructor(
    private readonly supplierRepositoryPort: SupplierRepositoryPort,
  ) {}

  async execute(
    paginationRequest: PaginationRequest,
  ): Promise<SupplierResponse[] | null> {
    const { limit = 10, page = 1 } = paginationRequest;
    const command = new PaginationCommand(
      new PaginationPage(page),
      new PaginationLimit(limit),
    );

    const suppliers = await this.supplierRepositoryPort.findAll(command);

    if (!suppliers) throw ManagerError.notFound("Proveedores no existen");

    return suppliers.map((supplier) => {
      const { id, suppliername, email, phone, createdAt } = supplier.mapToPrimitive();
      return { id, suppliername, email, phone, createdAt };
    });
  }
}
