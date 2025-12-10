import UserModel from "../DB/model/user.model.js";
import*as bcrypt from"bcrypt"
import CryptoJS from "crypto-js";
import jwt from "jsonwebtoken"
import { roleTypes } from "../middleware/auth.middleware.js";
import { generateEmailTempelate, sendEmail } from "../utils/email.js";
import { eventEmail } from "../utils/events/sendEmail.event.js";
import { asyncHandler } from "../utils/error/error.handlig.js";
import { successResponse } from "../utils/response/success.response.js";
import { verifyToken } from "../utils/token/token.js";
import {generatehash} from "../utils/hash/hash.js"
import { decodedEncryption, generateEncryption } from "../utils/hash/encryption.js";

import { now } from "mongoose";


export const signUp= asyncHandler(async(req,res,next)=>{
    
        const{userName,email,password,confirmationPassword,phone}=req.body
        
        if(password!=confirmationPassword){
          return next(new Error("password and confirmationPassword are not the same" ,{cause:400}))
        }
        const checkUser= await UserModel.findOne({email})
        if(checkUser){
            return next(new Error("Email Exists",{cause:409}))
        }
        const encryptPhone=generateEncryption({
            plainText:phone,
            signature:process.env.ENCRYPTION_SIGNATURE
        })
        const hashPassword=generatehash({
            plainText: password,
            salt:parseInt(process.env.SALT_ROUNDS)
        })

        const {_id} =await UserModel.create({userName,email, password:hashPassword ,phone:encryptPhone})
        
        eventEmail.emit("sendEmail",{email})
        return successResponse({res, message:"Done" ,status:201, data:{user:_id}})
        
    
}
)

export const confirmEmail= asyncHandler(async(req,res,next)=>{

    const{authorization}=req.headers;
    const {email}=verifyToken({
        token:authorization,
        signature:process.env.EMAIL_SIGNATURE
    })
     
    const user=await UserModel.findOneAndUpdate({email},{confirmEmail:true})
    return successResponse({res, message:"Done", status:200 ,data: {user}} )
   
    

})

