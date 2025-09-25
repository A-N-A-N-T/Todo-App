import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const UpdateTask = () => {
    const navigate = useNavigate()
    const [taskData,setTaskData] = useState({});
    const { id } = useParams(); // this is how we can get the params of route in react
   
    useEffect(()=>{
        getDataToBeEdit(id);
    },[])

    const getDataToBeEdit = async (id) => {
      let response = await fetch(`http://localhost:3000/task/${id}`,
        {credentials:"include"}
      )
      response = await response.json()
      setTaskData(response.dataFromDatabase);
    }
    
    
   
   const handleUpdateData = async (id) => {
      let response = await fetch(`http://localhost:3000/edit/${id}`,{
        method: "Post",
        body:JSON.stringify(taskData),
        credentials:"include",
        headers:{
            'Content-Type':'Application/Json'
        }
      })
      response = await response.json()  
       if(response){
        console.log(response.message)
         navigate("/")
       }
   }
 
 
  return (
    <div className='w-screen h-screen flex flex-col
       justify-center items-center mb-4 font-medium text-4xl'>
       <h1>Update Task</h1>
       <div className='flex flex-col gap-4 border-2 p-2 rounded-3xl'>
          <label htmlFor="">Title</label>
          <input type="text" value={taskData?.title} onChange={(e) => setTaskData({...taskData,title:e.target.value})} placeholder='Enter Title' name='title' className='bg-gray-500 outline-none rounded-2xl p-4 text-3xl' />
          <label htmlFor="" >Description</label>
          <textarea type="text" value={taskData?.description} onChange={(e) => setTaskData({...taskData,description:e.target.value})} placeholder='Enter Description' name='description' className='bg-gray-500 outline-none rounded-2xl p-4 text-3xl' />
          <button type='submit' onClick={() => {
            handleUpdateData(id);
          }} className='bg-blue-500 rounded-2xl p-1 text-2xl'>Update Task</button>
       </div>
    </div>
  )
}

export default UpdateTask
