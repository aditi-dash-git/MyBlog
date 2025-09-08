import React, { useContext } from 'react'
// import { useEffect } from 'react';
// import { useState } from 'react';
import { Link } from 'react-router-dom'
// import { AuthContext } from '../Context/AuthContext';
import './Header.css'
import { AuthContext } from '../../Context/AuthContext'

const Header = () => {

  const {username,logout} =useContext(AuthContext)
  
  // function logout(){
  //   localStorage.removeItem("username");
  //   localStorage.removeItem("token");
  //   setUsername(null);
  //   window.location.reload();
  // }
  return (
    <header>
        <Link to="/" className="logo">
          MyBLog
        </Link>
        <nav>
          {username ? (
            <>
            <span>Welcome, {username}</span>
            <Link to="/create">Create New Post</Link>
            <button className='logout-btn' onClick={logout}>Logout</button>
            </>
          ):(
            <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </header>
  )
}

export default Header
