export interface AuthUser {
    user: { id: string, username: string, email: string, password: string, createdAt: Date },
    token: string;
}