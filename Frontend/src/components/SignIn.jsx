import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const SignIn = () => {
  const [userData,setUserData] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
     if(localStorage.getItem("email")){
        navigate("/")
     }
  })


    const handleSignin = async () => {
        let result = await fetch("http://localhost:3000/Signin",{
         method:"Post",
         body:JSON.stringify(userData),
         headers:{
            'Content-Type':'Application/Json'
         }
       })  
       result = await result.json()  
       if(result.success){
        document.cookie = `token=${result.token}`
        localStorage.setItem("email",userData.email)
        window.dispatchEvent(new Event('localStorage-Event'))   // for restrict to not open signin and signup page of already loggedin
        navigate("/")
       }else{
         alert("Phle account to create krle!")
       }
  }


  return (
    <div className='w-screen h-screen flex flex-col
       justify-center items-center mb-4 font-medium text-4xl'>
       <h1>Sign In</h1>
       <div className='flex flex-col gap-4 border-2 p-2 rounded-3xl'>
          <label htmlFor="">Email</label>
          <input type="email"  autoComplete="new-email"   onChange={(e)=> {setUserData({...userData,email:e.target.value})}} placeholder='Enter Email' name='email' className='bg-gray-500 outline-none rounded-2xl p-4 text-3xl' />
          <label htmlFor="">Password</label>
          <input type="password"  autoComplete="new-password"   onChange={(e)=> {setUserData({...userData,password:e.target.value})}} placeholder='Enter Password' name='password' className='bg-gray-500 outline-none rounded-2xl p-4 text-3xl' />
          <button type='submit' onClick={()=>{
            handleSignin()
          }} className='bg-blue-500 rounded-2xl p-1 text-2xl'>Sign In</button>
          
       </div>
       <Link to={"/Signup"} className=''>Sign Up</Link>
    </div>
  )
}

export default SignIn
