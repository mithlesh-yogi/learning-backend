import mongoose from 'mongoose'
import { DB_NAME } from '../constants.js'

const DBconnect = async () => {
    const connectionString = process.env.MONGODB_URI

    if (!connectionString) {
        throw new Error('MONGODB_URI is not defined in .env')
    }

    const connectionInstance = await mongoose.connect(connectionString, {
        dbName: DB_NAME,
        serverSelectionTimeoutMS: 5000,
    })

    console.log(`MONGODB IS CONNECTED !! DB HOST : ${connectionInstance.connection.host}`)
    return connectionInstance
}

export default DBconnect