import { CreateUserCommand } from "../../commands/create-user.command";
import { UpdateUserCommand } from "../../commands/update-user.command";
import { UserId } from "../../value-objects/user-id";
import { User } from '../../value-objects/user';
import { UserEmail } from "../../value-objects/user-email";
import { PaginationDto } from '../../../../common/application/dtos/requests/pagination.request';
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";




export abstract class UserRepositoryPort {

    abstract save( createUserCommand: CreateUserCommand ): Promise<void>;
    abstract update( updateUserCommand: UpdateUserCommand ): Promise<void>;
    abstract delete( userId: UserId ): Promise<void>;
    abstract findOneById( userId: UserId ): Promise<User | null>;
    abstract findOneByEmail( userEmail: UserEmail ): Promise<User | null>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<User[] | null>;

}


