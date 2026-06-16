const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const options = {
  definition: {
    openapi: "3.1.0",
    info: {
      title: "Task Manager API",
      version: "0.1.0",
      descriptions: "API application made with Express and documented with Swagger",
      license:{
        name: "MIT",
        url : "https://spdx.org/license/MIT.html",
      },
      contact: {
        name: "Bhargavi",
        url: "https://cloudaffle.com",
        email: "odnalabhargavi@gmail.com",
      },
    },
    servers: [
        {
          url: "http://localhost:3002",
        },
      ],
  },
  apis:[path.join(__dirname, "..", "**/*.js")],
};

const specs = swaggerJsdoc(options);
module.exports = specs;