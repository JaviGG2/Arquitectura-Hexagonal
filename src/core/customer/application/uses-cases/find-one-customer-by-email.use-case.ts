import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerEmail } from "../../domain/value-objects/customer-email";
import { CustomerResponse } from "../dtos/responses/customer.response";


interface UseCase {
    execute(  customerEmail: string  ): Promise<CustomerResponse | null>
}

export class FindOneCustomerByEmailUseCase implements UseCase {
    
    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort
    ){}

    async execute(customerEmail: string): Promise<CustomerResponse | null> {
        const customer = await this.customerRepositoryPort.findOneByEmail( new CustomerEmail(customerEmail) );

        if(!customer) throw ManagerError.notFound("Cliente no existe");

        const {id,customerName,email,createdAt,addres,phoneNumber} = customer.mapToPrimitive();

        return {id,customerName,email,createdAt,addres,phoneNumber}
    }
}
