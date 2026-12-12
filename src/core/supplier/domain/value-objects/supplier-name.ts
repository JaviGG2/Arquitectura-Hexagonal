import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierName {
  public value: string;

  constructor(value: string) {
    this.value = value;
    this.validate();
  }

  private validate() {
    if (!this.value) throw ManagerError.badRequest("suppliername es requirido");
    if (this.value.length < 3)
      throw ManagerError.badRequest("suppliername es muy corto");
  }
}
