import { ManagerError } from "../../../../../../../common/domain/errors/manager.error";
import { Employee } from "../../../../../domain/value-objects/employee";
import { EmployeeCreatedAt } from "../../../../../domain/value-objects/employee-create-at";
import { EmployeeEmail } from "../../../../../domain/value-objects/employee-email";
import { EmployeeId } from "../../../../../domain/value-objects/employee-id";
import { EmployeeName } from "../../../../../domain/value-objects/employee-name";
import { EmployeePosition } from "../../../../../domain/value-objects/employee-position";
import { EmployeeSalary } from "../../../../../domain/value-objects/employee-salary";

export class EmployeeMapper {
  static toDomain(data: { [key: string]: any }): Employee {
    const { id, _id, employeename, email, position, salary, createdAt } = data;
    const employeeId = id || _id;
    const parsedCreatedAt = new Date(createdAt);

    if (
      !employeeId ||
      typeof employeename !== "string" ||
      typeof email !== "string" ||
      typeof position !== "string" ||
      !Number.isFinite(Number(salary)) ||
      Number.isNaN(parsedCreatedAt.getTime())
    ) {
      throw ManagerError.internalServerError("Los datos del empleado en MongoDB no son validos");
    }

    return new Employee(
      new EmployeeId(employeeId.toString()),
      new EmployeeName(employeename),
      new EmployeeEmail(email),
      new EmployeeSalary(Number(salary)),
      new EmployeePosition(position),
      new EmployeeCreatedAt(parsedCreatedAt),
    );
  }
}

