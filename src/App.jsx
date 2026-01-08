// import { useState } from 'react'
// import './App.css'
import Ques1 from './Components/Ques1';
// import Ques2 from './Components/Ques2';
import Home from './Components/Homes';
import Contact from './Components/Contact';
import About from './Components/about';
import {Routes,Route,Link} from 'react-router-dom'
function App() {

  return (
      <div>
        {/* <Ques2/> */}
        <Routes>
          <Route path='/' element={<Ques1/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Routes>
      </div>
  )
}

export default App
