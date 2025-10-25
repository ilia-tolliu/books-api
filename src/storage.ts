import {randomUUID} from "node:crypto";
import {AddBook, Book} from "#book";
import {NewUser, toUser, UserWithPassword} from "#userWithPassword";
import {genSalt, hashSync} from "bcryptjs";

const books: Book[] = []

const users: UserWithPassword[] = []

export function allBooks(): Book[] {
    return [...books];
}

export function addBook(data: AddBook): Book {
    const id = randomUUID()
    const book = {
        id,
        ...data
    }
    books.push(book)

    return book
}

export function seedBooks() {
    const seedBooks: Book[] = [
        {
            id: randomUUID(),
            title: "Wind in the willows",
            author: "Kenneth Graeme",
        },
        {
            id: randomUUID(),
            title: "I, Robot",
            author: "Isaac Asimov",
        },
        {
            id: randomUUID(),
            title: "The Hobbit",
            author: "Jrr Tolkien",
        }
    ];

    for (const book of seedBooks) {
        books.push(book);
    }
}

export async function addUser(newUser: NewUser) {
    // TODO: check if email is already registered
    const id = randomUUID()
    const salt = await genSalt(10);
    const passwordHash = hashSync(newUser.password, salt);

    const userWithPassword = {
        id,
        email: newUser.email,
        passwordHash,
    }

    users.push(userWithPassword)

    return toUser(userWithPassword)
}
