import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.1.0",
        info: {
            title: "Books & Authors API",
            version: "0.1.0",
            description:
                "This is a simple CRUD API application for learning frontend architecture",
            license: {
                name: "MIT",
                url: "https://spdx.org/licenses/MIT.html",
            },
        },
        servers: [
            {
                url: "http://localhost:3000",
            },
        ],
    },
    apis: ["./index.js"],
};

export const openApiSpec = swaggerJsdoc(swaggerOptions);
