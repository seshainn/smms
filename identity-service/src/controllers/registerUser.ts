import { User } from "../models/User.js";
import catchAsync from "../config/catchAsync.js";
import ExpressError from "../config/expressError.js";
import bcrypt from "bcrypt"
import { Request, Response } from "express"
import { userSchemaZod } from "../models/User.js";
import { logger } from "../utils/logger.js";
import generateTokens from "../utils/generateTokens.js";

const salt = await bcrypt.genSalt(10)

export const registerUser = catchAsync( async(req: Request, res: Response) => { //catchAsync catches any rejected Promise and forwards it to next(error)
    logger.info("Inside registerUser end point")
    const result = userSchemaZod.safeParse(req.body)
    if (!result.success) {
        logger.warn("Safe Parse Error", result.error.message)
        throw new ExpressError(result.error.message, 400)
    }
    const { name, email, password } = result.data
    const existingUser = await User.findOne({ $or: [{email}, {name}]})
    if (!existingUser) {
        const newUser = await User.create({
            name,
            email,
            password: await bcrypt.hash(password, salt)
        })
        if (newUser) {
            logger.warn("User registered successfully", newUser._id)
            const { accessToken, refreshToken } = await generateTokens(newUser._id, newUser.name)
            res.status(201).json({
                success: true,
                message: "User registerd successfully",
                accessToken,
                refreshToken,
            })
        } else {
            logger.warn("New user registration failed")
            throw new ExpressError("New user registration failed", 400)
        }

    } else {
        logger.warn("User already registered. Login required")
        throw new ExpressError("User already registered. Please login.", 400)
    }
})