import { hash, compare, genSalt } from "bcryptjs"


export class BcryptConfig {

    async hash( password: string ): Promise<string>{
        const salt = await genSalt(10);
        return await hash(password, salt);
    }

    async compare( password: string, hashed: string ): Promise<boolean>{
        return await compare(password, hashed)
    }

}






