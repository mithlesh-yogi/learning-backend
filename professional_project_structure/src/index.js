import 'dotenv/config'
import { app } from './app.js'
import DBconnect from './db/index.js'

const startServer = async () => {
    try {
        await DBconnect()

        app.listen(process.env.PORT || 8000, () => {
            console.log(`server is running at port : ${process.env.PORT || 8000}`)
        })
    } catch (error) {
        console.log('DB connection failed:', error.message)
        process.exit(1)
    }
}

startServer()
// .then(()=>{
//     app.listen(process.env.PORT ||8000,()=>{
//         console.log(`server is runing at port : ${process.env.PORT}`);
        
//     })
// })
// .catch((error)=>{
//     console.log("DB connection is fail :",error);
    
// })
/*
import express from 'express'
const app = express()
(async ()=>{
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)

        app.on("error",(error)=>{
            console.log("ERROR:",error);
            throw error
        })
        app.listen(process.env.PORT,()=>{
            console.log(`Appis listening on port :${process.env.PORT}`);
            
        })

    } catch (error) {
        console.log("Error:",error);
        throw error
    }
})()
    */