import { Router } from "express";
import {
  handlePostSignIn,
  handlePostSignUp,
  handleLogout,
} from "../controllers/userFunctions.js";

const userRoute = Router();

userRoute.get("/signin", (req, res) => {
  res.render("signin");
});

userRoute.get("/signup", (req, res) => {
  res.render("signup");
});

userRoute.post("/signin", handlePostSignIn);
userRoute.post("/signup", handlePostSignUp);
userRoute.get("/logout", handleLogout);

export default userRoute;
