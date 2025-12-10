import mongoose, { Schema,Types,model } from "mongoose";
const messageSchema =new Schema({
    message:{
        type:String,
        require:true,
        trim:true,
        minlength:2,
        maxlength:50000
    },
    accountId:{
        type:Types.ObjectId,
        ref:"User"
    },
},
  {timestamps:true})
  const messageModel=mongoose.models.message || model("message",messageSchema)
  export default messageModel


