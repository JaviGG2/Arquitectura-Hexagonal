import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerResponse } from "../dtos/responses/customer.response";


interface UseCase {
    execute(paginationRequest: PaginationRequest): Promise<CustomerResponse[] | null>
}

export class FindAllCustomersUseCase implements UseCase {

    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort
    ){}

    async execute(paginationRequest: PaginationRequest): Promise<CustomerResponse[] | null> {
        const { limit = 10, page = 1 } = paginationRequest;
        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        )
        
        const customers = await this.customerRepositoryPort.findAll(command);

        if (!customers) throw ManagerError.notFound("Clientes no existen");

        return customers.map((customer) => {
            const {id,customerName,email,createdAt,addres,phoneNumber} = customer.mapToPrimitive()
            return {id,customerName,email,createdAt,addres,phoneNumber}
        });
    }
}
