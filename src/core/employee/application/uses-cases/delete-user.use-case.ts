import { UserRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { UserId } from "../../domain/value-objects/employee-id";


interface UseCase {
    execute(  userId: string  ): Promise<void>
}

export class DeleteUserUseCase implements UseCase {
    
    constructor(
        private readonly userRepositoryPort: UserRepositoryPort
    ){}

    async execute(userId: string): Promise<void> {
        return this.userRepositoryPort.delete( new UserId(userId) )
    }
}
