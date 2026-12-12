import { Customer } from "../../../../../domain/value-objects/customer";
import { CustomerCreatedAt } from "../../../../../domain/value-objects/customer-created-at";
import { CustomerEmail } from "../../../../../domain/value-objects/customer-email";
import { CustomerId } from "../../../../../domain/value-objects/customer-id";
import { CustomerAddres } from "../../../../../domain/value-objects/customer-addres";
import { CustomerName } from "../../../../../domain/value-objects/customer-name";
import { CustomerPhoneNumber } from "../../../../../domain/value-objects/customer-phone-number";

export class CustomerMapper {

    static toDomain( data: {[key: string]: any} ): Customer{
        const { id, _id ,customerName, email, addres, createdAt, phoneNumber } = data;
        return new Customer(
            new CustomerId(id || _id),
            new CustomerName(customerName),
            new CustomerEmail(email),
            new CustomerAddres(addres),
            new CustomerCreatedAt(createdAt),
            new CustomerPhoneNumber(phoneNumber)
        )
    }
}

