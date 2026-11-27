import express from "express"
import "dotenv/config"
import route from "./routes/userRoutes.js"
import mongoose from "mongoose"
import cors from "cors"
const app = express()
app.use(express.json())
app.use(cors())
app.use("/api/users", route)

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log("mongoDB created successfully")
})
.catch((error) => {
    console.log(error.message)
})
import bcrypt from "bcrypt"
const password = "astra12345";
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log( "original password",password);
    console.log("hashed password:",hashedPassword);
    

  


app.listen(process.env.PORT, ()=> {
    console.log(`this port runs on ${3000 }`)
})