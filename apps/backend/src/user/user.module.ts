import {Module} from '@nestjs/common';
import {MongooseModule} from '@nestjs/mongoose';
import {CqrsModule} from '@nestjs/cqrs';
import {UserController} from './infrastructure/http/controllers/user.controller';
import {CreateUserHandler} from './application/commands/create-user/create-user.handler';
import {MongoUserRepository} from './infrastructure/persistence/mongo/mongo-user.repository';
import {UserSchema, UserSchemaClass} from './infrastructure/persistence/mongo/user.schema';
import {USER_REPOSITORY} from './domain/ports/user.repository';

@Module({
    imports: [
        CqrsModule,
        MongooseModule.forFeature([
            {name: UserSchemaClass.name, schema: UserSchema}
        ]),
    ],
    controllers: [
        UserController
    ],
    providers: [
        CreateUserHandler,
        {
            provide: USER_REPOSITORY,
            useClass: MongoUserRepository,
        },
    ],
    exports: [],
})
export class UserModule {
}