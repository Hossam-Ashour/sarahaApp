import Joi from "joi";
import { genderTypes } from "../DB/model/user.model.js";


export const generalFields={
    userName:Joi.string().min(3).max(20),
    email:Joi.string().email({minDomainSegments:2 , maxDomainSegments:3 , tlds:{allow:["com","edu"]}}).messages({
            "string.email":"please enter a valid email format like @gmail.com",
            "string.empty":"Email cannot be empyt",
            "any.required":"Email is required"
        }),
    password:Joi.string().pattern(new RegExp(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)),  
    confirmationPassword:Joi.string(), 
    phone:Joi.string().pattern(new RegExp(/^(002|\+2)?01[0125][0-9]{8}$/)),
     "accept-language":Joi.string().valid("en","ar").default("en"),
     gender:Joi.string().valid(genderTypes.female,genderTypes.male),
     userId:Joi.string().hex().length(24)
     
}







export const validation=(schema)=>{
    return(req,res,next)=>{
        console.log(req.headers['accept-language']);
        const inputData={...req.body,...req.query,...req.params}
        console.log(inputData);
        if(req.headers['accept-language']){
            inputData['accept-language']= req.headers['accept-language']
        }
        const validationError=schema.validate(inputData,{abortEarly:false})
        if(validationError.error){
            return res.status(400).json({message:"validationError",validationError})
        }
        return next()

    }
}
















export const validation_old=(schema)=>{
   return (req,res,next)=>{
    console.log(schema);
    console.log(Object.keys(schema));
    const validationResult=[]
    for (const key of Object.keys(schema)) {
        console.log(key);
        const validationError= schema[key].validate(req[key],{abortEarly:false})
        if(validationError.error){
            validationResult.push(validationError.error.details)
        }
    }
    if(validationResult.length > 0){
        return res.status(400).json({message:"validation-Result",validationResult})
    }
    return next();
    
    









   
}

}