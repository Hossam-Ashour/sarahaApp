import { EventEmitter } from "node:events"
import { generateEmailTempelate, sendEmail } from "../email.js";
import { generateToken } from "../token/token.js";
export const eventEmail =new EventEmitter()
 eventEmail.on("sendEmail", async(data)=>{
        console.log("email event");
        const {email}=data
        // const emailToken=jwt.sign({email},process.env.EMAIL_SIGNATURE)
        const emailToken=generateToken({
                payload:{email},
                signature:process.env.EMAIL_SIGNATURE,

        })
        
        const emailLink=`${process.env.FI_URI}/confirmEmail/${emailToken}`
        const html=generateEmailTempelate(emailLink)
        await sendEmail({to:email,subject:"confirm-Email",html})
    

})