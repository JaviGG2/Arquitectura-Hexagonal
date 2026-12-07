import { PaginationLimit } from "../value-objects/pagination-limit";
import { PaginationPage } from "../value-objects/pagination-page";

export class PaginationCommand {
    constructor(
        public page: PaginationPage,
        public limit: PaginationLimit,
    ){}
}