import crypto from "crypto"
import { Types } from "mongoose"
import jwt from "jsonwebtoken"
import { RefreshToken } from "../models/RefreshToken.js"

const generateTokens = async (id: Types.ObjectId, name: string) => {
    const payload = {
        user_id: id,
        user_name: name,
    }
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET || "JWT_SECRET", {expiresIn: "10m"})

    const refreshToken = crypto.randomBytes(16).toString('hex');
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)

    await RefreshToken.create({
        token: refreshToken, 
        user: id,
        expiresAt
    })
    return { accessToken, refreshToken }
}
export default generateTokens