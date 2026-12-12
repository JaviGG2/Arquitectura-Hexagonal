export class UpdateSupplierRequest {
  constructor(
    public id: string,
    public suppliername: string,
    public email: string,
    public phone: number,
    public createdAt: Date,
  ) {}

  static validate(data: {
    [key: string]: any;
  }): [string | undefined, UpdateSupplierRequest | undefined] {
    const { id, suppliername, email, phone, createdAt } = data;

    if (!id) return ["Id es requerido", undefined];
    if (!suppliername) return ["Nombre de proveedor es requerido", undefined];
    if (!email) return ["Email es requerido", undefined];
    if (phone === undefined || phone === null || phone === "")
      return ["Telefono es requerido", undefined];

    const parsedPhone = Number(phone);
    if (Number.isNaN(parsedPhone)) return ["Telefono no valido", undefined];

    const parsedDate = new Date(createdAt);
    if (!createdAt || Number.isNaN(parsedDate.getTime()))
      return ["Fecha no valida", undefined];

    return [
      undefined,
      new UpdateSupplierRequest(id, suppliername, email, parsedPhone, parsedDate),
    ];
  }
}
