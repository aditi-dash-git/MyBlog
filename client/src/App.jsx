import React from "react";
import {Route, Routes} from "react-router-dom";
import './App.css'
import Home from './pages/Home/Home'
import Header from './components/Header/Header'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import CreatePost from './pages/CreatePost/CreatePost'

const App = ()=> {

  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/create" element={<CreatePost/>}/>
      </Routes>
    </>
  )
}

export default App
