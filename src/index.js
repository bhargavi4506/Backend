const express = require("express");
const authRouter = require ("./auth/auth.router.js");
const usersRouter = require ("./users/users.router.js");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const configureApp = require("./settings/config.js");


process.env.NODE_ENV = process.env.NODE_ENV || "development";
const envFile = `.env.${process.env.NODE_ENV}`;

dotenv.config({ path: envFile });


const app = express();
const port = parseInt(process.env.PORT);
app.use(express.json());
configureApp(app);

async function bootstrap(){
  try{
    await mongoose.connect(
      process.env.DATABASE_URL,
      {dbName: process.env.DATABASE_VALUE}
    );
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log(`App listening on port ${port}`);
    });
  }catch(error){
    console.error(error);
    process.exit(1);
  }
}

bootstrap();

