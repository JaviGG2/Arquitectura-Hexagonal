import { UpdateUserCommand } from "../../domain/commands/update-supplier.command";
import { UserRepositoryPort } from "../../domain/ports/output/user-repository.port";
import { UserCreatedAt } from "../../domain/value-objects/supplier-created-at";
import { UserEmail } from "../../domain/value-objects/supplier-email";
import { UserId } from "../../domain/value-objects/supplier-id";
import { UserName } from "../../domain/value-objects/supplier-name";
import { UserPassword } from "../../domain/value-objects/supplier-phone";
import { UpdateUserRequest } from "../dtos/requests/update-user.request";

interface UseCase {
  execute(updateUserRequest: UpdateUserRequest): Promise<void>;
}

export class UpdateUserUseCase implements UseCase {
  constructor(private readonly userRepositoryPort: UserRepositoryPort) {}

  async execute(updateUserRequest: UpdateUserRequest): Promise<void> {
    const { id, username, email, password, createdAt } = updateUserRequest;

    const command = new UpdateUserCommand(
      new UserId(id),
      new UserName(username),
      new UserEmail(email),
      new UserPassword(password),
      new UserCreatedAt(createdAt),
    );

    return this.userRepositoryPort.update(command);
  }
}
