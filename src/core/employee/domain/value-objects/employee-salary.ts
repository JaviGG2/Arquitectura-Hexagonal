import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class EmployeeSalary {
    public value: number;

    constructor(
        value: number
    ){
        this.value = value;
        this.validate(value);
    }

    private validate( value: number | string | Date | undefined | null ){
        
        if( value == null || value == undefined || value == "" ){
            throw ManagerError.badRequest("Salario es requerido");
        }

        if( typeof value === "string" ){
            value = parseFloat(value);
        }

        if( Number.isNaN( value ) ){
            throw ManagerError.badRequest("Salario es invalido");
        }
    }
}