import { CreateEmployeeCommand } from "../../domain/commands/create-employee.command";
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { CreateEmployeeRequest } from "../dtos/requests/create-employee.request";
import { EmployeeName } from "../../domain/value-objects/employee-name";
import { EmployeeEmail } from "../../domain/value-objects/employee-email";
import { EmployeePosition } from "../../domain/value-objects/employee-position";
import { EmployeeCreatedAt } from "../../domain/value-objects/employee-create-at";
import { EmployeeSalary } from "../../domain/value-objects/employee-salary";



interface UseCase {
    execute(  createEmployeeRequest: CreateEmployeeRequest  ): Promise<void>
}

export class CreateEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
        
    ){}

    async execute(createEmployeeRequest: CreateEmployeeRequest): Promise<void> {
        const { employeename, email, position, createdAt, salary } = createEmployeeRequest;
        
        

        const command = new CreateEmployeeCommand(
            new EmployeeName(employeename),
            new EmployeeEmail(email),
            new EmployeePosition(position),
            new EmployeeCreatedAt(createdAt),
            new EmployeeSalary(salary)
        );
        
        return this.employeeRepositoryPort.save(command)
    }
}
