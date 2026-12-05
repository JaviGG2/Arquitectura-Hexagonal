import { PasswordHasherPort } from "../../../../domain/ports/output/password-hasher.port";
import { genSalt, hash, compare } from 'bcryptjs';

export class BcryptPasswordHasherAdapter implements PasswordHasherPort {
    async hash(password: string): Promise<string> {
        const salt = await genSalt(10);
        return await hash(password, salt);
    }
    async compare(password: string, hashed: string): Promise<boolean> {
        return await compare(password, hashed)
    }
}