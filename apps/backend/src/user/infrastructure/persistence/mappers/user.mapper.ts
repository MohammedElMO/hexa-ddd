import { User } from '../../../domain/entities/user.entity';
import { Email } from '../../../domain/value-objects/email.vo'; // Assuming you have this
import { UserSchemaClass } from '../mongo/user.schema'; // Your Mongoose Schema Class


export class UserMapper {

    // Domain -> Database
    static toPersistence(entity: User): any {
        return {
            _id: entity.id,            // Map Domain ID to Mongo _id
            email: entity.email.value, // <--- UNWRAP Value Object
            name: entity.name,
            // password: entity.password ? entity.password.value : null
        };
    }

    // Database -> Domain
    static toDomain(raw: any): User {
        // 1. Recreate Value Objects
        // We use 'create' to ensure data integrity, even from DB
        const emailOrError = Email.create(raw.email);

        // Note: In a real app, if DB data is invalid, this might throw.
        // Ideally, you might have a different method for "trusted" DB data.

        // 2. Return the Entity
        return new User(
            raw._id.toString(), // Map Mongo ObjectId to string
            emailOrError,       // Pass the Value Object
            raw.name
        );
    }
}