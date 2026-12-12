import { EmployeeCreatedAt } from "../value-objects/employee-create-at";
import { EmployeeEmail } from '../value-objects/employee-email';
import { EmployeeId } from '../value-objects/employee-id';
import { EmployeePosition } from '../value-objects/employee-position';
import { EmployeeName } from '../value-objects/employee-name';
import { EmployeeSalary } from "../value-objects/employee-salary";


export class UpdateEmployeeCommand {

    constructor(
        public id: EmployeeId,
        public username: EmployeeName,
        public email: EmployeeEmail,
        public position: EmployeePosition,
        public createdAt: EmployeeCreatedAt,
        public salary: EmployeeSalary
    ){}

}