

import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate()



  async function handleRegister(e) {
    e.preventDefault(); 

    console.log(name);
    console.log(email);
    console.log(password);



    try {

        const res = await axios.post(`http://localhost:3000/server/api/register` , {
            name,
            email,
            password
        })              /// http://localhost:3000/server/api/register` 
        alert(res.data.msg)
        console.log(res.data.msg);
        navigate('/login')

        
        
    } catch (error) {
        console.log(error);
    }
    
    
    
    
  }

// http://localhost:3000/server/api/dashboard
  return (
    <>
    <h1>hellwo Register Page </h1>


        <form >
        <input type="text" placeholder="Name" value={name}
          onChange={(e) => setName(e.target.value)} /><br/>
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} /><br/>
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} /><br/>
        <button onClick={handleRegister}>Register</button>
      </form>

    </>
  )
}

export default Register