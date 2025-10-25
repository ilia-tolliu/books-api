import express from "express";
import swaggerUI from "swagger-ui-express";
import {seedBooks} from "#storage";
import {getBooks, postBook} from "#books";
import {openApiSpec} from "#openapiSpec";
import {authenticateUser, registerUser} from "#users";

seedBooks();

const app = express();
const port = process.env.PORT;

app.use(express.json());

app.get("/", (_req, res) => {
    res.send("Hello, world!");
    console.log("Response sent");
});

app.get("/simple-api/books", getBooks)
app.post("/simple-api/books", postBook)

app.post("/secure-api/users/register", registerUser)
app.post("/secure-api/users/login", authenticateUser)

app.use("/", swaggerUI.serve, swaggerUI.setup(openApiSpec));

app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});
