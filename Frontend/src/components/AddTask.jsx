import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const AddTask = () => {
    const navigate = useNavigate()
    const [taskData,setTaskData] = useState({title:"",description:""});
    const handleSubmit = async () => {
       let result = await fetch("http://localhost:3000/addtask",{
         method:"Post",
         body:JSON.stringify(taskData),
         credentials:"include",
         headers:{
            'Content-Type':'Application/Json'
         }
       })  
       result = await result.json()  
       if(result.success){
         navigate("/")
       }else{
        alert("Try it later!")
       }
    }
  return (
    <div className='w-screen h-screen flex flex-col
       justify-center items-center mb-4 font-medium text-4xl'>
       <h1>Add Task</h1>
       <div className='flex flex-col gap-4 border-2 p-2 rounded-3xl'>
          <label htmlFor="">Title</label>
          <input type="text" onChange={(e) => setTaskData({...taskData,title:e.target.value})} placeholder='Enter Title' name='title' className='bg-gray-500 outline-none rounded-2xl p-4 text-3xl' />
          <label htmlFor="" >Description</label>
          <textarea type="text" onChange={(e) => setTaskData({...taskData,description:e.target.value})} placeholder='Enter Description' name='description' className='bg-gray-500 outline-none rounded-2xl p-4 text-3xl' />
          <button type='submit' onClick={handleSubmit} className='bg-blue-500 rounded-2xl p-1 text-2xl'>Add Task</button>
       </div>
    </div>
  )
}

export default AddTask
