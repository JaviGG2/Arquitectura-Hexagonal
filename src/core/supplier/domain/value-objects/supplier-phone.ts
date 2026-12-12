import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierPhone {
  public value: number;

  constructor(value: number) {
    this.value = value;
    this.validate();
  }

  private validate() {
    if (!this.value) throw ManagerError.badRequest("telefono es requirida");
    if (!/^\d+$/.test(this.value))
      throw ManagerError.badRequest("telefono solo puede contener numeros");
  }
}
