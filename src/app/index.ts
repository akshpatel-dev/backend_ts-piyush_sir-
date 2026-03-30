import express from 'express'
import type { Express } from 'express'
import { authRouter } from './auth/auth.routes.js'
import { authenticationCheck_Middleware } from './middleware/auth.middleware.js'


 function CreateApp():Express{
    const app = express()

        //middlewares
        app.use(express.json())
        app.use(authenticationCheck_Middleware())

        //routes
    app.get('/',(req,res)=>{
      return  res.json({'message': 'hello form codeXclub'})
    })

    app.use('/auth',authRouter)




    return app

}

export {CreateApp}