import messageModel from "../../../DB/model/message.model.js"
import UserModel from "../../../DB/model/user.model.js"
import { asyncHandler } from "../../../utils/error/error.handlig.js"
import { successResponse } from "../../../utils/response/success.response.js"


export const sendMessage = asyncHandler(
    async(req,res,next)=>{
        const {message,accountId}=req.body
        const user=await UserModel.findOne({_id:accountId,deleted:false})
        if(!user){
            return next(new Error("In-valid recipient",{cause:404}))
        }

        const newMessage= await messageModel.create({message , accountId})
        return successResponse({res,message:"OK",status:201,data:{newMessage}})
        

    }
)

export const deleteMessage= asyncHandler(
    async(req,res,next)=>{
       

        const deleteMessage= await messageModel.findByIdAndDelete({_id:req.params.id},{new:true,runValidators:true})
        return successResponse({res,message:"Done",status:200})
        

    }
)
