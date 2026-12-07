import { ManagerError } from "../errors/manager.error";

export class PaginationLimit {
    public value: number;

    constructor(
        value: number
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( Number.isNaN(+this.value) ) throw ManagerError.badRequest("El page debe ser un numero");
        if( this.value < 1 ) throw ManagerError.badRequest("El page minimo debe ser 1");
    }
}