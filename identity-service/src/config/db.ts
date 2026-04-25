import mongoose from "mongoose";
import ExpressError from "./expressError.js";
import { logger } from "../utils/logger.js";

export const connect = async () => {
    try {
        const mongourl = process.env.MONGO_DB_URI
        if (!mongourl) {
            logger.warn("MONGO_DB_URI not defined in env")
            throw new ExpressError("MONGO_DB_URI not defined in env", 400)
        }
        await mongoose.connect(mongourl)
        const connection = mongoose.connection
        connection.on('connected', () => {
            logger.info('Mongodb connected successfully')
        })
        connection.on('error', (err) => {
            logger.info("Connection to MongoDB error: ", err)
            process.exit()
        })
    } catch (error) {
        logger.warn("something went wrong when connecting to MongoDB: ", error)
    }
}