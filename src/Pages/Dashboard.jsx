

import axios from 'axios';
import React, { useEffect, useState } from 'react'
import {useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [message , setMessage] = useState("");
    const navigate = useNavigate();


    useEffect(()=>{
        const token = localStorage.getItem('token')

        if(!token) {
          navigate("/login")
        }
        axios.get(`http://localhost:3000/server/api/dashboard` , {
            headers:{
                Authorization: `Bearer ${token}`
            }
            
        })        /// `http://localhost:3000/server/api/dashboard`
          .then(res => {
      console.log("Response:", res.data); 
      setMessage(res.data.msg);
    })
      .catch(err => setMessage('Access denied or token invalid'));
    },[navigate])
  return (
    <>
  
    <h2>Dashboard</h2>
    <h1>{message}</h1>

    </>
  )
}

export default Dashboard