import {AggregateRoot} from "@nestjs/cqrs";
import {Email} from "../value-objects/email.vo";

export class User extends AggregateRoot {
    constructor(
        public readonly id: string,
        public readonly email: Email,
        public readonly name: string,
    ) {

        super();
    }
}