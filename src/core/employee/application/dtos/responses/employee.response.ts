export class EmployeeResponse{
    constructor(
        public id: string,
        public employeename: string,
        public email: string,
        public createdAt: Date,
        public position: string,
        public salary: number

    ){}
}