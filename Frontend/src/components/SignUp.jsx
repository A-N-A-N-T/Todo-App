import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const SignUp = () => {
  const [userData,setUserData] = useState()
  const navigate = useNavigate()
  useEffect(()=>{
    if(localStorage.getItem("email")){
        navigate("/")
     }
  })
  const handleSignup = async () => {
        let result = await fetch("http://localhost:3000/Signup",{
         method:"Post",
         body:JSON.stringify(userData),
         headers:{
            'Content-Type':'Application/Json'
         }
       })  
       result = await result.json()  
       if(result){
        document.cookie = `token=${result.token}`
        localStorage.setItem("email",userData.email)
        navigate("/")
       }else{
        alert("Phele Sign Up kroooo!")
       }

  }

  return (
    <div className='w-screen h-screen flex flex-col
       justify-center items-center mb-4 font-medium text-4xl'>
       <h1>Sign Up</h1>
       <div className='flex flex-col gap-4 border-2 p-2 rounded-3xl'>
          <label htmlFor="">Name</label>
          <input type="text"  autoComplete="new-name"   onChange={(e)=> {setUserData({...userData,name:e.target.value})}} placeholder='Enter Name' name='name' className='bg-gray-500 outline-none rounded-2xl p-4 text-3xl' />
          <label htmlFor="">Email</label>
          <input type="email"  autoComplete="new-email"   onChange={(e)=> {setUserData({...userData,email:e.target.value})}} placeholder='Enter Email' name='email' className='bg-gray-500 outline-none rounded-2xl p-4 text-3xl' />
          <label htmlFor="">Password</label>
          <input type="password"  autoComplete="new-password"   onChange={(e)=> {setUserData({...userData,password:e.target.value})}} placeholder='Enter Password' name='password' className='bg-gray-500 outline-none rounded-2xl p-4 text-3xl' />
          <button type='submit' onClick={()=>{
            handleSignup();
          }} className='bg-blue-500 rounded-2xl p-1 text-2xl'>Sign Up</button>
       </div>
       <Link to={"/Signin"} className=''>Sign In</Link>
    </div>
  )
}

export default SignUp
