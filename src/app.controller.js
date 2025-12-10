import { connectDB } from "./DB/connection.js"
import authController from "./modules/auth/auth.controller.js"
import userController from "./modules/user/user.controller.js"
import { globalErrorHandling } from "./utils/error/error.handlig.js"
import messageController from "./modules/message/message.controller.js"
import cors from "cors"

const bootstrap=(app,express)=>{
    app.use(cors())
    app.use(express.json())
    app.get("/",(req,res)=>{
        return res.status(200).json({message:"welcome to in saraha App by node js"})
    })

    app.use("/auth",authController)
    app.use("/user",userController)
    app.use("/message",messageController) 
    app.use(globalErrorHandling)

        
    //DB
    connectDB()
 

    
}
export default bootstrap