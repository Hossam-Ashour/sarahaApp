import { Router } from "express";
import { deleteMessage, sendMessage } from "./services/message.services.js";
import { validation } from "../../middleware/validation.middleware.js";
import * as validators from "./message.validation.js"
const router=Router();
router.post("/",validation(validators.sendMessage),sendMessage)
router.delete("/delete/:id",deleteMessage)










export default router