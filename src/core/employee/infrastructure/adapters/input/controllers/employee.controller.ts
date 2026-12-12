import { Request, Response } from "express"
import { CreateEmployeeUseCase } from "../../../../application/uses-cases/create-employee.use-case"
import { CreateEmployeeRequest } from "../../../../application/dtos/requests/create-employee.request"
import { UpdateEmployeeRequest } from "../../../../application/dtos/requests/update-employee.request"
import { UpdateEmployeeUseCase } from "../../../../application/uses-cases/update-employee.use-case"
import { DeleteEmployeeUseCase } from "../../../../application/uses-cases/delete-user.use-case"
import { FindOneEmployeeByIdUseCase } from "../../../../application/uses-cases/find-one-employee-by-id.use-case"
import { FindAllEmployeesUseCase } from "../../../../application/uses-cases/find-all-employee-.use-case"
import { FindOneEmployeeByEmailUseCase } from "../../../../application/uses-cases/find-one-employee-by-email.use-case"
import { HttpErrorHandler } from "../../../../../../common/infrastructure/adapters/input/handlers/http-error.handler"
import { PaginationRequest } from "../../../../../../common/application/dtos/requests/pagination.request"

export class EmployeeController {

    constructor(
        private readonly createEmployeeUseCase: CreateEmployeeUseCase,
        private readonly updateEmployeeUseCase: UpdateEmployeeUseCase,
        private readonly deleteEmployeeUseCase: DeleteEmployeeUseCase,
        private readonly findOneEmployeeByIdUseCase: FindOneEmployeeByIdUseCase,
        private readonly findOneEmployeeByEmailUseCase: FindOneEmployeeByEmailUseCase,
        private readonly findAllEmployeesUseCase: FindAllEmployeesUseCase,
        private readonly httpErrorHandler: HttpErrorHandler,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createEmployeeRequest] = CreateEmployeeRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

       
        this.createEmployeeUseCase.execute(createEmployeeRequest!)
            .then((employee) => res.status(201).json(employee))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    update = (req: Request, res: Response) => {
        const [error, updateEmployeeRequest] = UpdateEmployeeRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        
        this.updateEmployeeUseCase.execute(updateEmployeeRequest!)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    delete = (req: Request, res: Response) => {

        
        this.deleteEmployeeUseCase.execute(req.params.id as string)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneById = (req: Request, res: Response) => {

        
        this.findOneEmployeeByIdUseCase.execute(req.params.id as string)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneByEmail = (req: Request, res: Response) => {

        
        this.findOneEmployeeByEmailUseCase.execute(req.params.email as string)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findAllEmployees = (req: Request, res: Response) => {

        const [error, paginationRequest] = PaginationRequest.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        
        this.findAllEmployeesUseCase.execute(paginationRequest!)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }
}





