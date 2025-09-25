const express = require("express")
const taskModel = require("./databases/taskSchema.js")
const cors = require("cors")
const User = require("./databases/User.js")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
const cookieParser = require("cookie-parser")

const app  = express()


// to create .env file in the backend server

dotenv.config();

console.log("MONGO_URI from env:", process.env.MONGO_URI);

// middlewares

app.use(express.json())  
app.use(express.urlencoded({ extended: true }));


app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
app.use(cookieParser())


app.get("/",(req,res) => {
    res.send("This is for the testing!")
})


app.post("/addtask", verifyJwtToken ,async (req,res) => {
    const { title,description } = req.body;
    let addtask = await taskModel.create({
        title: title,
        description: description
    })
   res.json({ message: "Task added successfully!",success:true });
})

app.get("/alltask",verifyJwtToken,async (req,res)=>{
    const alltask = await taskModel.find({}) // we get array of object here
    if(alltask.length > 0){
        return res.json({success:true,alltask})
    }else if(alltask.length === 0){
        return res.json({success:false,message: "We dont have task yet!"})
    }
    else{
        return res.json({message:"We dont have data",success:false})
    }
})


app.delete("/delete/:id", verifyJwtToken ,async (req,res) =>{
    const dataTobeDelete_id = req.params.id
    let deletedData = await taskModel.deleteOne({_id : dataTobeDelete_id});
    if(deletedData){
        return res.json({message: "SuccessFully deleted the data!",success:true})
    }else{
        return res.json({message:"Cant able to delete particular data!",success:false})
    }
})

app.get("/task/:id",verifyJwtToken,async (req,res) => {
    const id = req.params.id;
    let dataFromDatabase = await taskModel.findOne({_id: id})
    return res.json({dataFromDatabase})
})

app.post("/edit/:id",verifyJwtToken,async (req,res) => {
    const id = req.params.id;
    const { title , description } = req.body;
    let updatedData = await taskModel.findOneAndUpdate(
        {_id: id},
        {title: title , description: description},
        {new:true}
    )
    if(updatedData){
        return res.json({message:"Data updated Successfully!",success:true})
    }else{
        return res.json({message: "not updated!",success:false})
    }
    
})

app.post("/deleteMultipleTask",verifyJwtToken,async (req,res) => {
    const  idsToBeDelete  = req.body;
     const result = await taskModel.deleteMany({
      _id: { $in: idsToBeDelete }
    });
    if(result){
       return res.json({message: "Tasks deleted successfully!",success:true})
    }else{
        return res.json({message: "Tasks is not deleted !",success:false})
    }
})

app.post("/Signup",async (req,res)=>{
    const userdata = req.body;
    if(userdata.email && userdata.password){
        let data = User.create({
            name:userdata.name,
            email:userdata.email,
            password:userdata.password
        })
        if(data){
            jwt.sign(userdata,`${process.env.secret}`,{expiresIn:'5d'},(err,token)=>{
                res.send({
                    success:true,
                    msg: "Sign Up done",
                    token
                })
            })
        }
    }
})


app.post("/Signin",async (req,res)=>{
    const userdata = req.body;
    if(userdata.email && userdata.password){
        let data = await User.findOne({
            email:userdata.email,
            password:userdata.password
        })
        if(data){
            jwt.sign(userdata,`${process.env.secret}`,{expiresIn:'5d'},(err,token)=>{
                res.send({
                    success:true,
                    msg: "Sign In done",
                    token
                })
            })
        }else{
            return res.send({
                success: false,
                msg: "User not found!",
            })
        }
    }else{
            return res.send({
                success: false,
                msg: "User not found!",
            })
    }
})

app.get("/logout",async (req,res)=>{
    res.clearCookie("token");
    return res.json({message:"logout Successfully!",
        success:true,
    })
})


function verifyJwtToken(req,res,next) {
     
     const token = req.cookies['token']
     jwt.verify(token,`${process.env.secret}`,(err,decodedData)=>{
        if(err){
            return res.send({
                message: "invalid token",
                success: false
            })
        }
        console.log(decodedData)
        next()
     })
}


app.listen(process.env.port,() => {
    console.log(`Server Started at : ${process.env.port}`)
})