import jwt from "jsonwebtoken";
import UserModel from "../DB/model/user.model.js";
import { asyncHandler } from "../utils/error/error.handlig.js";
import { verifyToken } from "../utils/token/token.js";

export const roleTypes={
    User:"user",
    Admin:"admin",
    HR:"HR"
}

export const authentication=()=> {
  return asyncHandler(
    async(req,res,next)=>{

     const{authorization}=req.headers
    const [Bearer,token]=authorization?.split(" ") || []
    if (!Bearer || !token) {
        return next(new Error("authorization is required" , {cause:400}))
    }
    let TOKEN_SIGNATURE=undefined
    switch (Bearer) 
    {
        case "Bearer":
            TOKEN_SIGNATURE=process.env.TOKEN_SIGNATURE
            break;
        case "Admin":
            TOKEN_SIGNATURE=process.env.TOKEN_SIGNATURE_ADMIN
            break;    
    
        default:
            break;
    }
    const decoded=verifyToken({
        token,
        signature:process.env.TOKEN_SIGNATURE
    })

    if(!decoded?.id){
        return next(new Error("invalid token payload " , {cause:400}))
    }

    const user=await UserModel.findById(decoded.id)
    if(!user){
        return next(new Error("user not regiseration account ", {cause:404}))
    }
    console.log({user:parseInt((user.changePasswordTime?.getTime()||0)/1000),iat: decoded.iat });
    if(parseInt((user.changePasswordTime?.getTime()||0)/1000)>= decoded.iat){
        return next(new Error("Expire Token "),{cause:400})
    }
    
   req.user = user
    return next()
   
})
    
}

export const authorization=(accessRoles=[])=> {
  return asyncHandler(
    async(req,res,next)=>{

    if(!accessRoles.includes(req.user.role)){
        return next(new Error(" Not Auth account " , {cause:403}))

    
    }   
    return next()

  
    
    
}
  )}



  