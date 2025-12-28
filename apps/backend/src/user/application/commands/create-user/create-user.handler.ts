import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateUserCommand } from './create-user.command';
import { UserRepository, USER_REPOSITORY } from '../../../domain/ports/user.repository';
import { User } from '../../../domain/entities/user.entity';
import {Email} from "../../../domain/value-objects/email.vo";

@CommandHandler(CreateUserCommand)
export class CreateUserHandler implements ICommandHandler<CreateUserCommand> {
    constructor(
        @Inject(USER_REPOSITORY) private readonly userRepo: UserRepository
    ) {}

    async execute(command: CreateUserCommand): Promise<void> {
        const emailVO = Email.create(command.email);

        // 2. Create Entity
        const user = new User(randomUUID(), emailVO, command.name);

        // 3. Save
        await this.userRepo.save(user);
    }
}