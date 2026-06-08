
import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Navbar from './component/Navbar'
import Herosection from './component/Herosection'
import Newnav from './component/new/Newnav'


const App = () => {
  return (
    <>
   <BrowserRouter>
    <Routes>
      <Route path="hero" element={<Herosection />}></Route>
      <Route path="new" element={<Newnav />}></Route>
    </Routes>
   </BrowserRouter>
    
    {/* <Herosection/> */}
    </>
  )
}

export default App