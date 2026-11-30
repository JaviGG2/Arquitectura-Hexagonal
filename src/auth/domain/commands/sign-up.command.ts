import { UserEmail } from "../../../user/domain/value-objects/user-email";
import { UserPassword } from "../../../user/domain/value-objects/user-password";
import { UserName } from "../../../user/domain/value-objects/username";


export class SignUpCommand {

    constructor(
        public username: UserName,
        public email: UserEmail,
        public password: UserPassword,
    ){}
}