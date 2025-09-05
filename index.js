import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import dbConnect from "./utils/dbConn.js";
import propRouter from "./routes/property.routes.js";
import userRouter from "./routes/users.routes.js";
import { loginLimiter } from "./utils/expressRateLimiter.js";

dotenv.config();

const port = process.env.PORT || 3000;

const server = async () => {
  await dbConnect();

  const app = express();
  app.use(cookieParser());
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  app.use("/properties", propRouter);
  app.use("/auth", userRouter);

  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};

server();
