import mongoose, { connect } from "mongoose";

const connectMongo = async () => {
    try{
        const mongoUrl = process.env.MONGO_URI || "mongodb://localhost:27017/kantinsatu"
        const connection = await connect(mongoUrl)

        console.log(`MongoDB Connected : ${connection.connection.host}`)
    }catch(e){
        if(e instanceof Error) console.error("MongoDB connection error : ", e.message)
        else console.error("MongoDB connection error : Unknown")
    }
}

export default connectMongo