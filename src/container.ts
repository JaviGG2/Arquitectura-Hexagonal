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
import { envConfig } from "./common/infrastructure/config/env.config";
import { InMemoryEmployeeRepository } from "./core/employee/infrastructure/adapters/output/persistence/in-memory/in-memory-employee.repository";
import { CreateEmployeeUseCase } from "./core/employee/application/uses-cases/create-employee.use-case";
import { UpdateEmployeeUseCase } from "./core/employee/application/uses-cases/update-employee.use-case";
import { DeleteEmployeeUseCase } from "./core/employee/application/uses-cases/delete-user.use-case";
import { FindOneEmployeeByIdUseCase } from "./core/employee/application/uses-cases/find-one-employee-by-id.use-case";
import { FindOneEmployeeByEmailUseCase } from "./core/employee/application/uses-cases/find-one-employee-by-email.use-case";
import { FindAllEmployeesUseCase } from "./core/employee/application/uses-cases/find-all-employee-.use-case";
import { EmployeeController } from "./core/employee/infrastructure/adapters/input/controllers/employee.controller";
import { EmployeeRoute } from "./core/employee/infrastructure/adapters/input/routes/employee.route";


const httpErrorHandler = new HttpErrorHandler();

const inMemoryUserRepository = new InMemoryUserRepository()
const mongoUserRepository = new MongoUserRepository()
const inMemoryEmployeeRepository = new InMemoryEmployeeRepository();

const bcryptPasswordHasherAdapter = new BcryptPasswordHasherAdapter(envConfig.saltRound);
const jwtGenerateAdapter = new JwtGenerateAdapter(envConfig.jwtSecret);

//* Use Case (User)
const createUserUseCase = new CreateUserUseCase(mongoUserRepository, bcryptPasswordHasherAdapter);
const updateUserUseCase = new UpdateUserUseCase(mongoUserRepository);
const deleteUserUseCase = new DeleteUserUseCase(mongoUserRepository);
const findOneUserByIdUseCase = new FinOneUserByIdUseCase(mongoUserRepository);
const findOneUserByEmailUseCase = new FindOneUserByEmailUseCase(mongoUserRepository);
const findAllUsersUseCase = new FindAllUsersUseCase(mongoUserRepository);

//* Use Case (Employee)
const createEmployeeUseCase = new CreateEmployeeUseCase(inMemoryEmployeeRepository);
const updateEmployeeUseCase = new UpdateEmployeeUseCase(inMemoryEmployeeRepository);
const deleteEmployeeUseCase = new DeleteEmployeeUseCase(inMemoryEmployeeRepository);
const findOneEmployeeByIdUseCase = new FindOneEmployeeByIdUseCase(inMemoryEmployeeRepository);
const findOneEmployeeByEmailUseCase = new FindOneEmployeeByEmailUseCase(inMemoryEmployeeRepository);
const findAllEmployeesUseCase = new FindAllEmployeesUseCase(inMemoryEmployeeRepository);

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

//* Controllers (Employee)
const employeeController = new EmployeeController(
    createEmployeeUseCase,
    updateEmployeeUseCase,
    deleteEmployeeUseCase,
    findOneEmployeeByIdUseCase,
    findOneEmployeeByEmailUseCase,
    findAllEmployeesUseCase,
    httpErrorHandler
);
//* Routes (Employee)
const employeeRoute = new EmployeeRoute(employeeController);

//* Routes (Auth)
const authRoute = new AuthRoute(authController);

const factory = new FactoryRoute(userRoute, authRoute, employeeRoute);

export const mongoConfig = new MongoConfig({
    uri: envConfig.mongoUri,
    dbName: envConfig.mongoDbName
});


export const server = new AppServer({ port: envConfig.port, router: factory.router });




