import express from "express";
import {seedBooks} from "#storage";
import {getBooks} from "#books";

seedBooks();

const app = express();
const port = process.env.PORT;

app.get("/", (req, res) => {
  res.send("Hello, world!");
  console.log("Response sent");
});

app.get("/api/books", getBooks)

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
