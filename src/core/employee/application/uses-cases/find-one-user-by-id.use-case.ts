import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UserRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { UserId } from "../../domain/value-objects/employee-id";
import { UserResponse } from "../dtos/responses/employee.response";


interface UseCase {
    execute(userId: string): Promise<UserResponse | null>
}

export class FinOneUserByIdUseCase implements UseCase {

    constructor(
        private readonly userRepositoryPort: UserRepositoryPort
    ) { }

    async execute(userId: string): Promise<UserResponse | null> {
        const user = await this.userRepositoryPort.findOneById(new UserId(userId));

        if (!user) throw ManagerError.notFound("Usuario no existe")

        const { id, username, email, createdAt } = user.mapToPrimitive();

        return { id, username, email, createdAt };
    }
}
