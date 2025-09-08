import React, { useContext, useState } from 'react'
import {AuthContext} from '../../Context/AuthContext'
import {Navigate} from "react-router-dom"
import './Login.css'

const Login = () => {

  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [redirect,setRedirect]=useState(false);
  const {handleLogin} =useContext(AuthContext);

  async function login(e){
    e.preventDefault();
    const response=await fetch('http://localhost:4000/login',{
      method: 'POST',
      body: JSON.stringify({username,password}),
      headers: {'Content-Type': 'application/json'},
      // credentials: 'include',
    });
    const data = await response.json();
    console.log(data);

    if(response.ok){
      handleLogin(data.user.username,data.token);
      alert('Login Sucessful!');
      setRedirect(true);
    }
    else{
      alert(data.error || 'Login failed!');
    }
  }
if(redirect){
  return <Navigate to={'/'}/> 
}
  return (
        <form className='login' onSubmit={login}>
          <h1>Login</h1>
          <input 
          type="text" 
          placeholder='username' 
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          />
          <input 
          type="password" 
          placeholder='password' 
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          />
          <button className='submit-btn' type='submit'>Login</button>
        </form>
  )
}

export default Login;
