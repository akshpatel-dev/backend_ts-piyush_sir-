import express from 'express'
import type{Router} from'express'
import AuthenticationController from './auth.controller.js'
import { restrictToAuthenticationUser } from '../middleware/auth.middleware.js'


export const authRouter:Router = express.Router() //taking router from the express

const authcontroller = new AuthenticationController()




authRouter.post('/signup',authcontroller.handlerSignup.bind(authcontroller));
authRouter.post('/signin',authcontroller.handlersignin.bind(authcontroller));

authRouter.get('/profile',restrictToAuthenticationUser(),authcontroller.handleprofile.bind(authcontroller))