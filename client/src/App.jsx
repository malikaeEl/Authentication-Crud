import { useState } from 'react'

import './App.css'

function App() {
  

  const [registerData,setRegisterData]=useState({
    firstName:"",
    lastName:"",
    birthDate:"",
    email:"",
    password:""
  })
   const handleSubmit=async(e)=>
    e.preventDefaut()
   try{
    const response=axios.post( "http://localhost:5000/api/user",registerData);
    console.log("Data saved "+response.data);
    alert("Data saved")
   }catch(err){
    console.error(err);
   }
     const handleChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };
    
   

  return (
    <>
     <div className="register-form" onSubmit={handleSubmit}>
      <h1>
        Register
      </h1>
      
      
     </div>
    </>
  )
}

export default App
