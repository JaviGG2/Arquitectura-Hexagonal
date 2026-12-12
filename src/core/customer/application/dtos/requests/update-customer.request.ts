export class UpdateCustomerRequest {


    constructor(
        public id: string,
        public customerName: string,
        public email: string,
        public addres: string,
        public createdAt: Date,
        public phoneNumber: string,
    ){}

    static validate(data: { [key: string]: any }): [string | undefined, UpdateCustomerRequest | undefined] {
        const { id, username, email, addres, createdAt, phoneNumber } = data;

        if(!id) return ["Id es requerido", undefined];
        if(!username) return ["Username es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!addres) return ["Addres es requerida", undefined];
        if(!phoneNumber) return ["PhoneNumber es requerido", undefined];

        return [undefined, new UpdateCustomerRequest(id, username, email, addres, createdAt, phoneNumber)]
    }

}