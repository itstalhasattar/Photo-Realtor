import express from "express";
import dotenv from "dotenv";
import dbConnect from "./utils/dbConn.js";
import propRouter from "./routes/property.route.js";

dotenv.config();

const port = process.env.PORT || 3000;

const server = async () => {
  await dbConnect();

  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  app.use("/properties", propRouter)
  

  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};

server();
