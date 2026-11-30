import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";

const JWT_SECRET = "jwt-secret";

export class JwtConfig {

    static sign(payload: object, expiresIn: SignOptions["expiresIn"] = "1h"): Promise<string | null> {
        return new Promise((resolve) => {
            jwt.sign(payload, JWT_SECRET, { expiresIn }, (err, token) => {
                if (err) return resolve(null);

                return resolve(token as string);
            });
        })
    }

    static verify<T extends object = JwtPayload>(token: string): Promise<T | null> {
        return new Promise((resolve) => {
            jwt.verify(token, JWT_SECRET, (err, decoded) => {
                if (err) return resolve(null);

                return resolve(decoded as T);
            });
        })
    }

    static async refresh( token: string, expiresIn: SignOptions["expiresIn"] = "2h" ): Promise<string | null> {
        const decoded = await JwtConfig.verify(token);
        if(decoded == null) return null;

        const { iss, sub, aud, exp, nbf, iat, jti, ...cleanPayload } = decoded;

        return JwtConfig.sign(cleanPayload, expiresIn);
    }
}
