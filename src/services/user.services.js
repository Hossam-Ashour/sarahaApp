
import { successResponse } from "../utils/response/success.response.js";
import { asyncHandler } from "../utils/error/error.handlig.js";
import { decodedEncryption, generateEncryption } from "../utils/hash/encryption.js";
import UserModel from "../DB/model/user.model.js";
import { compareHash, generatehash } from "../utils/hash/hash.js";
import messageModel from "../DB/model/message.model.js";

export const shareProfile= asyncHandler(async(req,res,next)=>{
     
    const user=await UserModel.findById(req.params.userId).select("userName DOB gender ")    
       
    return user? successResponse({
        res, message:"Done"
         , status:200,
          data:{user},
          
        }) :next (new Error ("In-valid account userId"),{cause:404})
}
)
    




export const userProfile= asyncHandler(async(req,res,next)=>{
        req.user.phone=decodedEncryption({
                cipherText:req.user.phone
        })

        const messages= await messageModel.find({accountId: req.user._id})
       
    return successResponse({res, message:"Done" , status:200, data:{user:req.user,messages}})
    
})


export const updateProfile= asyncHandler(async(req,res,next)=>{
        if(req.body.phone){
                req.body.phone=generateEncryption({plainText: req.user.phone})
        }
        const user = await UserModel.findByIdAndUpdate(req.user._id,req.body,{new:true,runValidators:true})
       
       
    return successResponse({res, message:"Done" , status:200, data:{user}})
    
})


export const updatePassword = asyncHandler(async(req,res,next)=>{
        const{oldPassword,password}=req.body
        if(compareHash({plainText:oldPassword,hashValue:req.user.password})){
                return next(new Error("In-valid user password",{cause:400}))
        }
        const hashPassword=generatehash({plainText:password})
        const user =await UserModel.findByIdAndUpdate(req.user._id,{password:hashPassword,changePasswordTime:Date.now()},{new:true})
       
       
    return successResponse({res, message:"Done" , status:200, data:{user}})
    
})


export const frezzeAccount = asyncHandler(async(req,res,next)=>{
      
        const user =await UserModel.findByIdAndUpdate(req.user._id,{deleted:true,changePasswordTime:Date.now()},{new:true})
       
       
    return successResponse({res, message:"Done" , status:200, data:{user}})
    
})