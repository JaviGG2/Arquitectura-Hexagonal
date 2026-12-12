import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";
import { CreateEmployeeCommand } from "../../commands/create-employee.command";
import { UpdateEmployeeCommand } from "../../commands/update-employee.command";
import { EmployeeEmail } from "../../value-objects/employee-email";
import { EmployeeId } from "../../value-objects/employee-id";
import { Employee } from "../../value-objects/employee";


export abstract class EmployeeRepositoryPort {

    abstract save( createEmployeeCommand: CreateEmployeeCommand ): Promise<void>;
    abstract update( updateEmployeeCommand: UpdateEmployeeCommand ): Promise<void>;
    abstract delete( employeeId: EmployeeId ): Promise<void>;
    abstract findOneById( employeeId: EmployeeId ): Promise<Employee | null>;
    abstract findOneByEmail( employeeEmail: EmployeeEmail ): Promise<Employee | null>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<Employee[] | null>;

}


