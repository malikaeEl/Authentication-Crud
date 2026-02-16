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
    console.error(err.response.data.message);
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
      <form action="">
        <label htmlFor="First Name">First Name</label>
      <input type="name" name="firstName" value={registerData.firstName} onChange={handleChange}/>
      
      <label htmlFor="Last Name">Last Name</label>
      <input type="name" name="lastName" value={registerData.lastName} onChange={handleChange}/>
      
      <label htmlFor="Birth Date">Birth Date</label>
      <input type="date" name="date" value={registerData.birthDate} onChange={handleChange} />
      
      <label htmlFor="Email">Email</label>
      <input type="email" name="email"value={registerData.email} onChange={handleChange} />
      
      <label htmlFor="Password">Password</label>
      <input type="text" name="password" value={registerData.password} onChange={handleChange} />

      <button type="submit" >Create account</button>
      </form>
      
     </div>
    </>
  )
}

export default App
