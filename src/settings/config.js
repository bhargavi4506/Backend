const fs = require("fs");
const path = require("path");
const morgan = require("morgan");
const cors = require("cors");
const responseFormatter = require("../middleware/responseFormatter.js");
const { StatusCodes } = require ("http-status-codes");
const authRouter = require ("../auth/auth.router.js");
const usersRouter = require ("../users/users.router.js");
const tasksRouter = require("../tasks/tasks.router.js");
const expressWinstonLogger = require("../middleware/expressWinston.middleware.js");
const swaggerUi = require("swagger-ui-express");
const swaggerSpecs = require("./swagger.config.js");


function configureApp(app){
  app.use(cors());

  let accessLogStream = fs.createWriteStream(
    path.join(__dirname, "..", "access.log"),
    {
      flags: "a",
    }
  );
  app.use(morgan("combined", { stream: accessLogStream }));
  app.use(responseFormatter);
  app.use(expressWinstonLogger);

  app.use("/", tasksRouter);
  app.use("/auth", authRouter);
  app.use("/users", usersRouter);
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

  app.use((req, res) =>{
    res.status(StatusCodes.NOT_FOUND).json(null);
  });

}

module.exports = configureApp;