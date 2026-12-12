export class SupplierResponse {
  constructor(
    public id: string,
    public suppliername: string,
    public email: string,
    public phone: number,
    public createdAt: Date,
  ) {}
}
