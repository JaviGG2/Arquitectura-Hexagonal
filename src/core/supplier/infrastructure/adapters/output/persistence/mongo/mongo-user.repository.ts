import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateUserCommand } from "../../../../../domain/commands/create-user.command";
import { UpdateUserCommand } from "../../../../../domain/commands/update-user.command";
import { UserRepositoryPort } from "../../../../../domain/ports/output/user-repository.port";
import { User } from "../../../../../domain/value-objects/user";
import { UserEmail } from "../../../../../domain/value-objects/user-email";
import { UserId } from "../../../../../domain/value-objects/user-id";
import { UserModel } from "./models/user.model";
import { UserMapper } from "./user.mapper";

export class MongoUserRepository implements UserRepositoryPort {
    
    async save(createUserCommand: CreateUserCommand): Promise<void> {
        const { email, password, username } = createUserCommand;

        try {
            const user = await UserModel.create({ 
                username: username.value,
                email: email.value,
                password: password.value,
            });
    
            await user.save();
        } catch (error) {
            throw error;
        }
    }
    async update(updateUserCommand: UpdateUserCommand): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async delete(userId: UserId): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async findOneById(userId: UserId): Promise<User | null> {
        try {
            const user = await UserModel.findById(userId.value);
            
            if( !user )return null;

            return UserMapper.toDomain(user);
        } catch (error) {
            throw error;
        }
    }
    async findOneByEmail(userEmail: UserEmail): Promise<User | null> {
        try {
            const user = await UserModel.findOne({email: userEmail.value});
            
            if( !user ) return null;

            return UserMapper.toDomain(user);
        } catch (error) {
            throw error;
        }
    }
    async findAll(paginationCommand: PaginationCommand): Promise<User[] | null> {
        const users = await UserModel.find();

        return  users.map((user)=>UserMapper.toDomain(user));
    }
}