import {Router} from "express";
const authRoute = Router();
import * as authController from "../controller/auth.controller.js";

authRoute.get("/signupPage", authController.signupPage);
authRoute.post("/signUp", authController.signUp);
authRoute.get("/loginPage", authController.loginPage);
authRoute.post("/logIn", (authController.logIn));
authRoute.get("/logOut", authController.logout);

export default authRoute;