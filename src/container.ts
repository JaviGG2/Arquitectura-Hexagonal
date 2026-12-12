import { HttpErrorHandler } from "./common/infrastructure/adapters/input/handlers/http-error.handler";
import { BcryptPasswordHasherAdapter } from "./common/infrastructure/adapters/output/security/bcrypt-password-hasher.adapter";
import { JwtGenerateAdapter } from "./common/infrastructure/adapters/output/security/jwt-generate.adapter";
import { envConfig } from "./common/infrastructure/config/env.config";
import { MongoConfig } from "./common/infrastructure/config/mongo.config";
import { SignInUseCase } from "./core/auth/application/use-cases/sign-in.use-case";
import { SignUpUseCase } from "./core/auth/application/use-cases/sign-up.use-case";
import { AuthController } from "./core/auth/infrastructure/adapters/input/controllers/auth.controller";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";
import { CreateEmployeeUseCase } from "./core/employee/application/uses-cases/create-employee.use-case";
import { DeleteEmployeeUseCase } from "./core/employee/application/uses-cases/delete-user.use-case";
import { FindAllEmployeesUseCase } from "./core/employee/application/uses-cases/find-all-employee-.use-case";
import { FindOneEmployeeByEmailUseCase } from "./core/employee/application/uses-cases/find-one-employee-by-email.use-case";
import { FindOneEmployeeByIdUseCase } from "./core/employee/application/uses-cases/find-one-employee-by-id.use-case";
import { UpdateEmployeeUseCase } from "./core/employee/application/uses-cases/update-employee.use-case";
import { EmployeeController } from "./core/employee/infrastructure/adapters/input/controllers/employee.controller";
import { EmployeeRoute } from "./core/employee/infrastructure/adapters/input/routes/employee.route";
import { InMemoryEmployeeRepository } from "./core/employee/infrastructure/adapters/output/persistence/in-memory/in-memory-employee.repository";
import { CreateSupplierUseCase } from "./core/supplier/application/uses-cases/create-supplier.use-case";
import { DeleteSupplierUseCase } from "./core/supplier/application/uses-cases/delete-supplier.use-case";
import { FindAllSupplierUseCase } from "./core/supplier/application/uses-cases/find-all-supplier.use-case";
import { FindOneSupplierByEmailUseCase } from "./core/supplier/application/uses-cases/find-one-supplier-by-email.use-case";
import { FindOneSupplierByIdUseCase } from "./core/supplier/application/uses-cases/find-one-supplier-by-id.use-case";
import { UpdateSupplierUseCase } from "./core/supplier/application/uses-cases/update-supplier.use-case";
import { SupplierController } from "./core/supplier/infrastructure/adapters/input/controllers/supplier.controller";
import { SupplierRoute } from "./core/supplier/infrastructure/adapters/input/routes/supplier.route";
import { MongoSupplierRepository } from "./core/supplier/infrastructure/adapters/output/persistence/mongo/mongo-supplier.repository";
import { CreateCustomerUseCase } from "./core/customer/application/uses-cases/create-customer.use-case";
import { DeleteCustomerUseCase } from "./core/customer/application/uses-cases/delete-customer.use-case";
import { FindAllCustomersUseCase } from "./core/customer/application/uses-cases/find-all-customers.use-case";
import { FindOneCustomerByIdUseCase } from "./core/customer/application/uses-cases/find-one-customer-by-id.use-case";
import { FindOneCustomerByEmailUseCase } from "./core/customer/application/uses-cases/find-one-customer-by-email.use-case";
import { UpdateCustomerUseCase } from "./core/customer/application/uses-cases/update-customer.use-case";
import { CustomerController } from "./core/customer/infrastructure/adapters/input/controllers/customer.controller";
import { CustomerRoute } from "./core/customer/infrastructure/adapters/input/routes/user.route";
import { MongoCustomerRepository } from "./core/customer/infrastructure/adapters/output/persistence/mongo/mongo-customer.repository";
import { CreateUserUseCase } from "./core/user/application/uses-cases/create-user.use-case";
import { DeleteUserUseCase } from "./core/user/application/uses-cases/delete-user.use-case";
import { FindAllUsersUseCase } from "./core/user/application/uses-cases/find-all-users.use-case";
import { FindOneUserByEmailUseCase } from "./core/user/application/uses-cases/find-one-user-by-email.use-case";
import { FinOneUserByIdUseCase } from "./core/user/application/uses-cases/find-one-user-by-id.use-case";
import { UpdateUserUseCase } from "./core/user/application/uses-cases/update-user.use-case";
import { UserController } from "./core/user/infrastructure/adapters/input/controllers/user.controller";
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";
import { InMemoryUserRepository } from "./core/user/infrastructure/adapters/output/persistence/in-memory/in-memory-user.repository";
import { MongoUserRepository } from "./core/user/infrastructure/adapters/output/persistence/mongo/mongo-user.repository";
import { FactoryRoute } from "./factory-route";
import { AppServer } from "./server";

const httpErrorHandler = new HttpErrorHandler();

const inMemoryUserRepository = new InMemoryUserRepository();
const mongoUserRepository = new MongoUserRepository();

// employee
const inMemoryEmployeeRepository = new InMemoryEmployeeRepository();

//supplier
const mongoSupplierRepository = new MongoSupplierRepository();

//customer
const mongoCustomerRepository = new MongoCustomerRepository();

const bcryptPasswordHasherAdapter = new BcryptPasswordHasherAdapter(
  envConfig.saltRound,
);
const jwtGenerateAdapter = new JwtGenerateAdapter(envConfig.jwtSecret);

//* Use Case (User)
const createUserUseCase = new CreateUserUseCase(
  mongoUserRepository,
  bcryptPasswordHasherAdapter,
);
const updateUserUseCase = new UpdateUserUseCase(mongoUserRepository);
const deleteUserUseCase = new DeleteUserUseCase(mongoUserRepository);
const findOneUserByIdUseCase = new FinOneUserByIdUseCase(mongoUserRepository);
const findOneUserByEmailUseCase = new FindOneUserByEmailUseCase(
  mongoUserRepository,
);
const findAllUsersUseCase = new FindAllUsersUseCase(mongoUserRepository);

//* Use Case (Employee)
const createEmployeeUseCase = new CreateEmployeeUseCase(
  inMemoryEmployeeRepository,
);
const updateEmployeeUseCase = new UpdateEmployeeUseCase(
  inMemoryEmployeeRepository,
);
const deleteEmployeeUseCase = new DeleteEmployeeUseCase(
  inMemoryEmployeeRepository,
);
const findOneEmployeeByIdUseCase = new FindOneEmployeeByIdUseCase(
  inMemoryEmployeeRepository,
);
const findOneEmployeeByEmailUseCase = new FindOneEmployeeByEmailUseCase(
  inMemoryEmployeeRepository,
);
const findAllEmployeesUseCase = new FindAllEmployeesUseCase(
  inMemoryEmployeeRepository,
);

//* Use Case (Auth)
const signInUseCase = new SignInUseCase(
  mongoUserRepository,
  bcryptPasswordHasherAdapter,
  jwtGenerateAdapter,
);
const signUpUseCase = new SignUpUseCase(
  mongoUserRepository,
  bcryptPasswordHasherAdapter,
);

//* Use Case (Supplier)
const createSupplierUseCase = new CreateSupplierUseCase(
  mongoSupplierRepository,
);
const updateSupplierUseCase = new UpdateSupplierUseCase(
  mongoSupplierRepository,
);
const deleteSupplierUseCase = new DeleteSupplierUseCase(
  mongoSupplierRepository,
);
const findOneSupplierByIdUseCase = new FindOneSupplierByIdUseCase(
  mongoSupplierRepository,
);
const findOneSupplierByEmailUseCase = new FindOneSupplierByEmailUseCase(
  mongoSupplierRepository,
);
const findAllSupplierUseCase = new FindAllSupplierUseCase(
  mongoSupplierRepository,
);

//* Use Case (Customer)
const createCustomerUseCase = new CreateCustomerUseCase(
  mongoCustomerRepository,
);
const updateCustomerUseCase = new UpdateCustomerUseCase(
  mongoCustomerRepository,
);
const deleteCustomerUseCase = new DeleteCustomerUseCase(
  mongoCustomerRepository,
);
const findOneCustomerByIdUseCase = new FindOneCustomerByIdUseCase(
  mongoCustomerRepository,
);
const findOneCustomerByEmailUseCase = new FindOneCustomerByEmailUseCase(
  mongoCustomerRepository,
);
const findAllCustomersUseCase = new FindAllCustomersUseCase(
  mongoCustomerRepository,
);

//* Controllers (User)
const userController = new UserController(
  createUserUseCase,
  updateUserUseCase,
  deleteUserUseCase,
  findOneUserByIdUseCase,
  findOneUserByEmailUseCase,
  findAllUsersUseCase,
  httpErrorHandler,
);
//* Controllers (Auth)
const authController = new AuthController(
  signInUseCase,
  signUpUseCase,
  httpErrorHandler,
);
//* Controllers (Employee)
const employeeController = new EmployeeController(
  createEmployeeUseCase,
  updateEmployeeUseCase,
  deleteEmployeeUseCase,
  findOneEmployeeByIdUseCase,
  findOneEmployeeByEmailUseCase,
  findAllEmployeesUseCase,
  httpErrorHandler,
);
//* Controllers (Supplier)
const supplierController = new SupplierController(
  createSupplierUseCase,
  updateSupplierUseCase,
  deleteSupplierUseCase,
  findOneSupplierByIdUseCase,
  findOneSupplierByEmailUseCase,
  findAllSupplierUseCase,
  httpErrorHandler,
);

//* Controllers (Customer)
const customerController = new CustomerController(
  createCustomerUseCase,
  updateCustomerUseCase,
  deleteCustomerUseCase,
  findOneCustomerByIdUseCase,
  findOneCustomerByEmailUseCase,
  findAllCustomersUseCase,
  httpErrorHandler,
);

//* Routes (User)
const userRoute = new UserRoute(userController);

//* Routes (Auth)
const authRoute = new AuthRoute(authController);

//* Routes (Employee)
const employeeRoute = new EmployeeRoute(employeeController);

//* Routes (Supplier)
const supplierRoute = new SupplierRoute(supplierController);

//* Routes (Customer)
const customerRoute = new CustomerRoute(customerController);

const factory = new FactoryRoute(
  userRoute,
  authRoute,
  employeeRoute,
  supplierRoute,
  customerRoute,
);

export const mongoConfig = new MongoConfig({
  uri: envConfig.mongoUri,
  dbName: envConfig.mongoDbName,
});

export const server = new AppServer({
  port: envConfig.port,
  router: factory.router,
});
