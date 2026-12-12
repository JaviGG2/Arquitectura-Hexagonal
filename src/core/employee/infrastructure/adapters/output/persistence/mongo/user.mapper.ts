import { User } from "../../../../../domain/value-objects/employee";
import { UserCreatedAt } from "../../../../../domain/value-objects/employee-create-at";
import { UserEmail } from "../../../../../domain/value-objects/employee-email";
import { UserId } from "../../../../../domain/value-objects/employee-id";
import { UserPassword } from "../../../../../domain/value-objects/employee-position";
import { UserName } from "../../../../../domain/value-objects/employee-name";

export class UserMapper {

    static toDomain( data: {[key: string]: any} ): User{
        const { id, _id ,username, email, password, createdAt } = data;
        return new User(
            new UserId(id || _id),
            new UserName(username),
            new UserEmail(email),
            new UserPassword(password),
            new UserCreatedAt(createdAt),
        )
    }
}

