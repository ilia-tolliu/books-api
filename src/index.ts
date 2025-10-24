import express from "express";
import {seedBooks} from "#storage";
import {getBooks, postBook} from "#books";

seedBooks();

const app = express();
const port = process.env.PORT;

app.get("/", (_req, res) => {
  res.send("Hello, world!");
  console.log("Response sent");
});

app.get("/api/books", getBooks)
app.post("/api/books", postBook)

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
