import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { EmployeeRepositoryPort} from "../../domain/ports/output/employee-repository.port";
import { EmployeeEmail } from "../../domain/value-objects/employee-email";
import { EmployeeResponse} from "../dtos/responses/employee.response";


interface UseCase {
    execute(  employeeEmail: string  ): Promise<EmployeeResponse | null>
}

export class FindOneEmployeeByEmailUseCase implements UseCase {
    
    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort
    ){}

    async execute(employeeEmail: string): Promise<EmployeeResponse | null> {
        const employee = await this.employeeRepositoryPort.findOneByEmail( new EmployeeEmail(employeeEmail) );

        if(!employee) throw ManagerError.notFound("Empleado no existe");

        const { id, employeename, email, createdAt, position, salary } = employee.mapToPrimitive();

        return { id, employeename, email, createdAt, position, salary };
    }
}
