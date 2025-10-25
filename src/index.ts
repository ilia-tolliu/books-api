import express from "express";
import swaggerUI from "swagger-ui-express";
import {seedBooks} from "#storage";
import {getBooks, postBook} from "#books";
import {openApiSpec} from "#openapiSpec";

seedBooks();

const app = express();
const port = process.env.PORT;

app.get("/", (_req, res) => {
    res.send("Hello, world!");
    console.log("Response sent");
});

app.get("/api/books", getBooks)
app.post("/api/books", postBook)

app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(openApiSpec));

app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});
