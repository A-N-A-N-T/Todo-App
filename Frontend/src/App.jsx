import { useState } from 'react'

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { Routes,Route } from 'react-router-dom'
import AddTask from './components/AddTask'
import AllTask from './components/AllTask'
import UpdateTask from './components/UpdateTask'
import SignUp from './components/SignUp'
import SignIn from './components/SignIn'
import Protected from './components/Protected'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar />
     <Routes>
       <Route path="/" element={<Protected><AllTask /></Protected>} />
       <Route path="/addtodo" element={<Protected><AddTask /></Protected>} />
       <Route path="/update/:id" element={<UpdateTask/>} /> 
       <Route path="/Signup" element={<SignUp/>}/>
       <Route path="/Signin" element={<SignIn/>}/>
     </Routes>
    </>
  )
}

export default App
