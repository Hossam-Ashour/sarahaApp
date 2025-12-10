import Joi from "joi";
import { generalFields } from "../../middleware/validation.middleware.js";

export const sendMessage=Joi.object().keys({
    message:Joi.string().pattern(new RegExp(/^[a-zA-Z\u0621-\u064Aء-ئ][^#&<>\"~;$^%{}?]{2,50000}$/)).min(2).max(50000).required(),
    accountId:generalFields.userId

}).required()

