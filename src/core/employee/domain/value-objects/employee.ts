import { EmployeeCreatedAt } from "./employee-create-at";
import { EmployeeEmail } from "./employee-email";
import { EmployeeId } from "./employee-id";
import { EmployeePosition} from "./employee-position";
import { EmployeeName } from "./employee-name";
import { EmployeeSalary } from "./employee-salary";

export class Employee {

    public id: EmployeeId;
    public username: EmployeeName;
    public email: EmployeeEmail;
    public salary: EmployeeSalary;
    public createdAt: EmployeeCreatedAt;
    public position: EmployeePosition;

    constructor(
        id: EmployeeId,
        username: EmployeeName,
        email: EmployeeEmail,
        salary: EmployeeSalary,
        position: EmployeePosition,
        createdAt: EmployeeCreatedAt,
    ) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.salary = salary;
        this.position = position;
        this.createdAt = createdAt;
    }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            username: this.username.value,
            email: this.email.value,
            salary: this.salary.value,
            position: this.position.value,
            createdAt: this.createdAt.value,
        }
    }

}