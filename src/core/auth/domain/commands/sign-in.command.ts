import { UserEmail } from "../../../user/domain/value-objects/user-email";
import { UserPassword } from "../../../user/domain/value-objects/user-password";

export class SignInCommand {

    constructor(
        public email: UserEmail,
        public password: UserPassword,
    ) { }
}