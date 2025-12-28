// apps/backend/src/user-access/domain/value-objects/email.vo.ts

export class Email {
    private readonly props: { value: string };

    private constructor(value: string) {
        this.props = { value };
    }

    public static create(email: string): Email {
        if (!email.match(/.+@.{2,3}/)) {
            throw new Error('Invalid email format');
            // In real life, use a DomainException
        }
        return new Email(email.toLowerCase());
    }

    get value(): string {
        return this.props.value;
    }

    public equals(vo?: Email): boolean {
        if (vo === null || vo === undefined) return false;
        return vo.value === this.value;
    }
}