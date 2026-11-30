import { SignInRequest } from "../dtos/requests/sign-in.request";
import { AuthUser } from "./../dtos/responses/auth-user.response";
import { UserRepositoryPort } from '../../../user/domain/ports/output/user-repository.port';
import { UserEmail } from "../../../user/domain/value-objects/user-email";
import { ManagerError } from "../../../common/errors/manager.error";
import { JwtConfig } from "../../../common/config/jwt.config";

interface UseCase {
    execute( signInRequest: SignInRequest ): Promise<AuthUser>
}


export class SignInUseCase implements UseCase {
    constructor(private readonly userRepositoryPort: UserRepositoryPort){}
    
    async execute(signInRequest: SignInRequest): Promise<AuthUser> {
        const { email, password } = signInRequest;

        const user = await this.userRepositoryPort.findOneByEmail( new UserEmail(email) );
        if(user == null) throw ManagerError.badRequest("Credenciales no validas");

        //* Validar contraseña
        if( user.password.value !== password ) throw ManagerError.badRequest("Credenciales no validas");

        const token = await JwtConfig.sign({ email: user.email.value });
        if(token === null) throw ManagerError.internalServerError("Error Inesperado, revise los logs");

        return {
            user: user.mapToPrimitive(),
            token
        }
    }
}