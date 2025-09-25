import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

const AllTask = () => {
    const navigate = useNavigate();
    let [allData,setAllData] = useState([])
    let [selectAllId,setSelectAllId] = useState([])
    useEffect(()=>{
        getAllData();
    },[])

   
// fn call for gwetting whole data..
    const getAllData = async () => {
        let response = await fetch("http://localhost:3000/alltask",{
          credentials:'include'
        })
        response = await response.json()
        if(response.success){
           setAllData(response.alltask)
        }else{
           setAllData([])
        }
    }

    // fn for deletion

    const deleteTask = async (id) => {
        let deletetask = await fetch(`http://localhost:3000/delete/${id}`,{
            method: "DELETE",
            credentials:'include'
        })
        deletetask = await deletetask.json();
        getAllData(); // because after deletion we have to show whole data again on the frontend!
        if(!deletetask.success){
          alert("Something went wrong!")
        }
    }

    const selectAll = (event) => {
       if(event.target.checked){
          let items = allData.map((data)=> data._id)
          setSelectAllId(items)
       }else{
          setSelectAllId([])
       }
    }

    const selectSingleItem = (id) => {
      if(selectAllId.includes(id)){
         let items = selectAllId.filter((itemId) => itemId != id)
         setSelectAllId(items)
         
      }else{
         setSelectAllId([id,...selectAllId]); 
      }
    }
    
    // fn for delete multiple task

    const deleteMultipleTask = async () => {
       let response = await fetch("http://localhost:3000/deleteMultipleTask",
        {
            method: "post",
            body:JSON.stringify(selectAllId),
            credentials:'include',
            headers: {
                'Content-Type':'Application/Json'
            }
        }
       )
       response = await response.json()
       if(response.success){
          getAllData();
       }else{
          alert(`${response.message}`)
       }
    }

    
  return (
    <div className='flex flex-col justify-center items-center'>
    <h1 className='text-5xl mt-2 mb-4'>Todo List</h1>
    <button onClick={deleteMultipleTask} className='p-2 bg-red-500 mb-2'>Delete Selected Task</button>
        <table class="min-w-full table-auto border border-gray-300">
      <thead class="bg-gray-200">
        <tr>
          <th class="px-4 py-2 border"><input onChange={selectAll} type="checkbox" /></th>
          <th class="px-4 py-2 border">Sno</th>
          <th class="px-4 py-2 border">Title</th>
          <th class="px-4 py-2 border">Description</th>
          <th class="px-4 py-2 border">Action</th>
        </tr>
      </thead>
      <tbody>
        {
        allData.map((data,index) => (
        <tr class="bg-white hover:bg-gray-100" key={data._id}>
          <td class="px-4 py-2 border text-center"><input onChange={()=>selectSingleItem(data._id)} checked={selectAllId.includes(data._id)} type="checkbox" /></td>   
          <td class="px-4 py-2 border text-center">{index+1}</td>
          <td class="px-4 py-2 border">{data.title}</td>
          <td class="px-4 py-2 border">{data.description}</td>
          <td class="px-4 py-2 border flex gap-2"><button onClick={()=>{
                 deleteTask(data._id)
          }} className='bg-red-500 border-none outline-none p-2 cursor-pointer'>Delete</button>
          <Link to={`/update/${data._id}`} className='bg-blue-600 border-none outline-none p-2 cursor-pointer'>Edit</Link>
          </td>
          
        </tr>
        ))
        }
        
      </tbody>
    </table>
    </div>
  )
}

export default AllTask
