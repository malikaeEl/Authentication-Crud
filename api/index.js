const express=require("express")
const app=express()
const cors=require ("cors")
 
app.use(cors())
app.use(express.json())



app.post("api/user"),(req,res)=>{
   const{firstName,lastName,birthDate,email,password}=req.body;
   res.json{firstName,lastName,birthDate,email,password}

}
