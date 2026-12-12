export class CreateEmployeeRequest {


    constructor(
        public employeename: string,
        public email: string,
        public position: string,
        public createdAt: Date,
        public salary: number
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateEmployeeRequest | undefined] {
        const { employeename, email, position, createdAt, salary } = data;

        if(!employeename) return ["Employee Name es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!position) return ["Position es requerido", undefined];
        if(!salary) return ["Salary es requerido", undefined];

        return [undefined, new CreateEmployeeRequest(employeename, email, position, createdAt, salary)]
    }

}