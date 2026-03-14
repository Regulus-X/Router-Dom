import React, { useState } from 'react'
import About from './pages/about'
import Service from './pages/service'
import Nav from './components/Nav'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'

const App = () => {
  return (
    <BrowserRouter>
    <Nav isopen = {isopen} setIsopen ={setIsopen}/>
      <Routes>
        <Route path='/' element={<Home open = {isopen}/>} />
        <Route path='/about' element={<About />} />
        <Route path='/service' element={<Service />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App