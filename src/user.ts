import {InferOutput, nonEmpty, object, parse, pipe, string} from "valibot";

export interface UserWithPassword {
    id: string;
    email: string;
    passwordHash: string;
}

export interface User {
    id: string;
    email: string;
}

export function toUser(userWithPassword: UserWithPassword): User {
    return {
        id: userWithPassword.id,
        email: userWithPassword.email,
    };
}

const NewUserSchema = object({
    email: pipe(
        string(),
        nonEmpty()
    ),
    password: pipe(
        string(),
        nonEmpty()
    )
});

export type NewUser = InferOutput<typeof NewUserSchema>;

export function parseNewUser(data: unknown) {
    return parse(NewUserSchema, data);
}

const LoginSchema = object({
    email: string(),
    password: string()
})

export type Login = InferOutput<typeof LoginSchema>;

export function parseLogin(data: Login) {
    return parse(LoginSchema, data);
}

export class InvalidLoginError extends Error {
}