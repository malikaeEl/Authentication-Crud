import { useState } from 'react'

import './App.css'

function App() {
  const [, ] = useState()

  return (
    <>
     <div>
      <h1>
        Register
      </h1>
      <label htmlFor="First Name">First Name</label>
      <input type="name" />
      
      <label htmlFor="Last Name">Last Name</label>
      <input type="name" />
      
      <label htmlFor="Birth Date">Birth Date"</label>
      <input type="date" />
      
      <label htmlFor="Email">Email</label>
      <input type="email" />
      
      <label htmlFor="Password">First Name</label>
      <input type="password" />
      
      <button type="submit">Create account</button>
     </div>
    </>
  )
}

export default App
