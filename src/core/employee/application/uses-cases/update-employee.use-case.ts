import { UpdateEmployeeCommand } from "../../domain/commands/update-employee.command";
import { EmployeeRepositoryPort} from "../../domain/ports/output/employee-repository.port";
import { EmployeeCreatedAt } from "../../domain/value-objects/employee-create-at";
import { EmployeeEmail } from "../../domain/value-objects/employee-email";
import { EmployeeId } from "../../domain/value-objects/employee-id";
import { EmployeePosition } from "../../domain/value-objects/employee-position";
import { EmployeeName } from "../../domain/value-objects/employee-name";
import { UpdateEmployeeRequest } from '../dtos/requests/update-employee.request';
import { EmployeeSalary } from "../../domain/value-objects/employee-salary";


interface UseCase {
    execute(  updateeEmployeeRequest: UpdateEmployeeRequest  ): Promise<void>
}

export class UpdateEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort
    ){}

    async execute(updateEmployeeRequest: UpdateEmployeeRequest): Promise<void> {
        const { id, employeename, email, createdAt, salary, position } = updateEmployeeRequest;
        
        const command = new UpdateEmployeeCommand(
            new EmployeeId(id),
            new EmployeeName(employeename),
            new EmployeeEmail(email),
            new EmployeePosition(position),
            new EmployeeCreatedAt(createdAt),
            new EmployeeSalary(salary),
        );
        
        return this.employeeRepositoryPort.update(command)
    }
}
