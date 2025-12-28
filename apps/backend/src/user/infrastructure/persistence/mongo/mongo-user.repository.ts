import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserRepository } from '../../../domain/ports/user.repository';
import { User } from '../../../domain/entities/user.entity';
import { UserMapper } from '../mappers/user.mapper';
import {UserSchemaClass} from "./user.schema"; // <--- Import Mapper

@Injectable()
export class MongoUserRepository implements UserRepository {
    constructor(@InjectModel(UserSchemaClass.name) private userModel: Model<any>) {}

    async save(user: User): Promise<void> {
        // 1. Map Domain -> Persistence
        const rawData = UserMapper.toPersistence(user);

        // 2. Use Mongoose with plain data
        await this.userModel.findByIdAndUpdate(
            rawData._id,
            rawData,
            { upsert: true, new: true }
        );
    }

    async findByEmail(email: string): Promise<User | null> {
        // 1. Get raw data from Mongo
        const rawUser = await this.userModel.findOne({ email });
        if (!rawUser) return null;

        // 2. Map Persistence -> Domain
        return UserMapper.toDomain(rawUser);
    }
}