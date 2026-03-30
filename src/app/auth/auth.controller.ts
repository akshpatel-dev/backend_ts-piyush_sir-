import type { Request,Response } from "express";
import{createHmac, randomBytes}from 'node:crypto'
import{signinPayloadModel, signupPayloadModel }from "./models.js"
import db from "../../db/index.js"
import { userTable } from "../../db/schema.js";
import { eq } from "drizzle-orm";
import { createUserToken, UserTokenPayload } from "./utils/token.js";




class AuthenticationController{

    public async handlerSignup(req:Request, res:Response){
       const validationResult = await signupPayloadModel.safeParseAsync(req.body)

       if(validationResult.error) return res.status(400).json({message:"body validation failed",error:validationResult.error.issues})

        const{firstName, lastName, email, password }=validationResult.data

        //checking that user exist in db or not (dbquery)
       const userEmailResult= await db.select().from(userTable).where(eq(userTable.email, email))
    //if user exist 
        if(userEmailResult.length >0 )return res.status(400).json({message:`user with email ${email} already exists`,error:'dupliate entry'})

            //creating salt (create hash)
            const salt = randomBytes(32).toString('hex')
            const hash =createHmac('sha256', salt).update(password).digest('hex')

            //insert query  for insert the user in side db 
           const result = await db.insert(userTable).values({
                firstName,
                lastName,
                email,
                password : hash,
                salt
            }).returning({ id : userTable.id})

            return res.status(201).json({ message: 'user has been created successfully', data : { id: result[0]?.id}})
    }
    
    public async handlersignin(req:Request,res:Response) {
       const validationresult= await signinPayloadModel.safeParseAsync(req.body)
 
       if(validationresult.error) return res.status(400).json({message:"body validation failed",error:validationresult.error.issues})

        const{email, password }=validationresult.data
        
       const [userselect] = await db.select().from(userTable).where(eq(userTable.email,email))
        if(!userselect) return res.status(404).json({message:`user with email ${email} does not exsist..`})
           
            const salt = userselect.salt!
    const hash = createHmac('sha256',salt).update(password).digest('hex')

    if (userselect.password !== hash) return res.status(400).json({ message:"invalid crediatails..."})
   
            // if user exist then create the token

            const token = createUserToken({id : userselect.id})
            
        return res.json({message :"signin successfully..", data :{token}})
    }

    public async handleprofile(req:Request ,res:Response) {
         //@ts-ignore
        const {id} = req.user! as UserTokenPayload

         const [userResult] = await db.select().from(userTable).where(eq(userTable.id,id))

         return res.json({
            firstName: userResult?.firstName,
            lastName: userResult?.lastName,
            email: userResult?.email

         })
        
        
    }

}

export default AuthenticationController;


//dry principals applied 
//dto layer added
//error code added