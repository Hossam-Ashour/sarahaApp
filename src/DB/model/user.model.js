import mongoose, { model, Schema } from "mongoose";
import { roleTypes } from "../../middleware/auth.middleware.js";

export const genderTypes={
    male:"male",
    female:"female"
}
const userSchema =new Schema({
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        uniqe:true
    },
    password:{
        type:String,
        required:true


    },

    phone:String,
    gender:{
        type:String,
        enum:Object.values(genderTypes),
        deflate:genderTypes.male
    },

    DOB:Date,

    image:String,

    confirmEmail:{
        type:Boolean,
        default:false

    },
    role:{
        type:String,
        enum:Object.values(roleTypes),
        default:"user"
    },
    changePasswordTime: Date,
    deleted:{type:Boolean , default:false}
    
},
{timestamps:true}
)

const UserModel =mongoose.models.User || model("User",userSchema)

export default UserModel