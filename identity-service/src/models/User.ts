import { z } from "zod";
import mongoose from "mongoose";

// 1. Zod → validate incoming data
export const userSchemaZod = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String, required: true, unique: true,
        },
        email: {
            type: String, required: true, unique: true,
        },
        password: {
            type: String, required: true, 
        },
    },
    {
        timestamps: true
    }
)

export const User = mongoose.model("User", userSchema)
