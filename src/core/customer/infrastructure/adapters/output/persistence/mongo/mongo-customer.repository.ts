import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateCustomerCommand } from "../../../../../domain/commands/create-customer.command";
import { UpdateCustomerCommand } from "../../../../../domain/commands/update-customer.command";
import { CustomerRepositoryPort } from "../../../../../domain/ports/output/customer-repository.port";
import { Customer } from "../../../../../domain/value-objects/customer";
import { CustomerEmail } from "../../../../../domain/value-objects/customer-email";
import { CustomerId } from "../../../../../domain/value-objects/customer-id";
import { CustomerModel } from "./models/customer.model";
import { CustomerMapper } from "./customer.mapper";

export class MongoCustomerRepository implements CustomerRepositoryPort {
    
    async save(createCustomerCommand: CreateCustomerCommand): Promise<void> {
        const {customerName,email,addres,phoneNumber} = createCustomerCommand;

        try {
            const customer = await CustomerModel.create({ 
                customerName: customerName.value,
                email: email.value,
                addres: addres.value,
                phoneNumber: addres.value
            });
    
            await customer.save();
        } catch (error) {
            throw error;
        }
    }
    async update(updateCustomerCommand: UpdateCustomerCommand): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async delete(customerId: CustomerId): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async findOneById(customerId: CustomerId): Promise<Customer | null> {
        try {
            const customer = await CustomerModel.findById(customerId.value);
            
            if( !customer )return null;

            return CustomerMapper.toDomain(customer);
        } catch (error) {
            throw error;
        }
    }
    async findOneByEmail(customerEmail: CustomerEmail): Promise<Customer | null> {
        try {
            const customer = await CustomerModel.findOne({email: customerEmail.value});
            
            if( !customer ) return null;

            return CustomerMapper.toDomain(customer);
        } catch (error) {
            throw error;
        }
    }
    async findAll(paginationCommand: PaginationCommand): Promise<Customer[] | null> {
        const customers = await CustomerModel.find();

        return  customers.map((customer)=>CustomerMapper.toDomain(customer));
    }
}