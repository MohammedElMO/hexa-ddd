import { Controller, Post, Body } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { CreateUserDto } from '@repo/shared'; // <--- IMPORT SHARED DTO
import { CreateUserCommand } from '../../../application/commands/create-user/create-user.command';

@Controller('users')
export class UserController {
    constructor(private readonly commandBus: CommandBus) {}

    @Post()
    async create(@Body() dto: CreateUserDto) {
        // Transform DTO (HTTP) -> Command (Application)
        return this.commandBus.execute(
            new CreateUserCommand(dto.email, dto.name)
        );
    }
}