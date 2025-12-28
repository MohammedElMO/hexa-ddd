import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<UserSchemaClass>;

@Schema({ collection: 'users', timestamps: true }) // 'timestamps' adds createdAt/updatedAt
export class UserSchemaClass {
    // We override the default _id (ObjectId) with your Domain UUID (String)
    @Prop({ type: String, required: true })
    _id!: string;

    @Prop({ required: true, unique: true, index: true })
    email!: string;

    @Prop({ required: true })
    name!: string;

    // Optional: If you mapped a password value object
    @Prop({ required: false })
    password?: string;
}

export const UserSchema = SchemaFactory.createForClass(UserSchemaClass);