import { Router } from "express";
import { confirmEmail, signUp } from "../../services/regitration.services.js";
import { Login } from "../../services/login.services.js";
import * as validators from "./auth.validation.js"
import { validation } from "../../middleware/validation.middleware.js";
const router = Router()






router.post("/signup",validation(validators.signup),signUp)
router.patch("/confirm-email",confirmEmail)
router.post("/login",validation(validators.login),Login)




export default router 