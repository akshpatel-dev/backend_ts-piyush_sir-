import express from 'express'
import type{Router} from'express'
import AuthenticationController from './auth.controller.js'


export const authRouter:Router = express.Router() //taking router from the express

const authcontroller = new AuthenticationController()




authRouter.post('/signup',authcontroller.handlerSignup.bind(authcontroller));

authRouter.post('/signin',authcontroller.handlersignin.bind(authcontroller));