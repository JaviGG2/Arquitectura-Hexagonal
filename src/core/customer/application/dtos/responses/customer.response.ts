export class CustomerResponse{
    constructor(
        public id: string,
        public customerName: string,
        public email: string,
        public createdAt: Date,
        public addres: string,
        public phoneNumber: string,
    ){}
}