import mongoose from "mongoose"
import { env } from "./env.js"
import dns from 'node:dns'

dns.setServers(['1.1.1.1','8.8.8.8'])

mongoose.set("strictQuery", true)

export async function connectDB(){
    const conn = await mongoose.connect( env.mongoUri, {
        serverSelectionTimeoutMS: 10_000,
    })
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`)

    mongoose.connection.on( "error", (err)=>{
        console.warn("MongoDb disconnected")
    })
}
