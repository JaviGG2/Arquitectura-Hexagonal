import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierName {
  public value: string;

  constructor(value: string) {
    this.value = value;
    this.validate();
  }

  private validate() {
    if (!this.value) throw ManagerError.badRequest("Nombre es requerido");
    if (this.value.length < 2)
      throw ManagerError.badRequest("Nombre es muy corto");
  }
}
