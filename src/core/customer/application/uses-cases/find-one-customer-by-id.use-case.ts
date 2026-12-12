import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerId } from "../../domain/value-objects/customer-id";
import { CustomerResponse } from "../dtos/responses/customer.response";


interface UseCase {
    execute(customerId: string): Promise<CustomerResponse | null>
}

export class FindOneCustomerByIdUseCase implements UseCase {

    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort
    ) { }

    async execute(customerId: string): Promise<CustomerResponse | null> {
        const customer = await this.customerRepositoryPort.findOneById(new CustomerId(customerId));

        if (!customer) throw ManagerError.notFound("Usuario no existe")

        const {id,customerName,email,createdAt,addres,phoneNumber} = customer.mapToPrimitive();

        return {id,customerName,email,createdAt,addres,phoneNumber}
    }
}
