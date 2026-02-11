import swaggerJsdoc from "swagger-jsdoc";
import type { Options } from "swagger-jsdoc";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

const options: Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Pulse Backend API Documentation",
      version: "1.0.0",
      description: "API documentation for Pulse Backend",
    },
    servers: [
      {
        url: BASE_URL,
      },
    ],
  },
  apis: ["./src/routes/*.ts"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
