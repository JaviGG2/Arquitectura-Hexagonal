import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class CustomerCreatedAt {
    public value: Date;

    constructor(
        value: Date
    ){
        this.value = value;
        this.validate(value);
    }

    private validate( value: number | string | Date | undefined | null ){
        // if( !this.value ) throw ManagerError.badRequest("Fecha de creacion es requerida");
        // if( !(this.value instanceof Date) ) throw ManagerError.badRequest("Date Es una fecha inválida");
        if( value == null || value == undefined || value == "" ){
            throw ManagerError.badRequest("Fecha de creacion es requerida");
        }

        const date = value instanceof Date?new Date(value.getTime()):new Date(value);

        if( Number.isNaN( date.getTime() ) ){
            throw ManagerError.badRequest("Fecha de creacion invalida");
        }
    }
}