import {Request, Response} from "express";
import {allBooks} from "#storage";

export function getBooks(req: Request, res: Response) {
    const books = allBooks();
    res.send({
        books,
    });
}