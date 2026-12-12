import { PaginationCommand } from '../../../../../../../common/domain/commands/pagination.command';
import { CreateEmployeeCommand } from '../../../../../domain/commands/create-employee.command';
import { UpdateEmployeeCommand } from '../../../../../domain/commands/update-employee.command';
import { EmployeeRepositoryPort } from '../../../../../domain/ports/output/employee-repository.port';
import { Employee } from '../../../../../domain/value-objects/employee';
import { EmployeeCreatedAt } from '../../../../../domain/value-objects/employee-create-at';
import { EmployeeEmail } from '../../../../../domain/value-objects/employee-email';
import { EmployeeId } from '../../../../../domain/value-objects/employee-id';
import { EmployeePosition } from '../../../../../domain/value-objects/employee-position';
import { EmployeeName } from '../../../../../domain/value-objects/employee-name';
import { EmployeeSalary } from '../../../../../domain/value-objects/employee-salary';


export class InMemoryEmployeeRepository implements EmployeeRepositoryPort {

    private employees: Employee[] = [
        new Employee(
            new EmployeeId("111111"),
            new EmployeeName("empleado-demo"),
            new EmployeeEmail("empleado@google.com"),
            new EmployeeSalary(100000),
            new EmployeePosition("Administrador"),
            new EmployeeCreatedAt(new Date()),
        )
    ]

    async save(createEmployeeCommand: CreateEmployeeCommand): Promise<void> {
        const { employeename, email, position, createdAt, salary } = createEmployeeCommand;
        const employee = new Employee(
            new EmployeeId((this.employees.length + 1).toString()),
            employeename,
            email,
            salary,
            position,
            createdAt,
        );

        this.employees.push(employee);
    }
    update(updateEmployeeCommand: UpdateEmployeeCommand): Promise<void> {
        throw new Error('Method not implemented.');
    }
    async delete(employeeId: EmployeeId): Promise<void> {
        this.employees = this.employees.filter((employee) => employee.id.value !== employeeId.value);
    }
    async findOneById(employeeId: EmployeeId): Promise<Employee | null> {
        return this.employees.find((employee) => employee.id.value === employeeId.value) ?? null;
    }
    async findOneByEmail(employeeEmail: EmployeeEmail): Promise<Employee | null> {
        return this.employees.find((employee) => employee.email.value === employeeEmail.value) ?? null;
    }
    async findAll(paginationCommand: PaginationCommand): Promise<Employee[] | null> {
        return this.employees;
    }
}

