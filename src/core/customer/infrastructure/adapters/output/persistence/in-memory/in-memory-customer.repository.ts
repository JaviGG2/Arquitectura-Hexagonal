import { PaginationCommand } from '../../../../../../../common/domain/commands/pagination.command';
import { CreateCustomerCommand } from '../../../../../domain/commands/create-customer.command';
import { UpdateCustomerCommand } from '../../../../../domain/commands/update-customer.command';
import { CustomerRepositoryPort } from '../../../../../domain/ports/output/customer-repository.port';
import { Customer } from '../../../../../domain/value-objects/customer';
import { CustomerCreatedAt } from '../../../../../domain/value-objects/customer-created-at';
import { CustomerEmail } from '../../../../../domain/value-objects/customer-email';
import { CustomerId } from '../../../../../domain/value-objects/customer-id';
import { CustomerAddres } from '../../../../../domain/value-objects/customer-addres';
import { CustomerName } from '../../../../../domain/value-objects/customer-name';
import { CustomerPhoneNumber } from '../../../../../domain/value-objects/customer-phone-number';


export class InMemoryCustomerRepository implements CustomerRepositoryPort {

    private customers: Customer[] = [
        {
            id: new CustomerId(("111111").toString()),
            customerName: new CustomerName("ing-reyes"),
            email: new CustomerEmail("reyes@google.com"),
            addres: new CustomerAddres("1234567"),
            createdAt: new CustomerCreatedAt(new Date()),
            phoneNumber: new CustomerPhoneNumber("0414-123456"),
            mapToPrimitive: function (): { id: string; customerName: string; email: string; addres: string; createdAt: Date; phoneNumber: string } {
                return {
                    id: this.id.value,
                    customerName: this.customerName.value,
                    email: this.email.value,
                    addres: this.addres.value,
                    createdAt: this.createdAt.value,
                    phoneNumber: this.phoneNumber.value
                }
            }
        }
    ]

    async save(createCustomerCommand: CreateCustomerCommand): Promise<void> {
        const { customerName,email,createdAt,addres,phoneNumber} = createCustomerCommand
        const customer: Customer = {
            id: new CustomerId((this.customers.length + 1).toString()),
            customerName: new CustomerName(customerName.value),
            email: new CustomerEmail(email.value),
            addres: new CustomerAddres(addres.value),
            createdAt: new CustomerCreatedAt(createdAt.value),
            phoneNumber: new CustomerPhoneNumber(phoneNumber.value),
            mapToPrimitive: function (): { id: string; customerName: string; email: string; addres: string; createdAt: Date; phoneNumber: string } {
                return {
                    id: this.id.value,
                    customerName: this.customerName.value,
                    email: this.email.value,
                    addres: this.addres.value,
                    createdAt: this.createdAt.value,
                    phoneNumber: this.phoneNumber.value
                }
            }
        }

        this.customers.push(customer);
    }
    update(updateCustomerCommand: UpdateCustomerCommand): Promise<void> {
        throw new Error('Method not implemented.');
    }
    async delete(customerId: CustomerId): Promise<void> {
        this.customers = this.customers.filter((customer) => customer.id.value !== customerId.value)
    }
    async findOneById(customerId: CustomerId): Promise<Customer | null> {
        return this.customers.find((customer) => customer.id.value === customerId.value) ?? null;
    }
    async findOneByEmail(customerEmail: CustomerEmail): Promise<Customer | null> {
        return this.customers.find((customer) => customer.email.value === customerEmail.value) ?? null;
    }
    async findAll(paginationCommand: PaginationCommand): Promise<Customer[] | null> {
        return this.customers
    }
}

