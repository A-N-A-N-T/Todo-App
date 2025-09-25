import React, { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
const Navbar = () => {
   const [islogin,setIslogin] = useState(localStorage.getItem("email"))
   const navigate = useNavigate()
   const handleLogout = () =>{
        localStorage.removeItem("email")
        setIslogin(null)
        setTimeout(() => {
          navigate("/Signin")
        }, 0);
   }
   useEffect(()=>{
     const handleStorage=()=>{
      setIslogin(localStorage.getItem("email"))
     }
     window.addEventListener("localStorage-Event",handleStorage)
     return ()=>{
       window.removeEventListener("localStorage-Event",handleStorage)
     }
   },[])
  return (
    <div className='w-full h-8 flex justify-between items-center bg-black text-white p-12 font-extrabold text-3xl'>
      <h2>TodoApp</h2>
      <div className='gap-3 flex'>
      { islogin ? <>
         <Link to="/">All Task</Link>
          <Link to="/addtodo">Add Task</Link>
          <Link onClick={handleLogout}>Logout</Link>
      </> : <></>}  
            
        
      </div>
    </div>
  )
}

export default Navbar
