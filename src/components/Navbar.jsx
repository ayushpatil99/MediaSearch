import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='bg-gray-600 px-10 py-3 flex justify-between items-center'>
        <h1 className='font-medium text-xl'>MediaSearch</h1>
        <div className='flex gap-5 items-center'>
        <Link className='active:scale-95 font-medium' to='/'>Search</Link>
        <Link className='active:scale-95 font-medium' to='/collection'>Collection</Link>
        </div>   
    </div>
  )
}

export default Navbar
