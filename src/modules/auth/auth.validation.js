import Joi from "joi";
import { generalFields } from "../../middleware/validation.middleware.js";

export const signup =Joi.object().keys({
    userName:generalFields.userName.required(),
    email:generalFields.email.required(),
    password:generalFields.password.required(),
    confirmationPassword:generalFields.confirmationPassword.valid(Joi.ref("password")).required(),
    phone:generalFields.phone.required(),
    "accept-language":generalFields["accept-language"].required(),
  


})

export const signup_old= {
    body:Joi.object().keys({
    userName:Joi.string().min(3).max(20).required(),
    email:Joi.string().email({minDomainSegments:2 , maxDomainSegments:3 , tlds:{allow:["com","edu"]}}).required().messages({
        "string.email":"please enter a valid email format like @gmail.com",
        "string.empty":"Email cannot be empyt",
        "any.required":"Email is required"
    }),
    password:Joi.string().pattern(new RegExp(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)).required(),
    confirmationPassword:Joi.string().valid(Joi.ref("password")).required(),
    phone:Joi.string().pattern(new RegExp(/^(002|\+2)?01[0125][0-9]{8}$/)).required(),
   

}).options({allowUnknown: false}).required(),
query:Joi.object().keys({
    lang:Joi.string().valid("en","ar").default("en").required()

}).required(),
params:Joi.object().keys({
    flag:Joi.boolean().required()
}).required()
}

export const login= Joi.object().keys({
    
    email:generalFields.email.required(),
    password:generalFields.password.required(),
   

}).options({allowUnknown: false}).required()

