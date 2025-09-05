import express from "express";
import {registerUser,loginUser,registerAgent, refreshToken} from "../controllers/user.controllers.js";

const userRouter = express.Router();

userRouter.post("/register/user", registerUser);
userRouter.post ("/register/agent",registerAgent)

userRouter.post("/login",loginUser)
userRouter.get("/refresh",refreshToken)

export default userRouter;
