import UserModel from "../DB/model/user.model.js"
import * as bcrypt from "bcrypt"
import { asyncHandler } from "../utils/error/error.handlig.js"
import { successResponse } from "../utils/response/success.response.js";
import { roleTypes } from "../middleware/auth.middleware.js";
import { generateToken } from "../utils/token/token.js";
import { compareHash } from "../utils/hash/hash.js";



export const Login= asyncHandler(async(req,res,next)=>{
    
        const{email,password}=req.body
        const user=await UserModel.findOne({email})
        if(!user){
            return next(new Error("user not found" ,{cause:404}))
        }
        if(!user.confirmEmail){
            return next( new Error("please confirm your email first",{cause:400}  ))
        } 
        if(!compareHash({plainText: password , hashValue:user.password})){
              return next( new Error("in-valid account credential",{cause:400}))
        }
        user.deleted=false
        await user.save()
       
        const token=generateToken({
            payload:{id:user._id , isLogged:true},
            signature:user.role == roleTypes.User?
          process.env.TOKEN_SIGNATURE: process.env.TOKEN_SIGNATURE_ADMIN,
          options:{expiresIn:"1h"}
        })
        
        return successResponse({res,message:"OK" ,status:200 ,data:{token}})

        
    
})