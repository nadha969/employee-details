import React from 'react'
import Add from './Add'
import View from './View'
import { Link } from 'react-router-dom'



function Home() {
  return (
    <div>
      <h1 className='text-center text-success'>Employee Details</h1>

      <div className='container'>
        <Add/>
      </div>
      <div className='container mt-3'>
        <View/>
      </div>
    </div>
  )
}

export default Home
