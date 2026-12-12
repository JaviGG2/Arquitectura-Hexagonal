import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class CustomerAddres {
    public value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("la dirección es requerida");
        if( this.value.length < 6 ) throw ManagerError.badRequest("Direccion no valida");
    }
}