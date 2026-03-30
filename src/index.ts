import "dotenv/config";
import {createServer} from 'node:http'
import {CreateApp}  from './app/index.js'

async function main() {
    try {
         const server = createServer(CreateApp())
         const PORT:number = 8080

        server.listen(PORT,()=>{
            console.log(`http server is running on port ${PORT}`);
            
        })
    } catch (error) {
        console.log(`Error strating http server`);
        throw error
        
        
    }
}

main()