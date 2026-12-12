import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { ManagerError } from "../../../../../../../common/domain/errors/manager.error";
import { CreateEmployeeCommand } from "../../../../../domain/commands/create-employee.command";
import { UpdateEmployeeCommand } from "../../../../../domain/commands/update-employee.command";
import { EmployeeRepositoryPort } from "../../../../../domain/ports/output/employee-repository.port";
import { Employee } from "../../../../../domain/value-objects/employee";
import { EmployeeEmail } from "../../../../../domain/value-objects/employee-email";
import { EmployeeId } from "../../../../../domain/value-objects/employee-id";
import { EmployeeModel } from "./models/employee.model";
import { EmployeeMapper } from "./employee.mapper";

export class MongoEmployeeRepository implements EmployeeRepositoryPort {
  async save(command: CreateEmployeeCommand): Promise<void> {
    await EmployeeModel.create({
      employeename: command.employeename.value,
      email: command.email.value,
      position: command.position.value,
      salary: command.salary.value,
      createdAt: command.createdAt.value,
    });
  }

  async update(command: UpdateEmployeeCommand): Promise<void> {
    const employee = await EmployeeModel.findByIdAndUpdate(
      command.id.value,
      {
        employeename: command.username.value,
        email: command.email.value,
        position: command.position.value,
        salary: command.salary.value,
        createdAt: command.createdAt.value,
      },
      { new: true, runValidators: true },
    );
    if (!employee) throw ManagerError.notFound("Empleado no existe");
  }

  async delete(employeeId: EmployeeId): Promise<void> {
    const employee = await EmployeeModel.findByIdAndDelete(employeeId.value);
    if (!employee) throw ManagerError.notFound("Empleado no existe");
  }

  async findOneById(employeeId: EmployeeId): Promise<Employee | null> {
    const employee = await EmployeeModel.findById(employeeId.value);
    return employee ? EmployeeMapper.toDomain(employee) : null;
  }

  async findOneByEmail(employeeEmail: EmployeeEmail): Promise<Employee | null> {
    const employee = await EmployeeModel.findOne({ email: employeeEmail.value });
    return employee ? EmployeeMapper.toDomain(employee) : null;
  }

  async findAll(paginationCommand: PaginationCommand): Promise<Employee[]> {
    const page = Number(paginationCommand.page.value);
    const limit = Number(paginationCommand.limit.value);
    const employees = await EmployeeModel.find()
      .skip((page - 1) * limit)
      .limit(limit);

    return employees.map((employee) => EmployeeMapper.toDomain(employee));
  }
}