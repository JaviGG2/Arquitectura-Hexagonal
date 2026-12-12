import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class CustomerPhoneNumber {
    public value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("El numero de telefono del cliente es requirido");
        if( this.value.length<5 ) throw ManagerError.badRequest("Numero de telefono no valido");
    }
}