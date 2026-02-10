import { Router } from "express";
import { user ,sendMessage ,logout} from "./user.controller.js";



const userRouter=Router();

userRouter.get("/user/:id", user);
userRouter.post("/user/:id", sendMessage);
userRouter.get("/logout", logout);
export default userRouter;
