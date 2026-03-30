import type { Request,Response, NextFunction} from "express";
import { verifyUserToken } from "../auth/utils/token.js";

export function authenticationCheck_Middleware(){
    return function(req:Request, res:Response, next:NextFunction){
        const header = req.headers['authorization']
        if(!header)  next() // if in request there is no header is found

        //validation check first word is bearer
        if(!header?.startsWith('Bearer')){
            return res.status(400).json({error:'auth header must be start with bearer.'})
        }

        const token = header.split(' ')[1]

        if(!token) return res.status(400).json({error:'auth header must be start with bearer with token.'})

            const user = verifyUserToken(token)
    

            //@ts-ignore
            req.user = user
           
            next()

    }
}

export function restrictToAuthenticationUser(){
    return function(req:Request, res:Response, next:NextFunction){
        //@ts-ignore
        if(!req.user) return res.status(401).json({error:'authincation requried..'})
            return next()
        }
}