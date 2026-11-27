import user from "../models/userModel.js";
import bcrypt from "bcrypt"

export const createAllUsers =  async (req, res) => {
    try {

        const hashedPassword = await bcrypt.hash(req.body.password, 10)
        const newUser = new user({
        name : req.body.name,
        age: req.body.age,
        email: req.body.email,
        password: hashedPassword   
    })
        const savedUser = await newUser.save()

        res.status(201).json({
            message: "user successfully created",
            user: {
                id: savedUser._id,
                name: savedUser.name,
                age: savedUser.age,
                email: savedUser.email,
                password: savedUser.password
            }
        })
    }
    catch(error) {
        res.status(500).json({
            message: "failed to create user",
            status: error.message
        })
    }
}

export const getAllUsers = async (req, res) => {
    try {
        const users = await user.find().select("-password")
        res.status(200).json({
            message: "users retrieved successfully",
            data: users
        })
    } catch(error) {
        message: error.message
    }
}