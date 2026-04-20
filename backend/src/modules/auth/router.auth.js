import { loginController } from "./controllers/login.controler.js";
import { registerController } from "./controllers/register.controler.js";
import { Router } from "express";
const router = Router();
router.post("/login", loginController);
router.post("/register", registerController);


export default router;