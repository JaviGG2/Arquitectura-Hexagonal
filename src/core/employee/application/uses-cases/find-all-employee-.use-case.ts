
import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";
import { UpdateEmployeeCommand } from "../../domain/commands/update-employee.command";
import { EmployeeRepositoryPort} from "../../domain/ports/output/employee-repository.port";
import { EmployeeResponse } from "../dtos/responses/employee.response";


interface UseCase {
    execute(paginationRequest: PaginationRequest): Promise<EmployeeResponse[] | null>
}

export class FindAllEmployeesUseCase implements UseCase {

    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort
    ) { }

    async execute(paginationRequest: PaginationRequest): Promise<EmployeeResponse[] | null> {
        const { limit = 10, page = 1 } = paginationRequest;
        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        )
        
        const employees = await this.employeeRepositoryPort.findAll(command);

        if (!employees) throw ManagerError.notFound("Usuarios no existe");

        return employees.map((employee) => {
            const {salary, ...data} = employee.mapToPrimitive()
            return data
        });
    }
}
