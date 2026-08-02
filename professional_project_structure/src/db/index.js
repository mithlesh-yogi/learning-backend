import mongoose from 'mongoose'
import { DB_NAME } from '../constants.js'
console.log("url",process.env.MONGODB_URI);

const DBconnect = async () => {
    if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI is not defined in .env')
    }

    const connectionString = `${process.env.MONGODB_URI}/${DB_NAME}`
    const connectionInstance = await mongoose.connect(connectionString)

    console.log(`MONGODB IS CONNECTED !! DB HOST : ${connectionInstance.connection.host}`)
    return connectionInstance
}

export default DBconnect