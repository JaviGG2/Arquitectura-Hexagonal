import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UserRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { UserEmail } from "../../domain/value-objects/employee-email";
import { UserResponse } from "../dtos/responses/employee.response";


interface UseCase {
    execute(  userEmail: string  ): Promise<UserResponse | null>
}

export class FindOneUserByEmailUseCase implements UseCase {
    
    constructor(
        private readonly userRepositoryPort: UserRepositoryPort
    ){}

    async execute(userEmail: string): Promise<UserResponse | null> {
        const user = await this.userRepositoryPort.findOneByEmail( new UserEmail(userEmail) );

        if(!user) throw ManagerError.notFound("Usuario no existe");

        const { id, username, email, createdAt } = user.mapToPrimitive();

        return { id, username, email, createdAt };
    }
}
