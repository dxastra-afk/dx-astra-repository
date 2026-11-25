// const bcrypt = require('bcrypt');
import bcrypt from "bcrypt"
const password = "astra12345";
    const hashedPassword = await bcrypt.hash(passowrd, 10);
    console.log( "original password",password);
    console.log("hashed password:",hashedPassword);
    

