
import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";
import { UserRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { UserResponse } from "../dtos/responses/user.response";


interface UseCase {
    execute(paginationRequest: PaginationRequest): Promise<UserResponse[] | null>
}

export class FindAllUsersUseCase implements UseCase {

    constructor(
        private readonly userRepositoryPort: UserRepositoryPort
    ) { }

    async execute(paginationRequest: PaginationRequest): Promise<UserResponse[] | null> {
        const { limit = 10, page = 1 } = paginationRequest;
        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        )
        
        const users = await this.userRepositoryPort.findAll(command);

        if (!users) throw ManagerError.notFound("Usuarios no existe");

        return users.map((user) => {
            const { id, username, email, createdAt } = user.mapToPrimitive();
            return { id, username, email, createdAt };
        });
    }
}
