import express, { NextFunction, Request, Response } from "express"
import dotenv from "dotenv"
import cors from "cors"
import errorHandler from "./middleware/errorHandler.js"
import { connect } from "./config/db.js"
import userRoutes from "./routes/userRoutes.js"
import helmet from "helmet"
import { logger } from "./utils/logger.js"
import {RateLimiterRedis} from "rate-limiter-flexible"

dotenv.config() //load .env file
connect() //connect to mongodb
const app = express()

app.use(helmet())
app.use(cors())
app.use(express.json())

app.use((req: Request, res: Response, next: NextFunction) => {
    logger.info(`Received ${req.method} request from ${req.url}`)
    logger.info(`Request body: ${req.body}`)
    next();
})

app.use('/api/user', userRoutes)
app.use(errorHandler) //errorhandler middleware

app.listen(process.env.PORT, () => {
    console.log(`Server started on port ${process.env.PORT}`)
})
