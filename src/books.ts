import {Request, Response} from "express";
import {addBook, allBooks} from "#storage";
import {parseAddBook} from "#book";

export function getBooks(req: Request, res: Response) {
    const books = allBooks();
    res.send({
        books,
    });
}

export function postBook(req: Request, res: Response) {
    const newBook = parseAddBook(req.body);
    const book = addBook(newBook);
    res.send(book);
}