export class CreateCustomerRequest {


    constructor(
        public customerName: string,
        public email: string,
        public addres: string,
        public createdAt: Date,
        public phoneNumber: string,
    ){}

    static validate(data: { [key: string]: any }): [string | undefined, CreateCustomerRequest | undefined] {
        const { username, email, addres, createdAt, phoneNumber } = data;

        if(!username) return ["Username es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!addres) return ["Addres es requerida", undefined];
        if(!phoneNumber) return ["PhoneNumber es requerido", undefined];

        return [undefined, new CreateCustomerRequest(username, email, addres, createdAt, phoneNumber)]
    }

}