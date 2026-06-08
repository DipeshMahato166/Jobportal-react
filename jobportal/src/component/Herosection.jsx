import React, { useState } from 'react'
import Button from './Button'
import Navbar from './Navbar'

const Herosection = () => {
    const [inputData, setInputData] = useState("")
    const handleChange = (e) => {
        // console.log(e.target.value);

        // setInputData((prev)=>({...prev,[e.target.name]:e.target.value}))
        setInputData(e.target.value)
    }
    console.log(inputData)
    const handleSubmit=(e)=>{
        e.preventDefault()
    }
    return (
        <>
        <Navbar />
        <div className='lex min-h-screen  w-auto justify-center items-center'>
            <img src="https://img.magnific.comf/free-photo/empty-financial-department-office_482257-112016.jpg?semt=ais_hybrid&w=740&q=80" alt="" className='h-screen object-fit w-full ' />
            <div className='absolute h-screen w-full bg-black/70'></div>


            <div className='absolute flex items-center justify-center flex-col gap-y-4 p-6'>
                <h1 className='text-7xl text-white'>Explore Our Opening</h1>
                <p className='text-xl text-white w-1/2 flex flex-wrap'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maiores atque, in totam dolore iste inventore ex enim esse ipsa temporibus, debitis dolores, quidem minus laborum odit voluptatem sunt cumque perspiciatis?</p>
                <form onSubmit={handleSubmit}>
                    <div className='flex gap-5'>
                        <input type="text" placeholder='Search your dream job...' className='border text-white w-[500px] rounded-lg' onChange={handleChange} />
                        <Button props={{ name: "Explore Jobs", bg: "bg-green-500", textcolor: "text-white" }} />
                    </div>
                </form>
            </div>


        </div>
        </>
    )
}

export default Herosection