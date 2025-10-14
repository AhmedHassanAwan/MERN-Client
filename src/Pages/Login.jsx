


import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate()

    async function handleLogin(e) {
    e.preventDefault();

    console.log(email);
    console.log(password);

    try {

        const res = await axios.post(`http://localhost:3000/server/api/login` , {
            email,
            password
        })           ///  `http://localhost:3000/server/api/login` 

        const token = res.data.token
        localStorage.setItem('token' , res.data.token)
        console.log(token);
        
        navigate('/dashboard')

        
        
    } catch (error) {
        console.log(error);
          alert(err.response?.data?.message || 'Login failed');
    }
    
    
    
    
  }

  return (
    <>
  <h1>Logion Page</h1>
     <form >
       
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} /><br/>
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} /><br/>
        <button onClick={handleLogin }>Login</button>
      </form>

    </>
  )
}

export default Login