import React, { useState } from 'react'



const Home = ({open}) => {
  

  return (
    <>

      <div className='div'><h1>home</h1></div>
      <div className={open ? 'open active' : 'open'}>
      </div>
    </>
  )
}

export default Home
