import express from "express"
import { createAllUsers, getAllUsers } from "../controllers/userControllers.js"

const router = express.Router()

router.post("/", createAllUsers)
router.get("/getUsers", getAllUsers)

export default router