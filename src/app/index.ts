import express from 'express'
import type { Express } from 'express'
import { authRouter } from './auth/auth.routes.js'


 function CreateApp():Express{
    const app = express()

        //middlewares
        app.use(express.json())

        //routes
    app.get('/',(req,res)=>{
      return  res.json({'message': 'hello form codeXclub'})
    })

    app.use('/auth',authRouter)




    return app

}

export {CreateApp}