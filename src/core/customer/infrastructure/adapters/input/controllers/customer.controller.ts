import { Request, Response } from "express"
import { CreateCustomerUseCase } from "../../../../application/uses-cases/create-customer.use-case"
import { CreateCustomerRequest } from "../../../../application/dtos/requests/create-customer.request"
import { UpdateCustomerRequest } from "../../../../application/dtos/requests/update-customer.request"
import { UpdateCustomerUseCase } from "../../../../application/uses-cases/update-customer.use-case"
import { DeleteCustomerUseCase } from "../../../../application/uses-cases/delete-customer.use-case"
import { FindOneCustomerByIdUseCase } from "../../../../application/uses-cases/find-one-customer-by-id.use-case"
import { FindAllCustomersUseCase } from "../../../../application/uses-cases/find-all-customers.use-case"
import { FindOneCustomerByEmailUseCase } from "../../../../application/uses-cases/find-one-customer-by-email.use-case"
import { HttpErrorHandler } from "../../../../../../common/infrastructure/adapters/input/handlers/http-error.handler"
import { PaginationRequest } from "../../../../../../common/application/dtos/requests/pagination.request"

export class CustomerController {

    constructor(
        private readonly createCustomerUseCase: CreateCustomerUseCase,
        private readonly updateCustomerUseCase: UpdateCustomerUseCase,
        private readonly deleteCustomerUseCase: DeleteCustomerUseCase,
        private readonly findOneCustomerByIdUseCase: FindOneCustomerByIdUseCase,
        private readonly findOneCustomerByEmailUseCase: FindOneCustomerByEmailUseCase,
        private readonly findAllCustomersUseCase: FindAllCustomersUseCase,
        private readonly httpErrorHandler: HttpErrorHandler,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createCustomerRequest] = CreateCustomerRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.createCustomerUseCase.execute(createCustomerRequest!)
            .then((user) => res.status(201).json(user))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    update = (req: Request, res: Response) => {
        const [error, createCustomerRequest] = UpdateCustomerRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.updateCustomerUseCase.execute(createCustomerRequest!)
            .then((customer) => res.status(200).json(customer))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    delete = (req: Request, res: Response) => {

        //* Use Case
        this.deleteCustomerUseCase.execute(req.params.id as string)
            .then((customer) => res.status(200).json(customer))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneById = (req: Request, res: Response) => {

        //* Use Case
        this.findOneCustomerByIdUseCase.execute(req.params.id as string)
            .then((customer) => res.status(200).json(customer))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneByEmail = (req: Request, res: Response) => {

        //* Use Case
        this.findOneCustomerByEmailUseCase.execute(req.params.email as string)
            .then((customer) => res.status(200).json(customer))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findAllCustomers = (req: Request, res: Response) => {

        const [error, paginationRequest] = PaginationRequest.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.findAllCustomersUseCase.execute(paginationRequest!)
            .then((customer) => res.status(200).json(customer))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }
}





