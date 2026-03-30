import express from 'express'
import type { Express } from 'express'


 function CreateApp():Express{
    const app = express()

        //middlewares


        //routes
    app.get('/',(req,res)=>{
      return  res.json({'message': 'hello form codeXclub'})
    })

    return app

}

export {CreateApp}