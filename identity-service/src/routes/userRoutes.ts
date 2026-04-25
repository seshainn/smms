import express from "express"
import {registerUser} from "../controllers/registerUser.js"
import {loginUser} from "../controllers/loginUser.js"

const router = express.Router()

router.get("/register", registerUser)
router.get("/login", loginUser)

export default router 