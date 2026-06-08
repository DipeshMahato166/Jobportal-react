import React from 'react'
import { FaSearch } from "react-icons/fa";


const nav=[
    "About Us",
    "Terms of Services",
    "Help Centter",
    "Contact Us"
]

const Newnav = () => {
    return (
        <>
            <div className='flex bg-white w-full  p-10' >
          
              {
                nav.map((n)=>{
                    return(
                        <div className='w-full flex justify-center items-center'>
                        <span className=''>{n}</span>
                        </div>
                    )
                })
              }
            </div>
              <div className='bg-gray-200 rounded-t-4xl min-h-150 mx-10 shadow-2xl flex justify-center  flex-col items-center gap-10'>
                <h1 className='text-7xl '>This is My Place To Find!</h1>
                <div className='flex'>
                    <input type="text" placeholder='search your dream job...' className='border p-4 w-100 h-14 rounded-2xl' />

                </div>
              </div>


          
            {/* hero section */}
        </>
    )
}

export default Newnav