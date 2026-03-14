import React from 'react'
import "./Nav.css"
import { NavLink } from 'react-router-dom'

const Nav = ({isopen , setIsopen}) => {
  return (
    <nav>
      <h1>Navbar</h1>
      <ul>
        <li><NavLink to={"/"}> Home </NavLink></li>
        <li><NavLink to={"/About"}> About </NavLink></li>
        <li><NavLink to={"/Service"}> Service </NavLink></li>

      </ul>

      <button onClick={()=>setIsopen(!isopen)}>Login</button>
    </nav>
  )
}

export default Nav