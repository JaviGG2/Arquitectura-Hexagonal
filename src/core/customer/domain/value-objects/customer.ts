import { CustomerCreatedAt } from "./customer-created-at";
import { CustomerEmail } from "./customer-email";
import { CustomerId } from "./customer-id";
import { CustomerAddres } from "./customer-addres";
import { CustomerName } from "./customer-name";
import { CustomerPhoneNumber } from "./customer-phone-number";

export class Customer {

    public id: CustomerId;
    public customerName: CustomerName;
    public email: CustomerEmail;
    public addres: CustomerAddres;
    public createdAt: CustomerCreatedAt;
    public phoneNumber: CustomerPhoneNumber;

    constructor(
        id: CustomerId,
        customerName: CustomerName,
        email: CustomerEmail,
        addres: CustomerAddres,
        createdAt: CustomerCreatedAt,
        phoneNumber: CustomerPhoneNumber,
    ) {
        this.id = id;
        this.customerName = customerName;
        this.email = email;
        this.addres = addres;
        this.createdAt = createdAt;
        this.phoneNumber = phoneNumber;
    }

    public mapToPrimitive() {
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