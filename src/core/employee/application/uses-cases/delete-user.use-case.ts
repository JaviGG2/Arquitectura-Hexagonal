import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { EmployeeId } from "../../domain/value-objects/employee-id";


interface UseCase {
    execute(  employeeId: string  ): Promise<void>
}

export class DeleteEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort
    ){}

    async execute(employeeId: string): Promise<void> {
        return this.employeeRepositoryPort.delete( new EmployeeId(employeeId) )
    }
}
