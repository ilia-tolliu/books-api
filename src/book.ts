import {InferOutput, nonEmpty, object, parse, pipe, string} from "valibot";

export interface Book {
    id: string;
    title: string;
    author: string;
}

const AddBookSchema = object({
    title: pipe(
        string(),
        nonEmpty()
    ),
    author: pipe(
        string(),
        nonEmpty()
    )
});

export type AddBook = InferOutput<typeof AddBookSchema>;

export function parseAddBook(data: unknown) {
    return parse(AddBookSchema, data);
}
