import { SignInUseCase } from "./auth/application/use-cases/sign-in.use-case";
import { SignUpUseCase } from "./auth/application/use-cases/sign-up.use-case";
import { AuthController } from "./auth/infrastructure/adapters/input/controllers/auth.controller";
import { AuthRoute } from "./auth/infrastructure/adapters/input/routes/auth.route";
import { MongoDB } from "./common/databases/mongodb/mongo-config";
import { BcryptPasswordHasherAdapter } from "./common/infrastructure/adapters/output/security/bcrypt-password-hasher.adapter";
import { JwtGenerateAdapter } from "./common/infrastructure/adapters/output/security/jwt-generate.adapter";
import { FactoryRoute } from "./factory-route";
import { AppServer } from "./server";
import { CreateUserUseCase } from "./user/application/uses-cases/create-user.use-case";
import { DeleteUserUseCase } from "./user/application/uses-cases/delete-user.use-case";
import { FindAllUsersUseCase } from "./user/application/uses-cases/find-all-users.use-case";
import { FindOneUserByEmailUseCase } from "./user/application/uses-cases/find-one-user-by-email.use-case";
import { FinOneUserByIdUseCase } from "./user/application/uses-cases/find-one-user-by-id.use-case";
import { UpdateUserUseCase } from "./user/application/uses-cases/update-user.use-case";
import { UserController } from "./user/infrastructure/adapters/input/controllers/user.controller";
import { UserRoute } from "./user/infrastructure/adapters/input/routes/user.route";
import { InMemoryUserRepository } from "./user/infrastructure/adapters/output/persistence/in-memory/in-memory-user.repository";
import { MongoUserRepository } from "./user/infrastructure/adapters/output/persistence/mongo/mongo-user.repository";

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
)
//* Controllers (Auth)
const authController = new AuthController(
    signInUseCase,
    signUpUseCase
)

//* Routes (User)
const userRoute = new UserRoute(userController);

//* Routes (Auth)
const authRoute = new AuthRoute(authController);

const factory = new FactoryRoute(userRoute, authRoute);

export const mongoDB = new MongoDB({
    uri: "mongodb://root:example@localhost:27017/",
    dbName: "hexagono"
});


export const server = new AppServer({ port: 3000, router: factory.router });




