import catchAsync from "../config/catchAsync.js";
import ExpressError from "../config/expressError.js";
import bcrypt from "bcrypt"
import { Request, Response } from "express"
import { userSchemaZod } from "../models/User.js";

const salt = await bcrypt.genSalt(10)

export const loginUser = catchAsync( async(req: Request, res: Response) => { //catchAsync catches any rejected Promise and forwards it to next(error)
    const result = userSchemaZod.safeParse(req.body)
    if (!result.success) {
        throw new ExpressError(result.error.message, 501)
    }
    const { name, email, password } = result.data
})