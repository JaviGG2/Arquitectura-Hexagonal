import { CreateCustomerCommand } from "../../domain/commands/create-customer.command";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerCreatedAt } from "../../domain/value-objects/customer-created-at";
import { CustomerEmail } from "../../domain/value-objects/customer-email";
import { CustomerAddres } from "../../domain/value-objects/customer-addres";
import { CustomerName } from "../../domain/value-objects/customer-name";
import { CreateCustomerRequest } from "../dtos/requests/create-customer.request";
import { CustomerPhoneNumber } from "../../domain/value-objects/customer-phone-number";


interface UseCase {
    execute(  createCustomerRequest: CreateCustomerRequest  ): Promise<void>
}

export class CreateCustomerUseCase implements UseCase {
    
    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort,
    ){}

    async execute(createCustomerRequest: CreateCustomerRequest): Promise<void> {
        const { customerName, email, addres, createdAt, phoneNumber } = createCustomerRequest;

        const command = new CreateCustomerCommand(
            new CustomerName(customerName),
            new CustomerEmail(email),
            new CustomerAddres(addres),
            new CustomerCreatedAt(createdAt),
            new CustomerPhoneNumber(phoneNumber),
        );
        
        return this.customerRepositoryPort.save(command)
    }
}
