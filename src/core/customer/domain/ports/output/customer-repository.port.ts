import { CreateCustomerCommand } from "../../commands/create-customer.command";
import { UpdateCustomerCommand } from "../../commands/update-customer.command";
import { CustomerId } from "../../value-objects/customer-id";
import { Customer } from '../../value-objects/customer';
import { CustomerEmail } from "../../value-objects/customer-email";
import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";




export abstract class CustomerRepositoryPort {

    abstract save( createCustomerCommand: CreateCustomerCommand ): Promise<void>;
    abstract update( updateCustomerCommand: UpdateCustomerCommand ): Promise<void>;
    abstract delete( customerId: CustomerId ): Promise<void>;
    abstract findOneById( customerId: CustomerId ): Promise<Customer | null>;
    abstract findOneByEmail( customerEmail: CustomerEmail ): Promise<Customer | null>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<Customer[] | null>;

}


