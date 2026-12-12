import { User } from "../../../../../domain/value-objects/supplier";
import { UserCreatedAt } from "../../../../../domain/value-objects/supplier-created-at";
import { UserEmail } from "../../../../../domain/value-objects/supplier-email";
import { UserId } from "../../../../../domain/value-objects/supplier-id";
import { UserName } from "../../../../../domain/value-objects/supplier-name";
import { UserPassword } from "../../../../../domain/value-objects/supplier-phone";

export class UserMapper {
  static toDomain(data: { [key: string]: any }): User {
    const { id, _id, username, email, password, createdAt } = data;
    return new User(
      new UserId(id || _id),
      new UserName(username),
      new UserEmail(email),
      new UserPassword(password),
      new UserCreatedAt(createdAt),
    );
  }
}
