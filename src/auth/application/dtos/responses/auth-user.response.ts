export interface AuthUser {
    user: { id: string, username: string, email: string, createdAt: Date },
    token: string;
}