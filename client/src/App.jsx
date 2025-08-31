import React from "react";
import {Route, Routes} from "react-router-dom";
import Home from "./pages/Home"
import './App.css'
import Header from "./components/Header";
import Login from "./pages/Login";
import Register from "./pages/Register";

const App = ()=> {
  // const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
      </Routes>
    </>
  )
}

export default App
