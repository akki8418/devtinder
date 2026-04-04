
// requre express module to create a server a
const express = require('express');

const {adminAuth} = require("./middlewares/auth")



app.use("/",adminAuth);


///now we will create an instance of express basically ek web server create kr liya
const app = express();

app.use("/user" , (req,res ,next) =>{

console.log("first handler")

next()

},

(req, res) => {

res.send("second response")
}

);



// ab hum apne web server ko is port pr listen karenge taki ane request jo listen kr sake
// jo request aa rhi hai unko handle krne ke liye route handler ka use krna hota hai

app.listen(3000, () => {
    console.log("Server is running on port 3000");
} );
