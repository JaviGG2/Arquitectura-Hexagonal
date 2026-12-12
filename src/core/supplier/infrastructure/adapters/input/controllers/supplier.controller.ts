import { Request, Response } from "express";
import { PaginationRequest } from "../../../../../../common/application/dtos/requests/pagination.request";
import { HttpErrorHandler } from "../../../../../../common/infrastructure/adapters/input/handlers/http-error.handler";
import { CreateSupplierRequest } from "../../../../application/dtos/requests/create-supplier.request";
import { UpdateSupplierRequest } from "../../../../application/dtos/requests/update-supplier.request";
import { CreateSupplierUseCase } from "../../../../application/uses-cases/create-supplier.use-case";
import { DeleteSupplierUseCase } from "../../../../application/uses-cases/delete-supplier.use-case";
import { FindAllSupplierUseCase } from "../../../../application/uses-cases/find-all-supplier.use-case";
import { FindOneSupplierByEmailUseCase } from "../../../../application/uses-cases/find-one-supplier-by-email.use-case";
import { FindOneSupplierByIdUseCase } from "../../../../application/uses-cases/find-one-supplier-by-id.use-case";
import { UpdateSupplierUseCase } from "../../../../application/uses-cases/update-supplier.use-case";

export class SupplierController {
  constructor(
    private readonly createSupplierUseCase: CreateSupplierUseCase,
    private readonly updateSupplierUseCase: UpdateSupplierUseCase,
    private readonly deleteSupplierUseCase: DeleteSupplierUseCase,
    private readonly findOneSupplierByIdUseCase: FindOneSupplierByIdUseCase,
    private readonly findOneSupplierByEmailUseCase: FindOneSupplierByEmailUseCase,
    private readonly findAllSupplierUseCase: FindAllSupplierUseCase,
    private readonly httpErrorHandler: HttpErrorHandler,
  ) {}

  create = (req: Request, res: Response) => {
    const [error, createSupplierRequest] = CreateSupplierRequest.validate(
      req.body,
    );
    if (error) {
      res.status(400).json({ error, status: 400 });
      return;
    }

    this.createSupplierUseCase
      .execute(createSupplierRequest!)
      .then(() => res.status(201).send())
      .catch((err) => this.httpErrorHandler.error(err, res));
  };

  update = (req: Request, res: Response) => {
    const [error, updateSupplierRequest] = UpdateSupplierRequest.validate({
      ...req.body,
      id: req.params.id ?? req.body?.id,
    });
    if (error) {
      res.status(400).json({ error, status: 400 });
      return;
    }

    this.updateSupplierUseCase
      .execute(updateSupplierRequest!)
      .then(() => res.status(200).send())
      .catch((err) => this.httpErrorHandler.error(err, res));
  };

  delete = (req: Request, res: Response) => {
    this.deleteSupplierUseCase
      .execute(req.params.id as string)
      .then(() => res.status(204).send())
      .catch((err) => this.httpErrorHandler.error(err, res));
  };

  findOneById = (req: Request, res: Response) => {
    this.findOneSupplierByIdUseCase
      .execute(req.params.id as string)
      .then((supplier) => res.status(200).json(supplier))
      .catch((err) => this.httpErrorHandler.error(err, res));
  };

  findOneByEmail = (req: Request, res: Response) => {
    this.findOneSupplierByEmailUseCase
      .execute(req.params.email as string)
      .then((supplier) => res.status(200).json(supplier))
      .catch((err) => this.httpErrorHandler.error(err, res));
  };

  findAll = (req: Request, res: Response) => {
    const [error, paginationRequest] = PaginationRequest.validate(req.query);
    if (error) {
      res.status(400).json({ error, status: 400 });
      return;
    }

    this.findAllSupplierUseCase
      .execute(paginationRequest!)
      .then((suppliers) => res.status(200).json(suppliers))
      .catch((err) => this.httpErrorHandler.error(err, res));
  };
}
