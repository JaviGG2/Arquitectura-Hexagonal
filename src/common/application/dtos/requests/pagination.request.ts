export class PaginationRequest {
    constructor(
        public page: number,
        public limit: number,
    ){}

    static validate(data: {[key: string]: any}): [string | undefined, PaginationRequest | undefined]{
        const { page = 1, limit = 10 } = data

        
        

        return [undefined, new PaginationRequest(page, limit)];
    }
}