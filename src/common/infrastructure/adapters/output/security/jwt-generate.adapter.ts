import { JwtGeneratePort } from "../../../../domain/ports/output/jwt-generate.port";
import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";

const JWT_SECRET = "jwt-secret";


export class JwtGenerateAdapter implements JwtGeneratePort {
    sign(payload: object, expiresIn?: string | number | undefined): Promise<string | null> {
        return new Promise((resolve) => {
            const options: SignOptions = expiresIn !== undefined ? { expiresIn: expiresIn as NonNullable<SignOptions["expiresIn"]> } : {}
            jwt.sign(payload, JWT_SECRET, options, (err, token) => {
                if (err) return resolve(null);

                return resolve(token as string);
            });
        })
    }
    verify<T extends object = JwtPayload>(token: string): Promise<T | null> {
        return new Promise((resolve) => {
            jwt.verify(token, JWT_SECRET, (err, decoded) => {
                if (err) return resolve(null);

                return resolve(decoded as T);
            });
        })
    }
    async refresh(token: string, expiresIn?: string | number | undefined): Promise<string | null> {
        const decoded = await this.verify(token);
        if (decoded == null) return null;

        const { iss, sub, aud, exp, nbf, iat, jti, ...cleanPayload } = decoded;

        return this.sign(cleanPayload, expiresIn);
    }
}
