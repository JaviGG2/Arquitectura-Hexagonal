import { UpdateCustomerCommand } from "../../domain/commands/update-customer.command";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerCreatedAt } from "../../domain/value-objects/customer-created-at";
import { CustomerEmail } from "../../domain/value-objects/customer-email";
import { CustomerId } from "../../domain/value-objects/customer-id";
import { CustomerAddres } from "../../domain/value-objects/customer-addres";
import { CustomerName } from "../../domain/value-objects/customer-name";
import { CustomerPhoneNumber } from "../../domain/value-objects/customer-phone-number";
import { UpdateCustomerRequest } from '../dtos/requests/update-customer.request';


interface UseCase {
    execute(  updateCustomerRequest: UpdateCustomerRequest  ): Promise<void>
}

export class UpdateCustomerUseCase implements UseCase {
    
    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort
    ){}

    async execute(updateCustomerRequest: UpdateCustomerRequest): Promise<void> {
        const {id,customerName,email,createdAt,addres,phoneNumber} = updateCustomerRequest;
        
        const command = new UpdateCustomerCommand(
            new CustomerId(id),
            new CustomerName(customerName),
            new CustomerEmail(email),
            new CustomerAddres(addres),
            new CustomerCreatedAt(createdAt),
            new CustomerPhoneNumber(phoneNumber),
        );
        
        return this.customerRepositoryPort.update(command)
    }
}
