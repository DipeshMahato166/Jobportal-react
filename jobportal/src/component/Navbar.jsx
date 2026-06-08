import React from 'react'
import Button from './Button'

const Navbar = () => {
  return (
   
    <>
    <div className='flex justify-between p-4 shadow-2xl items-center'>
    <h1 className='font-bold text-2xl'>Job<span className='text-red-400'>Portal</span></h1>
    <div className='flex gap-7 cursor-pointer'> 
        <p>Overview</p>
        <p>About Us</p>
        <p>Services</p>
        <p>Help</p>
        <p>Blog</p>
        <p>Contact US</p>
        
    </div>
    <div className='flex gap-3'>
    <Button props={{name:"LOGIN", bg:"bg-green-500", textcolor:"text-white"}}/>
    <Button props={{name:"SIGNUP", bg:"bg-blue-500", textcolor:"text-white"}}/>
    </div>
    </div>
    </>
  )
}

export default Navbar