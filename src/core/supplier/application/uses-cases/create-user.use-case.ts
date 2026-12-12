import { PasswordHasherPort } from "../../../../common/domain/ports/output/password-hasher.port";
import { CreateUserCommand } from "../../domain/commands/create-supplier.command";
import { UserRepositoryPort } from "../../domain/ports/output/user-repository.port";
import { UserCreatedAt } from "../../domain/value-objects/supplier-created-at";
import { UserEmail } from "../../domain/value-objects/supplier-email";
import { UserName } from "../../domain/value-objects/supplier-name";
import { UserPassword } from "../../domain/value-objects/supplier-phone";
import { CreateUserRequest } from "../dtos/requests/create-user.request";

interface UseCase {
  execute(createUserRequest: CreateUserRequest): Promise<void>;
}

export class CreateUserUseCase implements UseCase {
  constructor(
    private readonly userRepositoryPort: UserRepositoryPort,
    private readonly passwordHasherPort: PasswordHasherPort,
  ) {}

  async execute(createUserRequest: CreateUserRequest): Promise<void> {
    const { username, email, password, createdAt } = createUserRequest;

    const passwordHash = await this.passwordHasherPort.hash(password);

    const command = new CreateUserCommand(
      new UserName(username),
      new UserEmail(email),
      new UserPassword(passwordHash),
      new UserCreatedAt(createdAt),
    );

    return this.userRepositoryPort.save(command);
  }
}
