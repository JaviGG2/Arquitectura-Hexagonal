export class SignInRequest {

    constructor(
        public email: string,
        public password: string,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, SignInRequest | undefined] {
        const { email, password } = data;

        if(!email) return ["Email es requerido", undefined];
        if(!password) return ["Password es requerido", undefined];

        return [undefined, new SignInRequest( email, password)]
    }

}