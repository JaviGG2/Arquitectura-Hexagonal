import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerId } from "../../domain/value-objects/customer-id";


interface UseCase {
    execute(  customerId: string  ): Promise<void>
}

export class DeleteCustomerUseCase implements UseCase {
    
    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort
    ){}

    async execute(customerId: string): Promise<void> {
        return this.customerRepositoryPort.delete( new CustomerId(customerId) )
    }
}
