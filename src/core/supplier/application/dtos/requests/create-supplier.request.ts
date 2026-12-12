export class CreateSupplierRequest {
  constructor(
    public suppliername: string,
    public email: string,
    public phone: number,
    public createdAt?: Date,
  ) {}

  static validate(data: {
    [key: string]: any;
  }): [string | undefined, CreateSupplierRequest | undefined] {
    const { suppliername, email, phone, createdAt } = data;

    if (!suppliername) return ["Nombre de proveedor es requerido", undefined];
    if (!email) return ["Email es requerido", undefined];
    if (phone === undefined || phone === null || phone === "")
      return ["Telefono es requerido", undefined];

    const parsedPhone = Number(phone);
    if (Number.isNaN(parsedPhone)) return ["Telefono no valido", undefined];

    const parsedDate = createdAt ? new Date(createdAt) : new Date();
    if (Number.isNaN(parsedDate.getTime())) return ["Fecha no valida", undefined];

    return [
      undefined,
      new CreateSupplierRequest(suppliername, email, parsedPhone, parsedDate),
    ];
  }
}
