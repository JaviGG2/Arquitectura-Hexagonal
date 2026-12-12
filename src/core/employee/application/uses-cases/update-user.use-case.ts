import { UpdateUserCommand } from "../../domain/commands/update-employee.command";
import { UserRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { UserCreatedAt } from "../../domain/value-objects/employee-create-at";
import { UserEmail } from "../../domain/value-objects/employee-email";
import { UserId } from "../../domain/value-objects/employee-id";
import { UserPassword } from "../../domain/value-objects/employee-position";
import { UserName } from "../../domain/value-objects/employee-name";
import { UpdateUserRequest } from '../dtos/requests/update-user.request';


interface UseCase {
    execute(  updateUserRequest: UpdateUserRequest  ): Promise<void>
}

export class UpdateUserUseCase implements UseCase {
    
    constructor(
        private readonly userRepositoryPort: UserRepositoryPort
    ){}

    async execute(updateUserRequest: UpdateUserRequest): Promise<void> {
        const { id, username, email, password, createdAt } = updateUserRequest;
        
        const command = new UpdateUserCommand(
            new UserId(id),
            new UserName(username),
            new UserEmail(email),
            new UserPassword(password),
            new UserCreatedAt(createdAt)
        );
        
        return this.userRepositoryPort.update(command)
    }
}
