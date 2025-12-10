import { Router } from "express";
import { frezzeAccount, shareProfile, updatePassword, updateProfile, userProfile} from "../../services/user.services.js";
import { authentication, authorization } from "../../middleware/auth.middleware.js";
import { endPoint } from "./user.endPoint.js";
import { validation } from "../../middleware/validation.middleware.js";
import * as validators from "./user.validation.js"
const router=Router()

router.get("/profile",authentication(),authorization(endPoint.profile),userProfile)
router.patch("/profile",validation(validators.updateProfile),authentication(),authorization(endPoint.profile),updateProfile)
router.patch("/profile/password",validation(validators.updatePassword),authentication(),authorization(endPoint.profile),updatePassword)
router.delete("/profile",authentication(),authorization(endPoint.profile),frezzeAccount)
router.get("/:userId/profile",validation(validators.shareProfile),shareProfile)




export default router