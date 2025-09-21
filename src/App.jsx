
import './App.css'
import Home from './components/pages/Home'
import Rootlayout from "./components/layouts/Rootlayout"
import { Routes, Route } from 'react-router-dom'
import About from './components/pages/About'
import Shop from "./components/pages/Shop"
import Eror from "./components/pages/Eror"
import Contact from './components/pages/Contact'
import Journal from './components/pages/Journal'
import { useEffect } from 'react'


function App() {
  useEffect(()=>{
    duration:1500;
    once:true;
  })

  return (
    <>
     <Routes>
      <Route path="/" element={<Rootlayout />}>
        <Route index element={<Home />} />          
        <Route path="about" element={<About />} /> 
        <Route path="shop" element={<Shop/>} /> 
        <Route path="contact" element={<Contact/>} /> 
        <Route path="journal" element={<Journal/>} /> 
        <Route path="*" element={<Eror/>} /> 
      </Route>
     </Routes>
    </>
  )
}

export default App

