import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class CustomerId {
    public value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Id del cliente es requirido");
        if( this.value.length<5 ) throw ManagerError.badRequest("Id no valido");
    }
}