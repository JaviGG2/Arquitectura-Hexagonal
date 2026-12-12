import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { EmployeeId } from "../../domain/value-objects/employee-id";
import { EmployeeResponse} from "../dtos/responses/employee.response";


interface UseCase {
    execute(employeeId: string): Promise<EmployeeResponse | null>
}

export class FindOneEmployeeByIdUseCase implements UseCase {

    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort
    ) { }

    async execute(employeeId: string): Promise<EmployeeResponse | null> {
        const employee = await this.employeeRepositoryPort.findOneById(new EmployeeId(employeeId));

        if (!employee) throw ManagerError.notFound("Empleado no existe")

        const { id, employeename, email, createdAt, salary, position } = employee.mapToPrimitive();

        return { id, employeename, email, createdAt, salary, position };
    }
}
