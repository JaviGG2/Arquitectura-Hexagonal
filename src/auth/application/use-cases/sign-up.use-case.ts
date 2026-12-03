import { SignInRequest } from "../dtos/requests/sign-in.request";
import { AuthUser } from "./../dtos/responses/auth-user.response";
import { UserRepositoryPort } from '../../../user/domain/ports/output/user-repository.port';
import { UserEmail } from "../../../user/domain/value-objects/user-email";
import { ManagerError } from "../../../common/errors/manager.error";
import { SignUpRequest } from "../dtos/requests/sign-up.request";
import { CreateUserCommand } from "../../../user/domain/commands/create-user.command";
import { UserName } from "../../../user/domain/value-objects/username";
import { UserPassword } from "../../../user/domain/value-objects/user-password";
import { UserCreatedAt } from "../../../user/domain/value-objects/user-created-at";
import { BcryptConfig } from "../../../common/config/bcrypt.config";

interface UseCase {
    execute( signUpRequest: SignUpRequest ): Promise<void>
}

export class SignUpUseCase implements UseCase {
    constructor(
        private readonly userRepositoryPort: UserRepositoryPort,
        private readonly bcryptConfig: BcryptConfig,
    ){}
    
    async execute(signUpRequest: SignUpRequest): Promise<void> {
        const { email, password, username } = signUpRequest;

        const passwordHash = await this.bcryptConfig.hash(password);

        const command = new CreateUserCommand(
            new UserName(username),
            new UserEmail(email),
            new UserPassword(passwordHash),
            new UserCreatedAt(new Date()),
        )

        return await this.userRepositoryPort.save(command);
    }
}