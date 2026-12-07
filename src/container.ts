import { MongoConfig } from "./common/infrastructure/config/mongo.config";
import { BcryptPasswordHasherAdapter } from "./common/infrastructure/adapters/output/security/bcrypt-password-hasher.adapter";
import { JwtGenerateAdapter } from "./common/infrastructure/adapters/output/security/jwt-generate.adapter";
import { FactoryRoute } from "./factory-route";
import { AppServer } from "./server";
import { HttpErrorHandler } from "./common/infrastructure/adapters/input/handlers/http-error.handler";
import { InMemoryUserRepository } from "./core/user/infrastructure/adapters/output/persistence/in-memory/in-memory-user.repository";
import { MongoUserRepository } from "./core/user/infrastructure/adapters/output/persistence/mongo/mongo-user.repository";
import { CreateUserUseCase } from "./core/user/application/uses-cases/create-user.use-case";
import { UpdateUserUseCase } from "./core/user/application/uses-cases/update-user.use-case";
import { DeleteUserUseCase } from "./core/user/application/uses-cases/delete-user.use-case";
import { FinOneUserByIdUseCase } from "./core/user/application/uses-cases/find-one-user-by-id.use-case";
import { FindOneUserByEmailUseCase } from "./core/user/application/uses-cases/find-one-user-by-email.use-case";
import { FindAllUsersUseCase } from "./core/user/application/uses-cases/find-all-users.use-case";
import { SignInUseCase } from "./core/auth/application/use-cases/sign-in.use-case";
import { SignUpUseCase } from "./core/auth/application/use-cases/sign-up.use-case";
import { UserController } from "./core/user/infrastructure/adapters/input/controllers/user.controller";
import { AuthController } from "./core/auth/infrastructure/adapters/input/controllers/auth.controller";
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";


const httpErrorHandler = new HttpErrorHandler();

const inMemoryUserRepository = new InMemoryUserRepository()
const mongoUserRepository = new MongoUserRepository()

const bcryptPasswordHasherAdapter = new BcryptPasswordHasherAdapter();
const jwtGenerateAdapter = new JwtGenerateAdapter();

//* Use Case (User)
const createUserUseCase = new CreateUserUseCase(mongoUserRepository, bcryptPasswordHasherAdapter);
const updateUserUseCase = new UpdateUserUseCase(mongoUserRepository);
const deleteUserUseCase = new DeleteUserUseCase(mongoUserRepository);
const findOneUserByIdUseCase = new FinOneUserByIdUseCase(mongoUserRepository);
const findOneUserByEmailUseCase = new FindOneUserByEmailUseCase(mongoUserRepository);
const findAllUsersUseCase = new FindAllUsersUseCase(mongoUserRepository);

//* Use Case (Auth)
const signInUseCase = new SignInUseCase(mongoUserRepository, bcryptPasswordHasherAdapter, jwtGenerateAdapter)
const signUpUseCase = new SignUpUseCase(mongoUserRepository, bcryptPasswordHasherAdapter)


//* Controllers (User)
const userController = new UserController(
    createUserUseCase,
    updateUserUseCase,
    deleteUserUseCase,
    findOneUserByIdUseCase,
    findOneUserByEmailUseCase,
    findAllUsersUseCase,
    httpErrorHandler
)
//* Controllers (Auth)
const authController = new AuthController(
    signInUseCase,
    signUpUseCase,
    httpErrorHandler
)

//* Routes (User)
const userRoute = new UserRoute(userController);

//* Routes (Auth)
const authRoute = new AuthRoute(authController);

const factory = new FactoryRoute(userRoute, authRoute);

export const mongoConfig = new MongoConfig({
    uri: "mongodb://root:example@localhost:27017/",
    dbName: "hexagono"
});


export const server = new AppServer({ port: 3000, router: factory.router });




