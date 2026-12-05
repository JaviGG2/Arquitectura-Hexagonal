

export abstract class JwtGeneratePort {
    abstract sign( payload: object, expiresIn?: string | number | undefined ): Promise<string | null>;
    abstract verify<T extends object>( token: string ): Promise<T | null>;
    abstract refresh( token: string, expiresIn?: string | number | undefined ): Promise<string | null>;
}
