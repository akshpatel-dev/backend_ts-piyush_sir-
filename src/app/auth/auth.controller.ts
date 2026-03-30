import type { Request,Response } from "express";
import{createHmac, randomBytes}from 'node:crypto'
import{signupPayloadModel }from "./models.js"
import db from "../../db/index.js"
import { userTable } from "../../db/schema.js";
import { eq } from "drizzle-orm";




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
    

}

export default AuthenticationController;