import {Email} from "../../../domain/value-objects/email.vo";

export class CreateUserCommand {
    constructor(
        public readonly email: string,
        public readonly name: string
    ) {}
}