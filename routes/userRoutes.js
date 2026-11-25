import express from "express"
import { createAllUsers } from "../controllers/userControllers.js"

const router = express.Router()

router.post("/", createAllUsers)

export default router