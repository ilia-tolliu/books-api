import {randomUUID} from "node:crypto";
import {AddBook, Book} from "#book";

const books: Book[] = []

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