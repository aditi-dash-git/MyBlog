import React from "react";
import {Route, Routes} from "react-router-dom";
import Home from "./pages/Home"
import './App.css'
// import Navbar from "./components/Navbar";
import Header from "./components/Header";

const App = ()=> {
  // const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        {/* <Route path="/login" element */}
      </Routes>
    </>
  )
}

export default App
