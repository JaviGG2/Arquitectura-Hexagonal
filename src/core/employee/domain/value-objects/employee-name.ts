import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class EmployeeName {
    public value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Nombre del empleado es requerido");
        if( this.value.length < 3 ) throw ManagerError.badRequest("Nombre del empleado es muy corto");
    }
}