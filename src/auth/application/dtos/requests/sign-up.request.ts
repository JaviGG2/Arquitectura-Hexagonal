export class SignUpRequest {

    constructor(
        public username: string,
        public email: string,
        public password: string,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, SignUpRequest | undefined] {
        const { username, email, password } = data;

        if(!username) return ["Username es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!password) return ["Password es requerido", undefined];

        return [undefined, new SignUpRequest(username, email, password)]
    }

}