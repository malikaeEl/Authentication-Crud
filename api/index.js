const express=require("express")
const app=express()
const cors=require ("cors")
const users =require("./users")
const PORT=5000;
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json(users);
});    


app.post("/users",(req,res)=>{
   const{firstName,lastName,birthDate,email,password}=req.body;
   const newUser={firstName,lastName,birthDate,email,password};
     if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ message: "Try again" });
  }

  if (!email.includes("@")) {
    return res.status(400).json({ message: "Invalid email format" });
  }

   users.push(newUser);
   res.send("Data Saved");
})

app.listen(PORT, () => {
    console.log('Your app is runing in PORT '+PORT);
})