import { CustomerId } from '../value-objects/customer-id';
import { CustomerName } from '../value-objects/customer-name';
import { CustomerEmail } from '../value-objects/customer-email';
import { CustomerAddres } from '../value-objects/customer-addres';
import { CustomerCreatedAt } from '../value-objects/customer-created-at';
import { CustomerPhoneNumber } from '../value-objects/customer-phone-number';

export class UpdateCustomerCommand {

    constructor(
        public id: CustomerId,
        public customerName: CustomerName,
        public email: CustomerEmail,
        public addres: CustomerAddres,
        public createdAt: CustomerCreatedAt,
        public phoneNumber: CustomerPhoneNumber,
    ){}

}