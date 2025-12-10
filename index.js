import path from"path"
import * as dotenv from 'dotenv'
dotenv.config({path:path.join("./src/config/.env.prod")})
console.log(process.env.PORT);
import express from 'express'
import bootstrap from './src/app.controller.js';
import { sendEmail } from "./src/utils/email.js";
const app =express()
const port =process.env.PORT || 3000;
bootstrap(app,express)
await sendEmail({
    to:["hossamashour450@gmail.com"],
    cc:["hossamashour460@gmail.com"],
    html:"<p>hossam Ashour</p>"
})




app.listen(port,()=>{
    console.log(`Server is running on a port ${port}`)
})