import axios from 'axios';
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function UserUpdate() {
    const navigate=useNavigate();
    const location=useLocation();
    const curr=location.state;
    const [data,setData]=useState({
        name:"",
        password:"",
        contactNo:""
    })
    const handleUpdate=async()=>{
        if(data.contactNo=="" || data.name=="" || data.password==""){
            alert("Please enter all the details!!");
            return;
        }
        try {
            const res=await axios.post(import.meta.env.VITE_USER_URL+"/updateUser",{uid:curr?.uid,...data})
            if(res.data==true){
                alert("User Updated Successfully!!");
            }else{
                alert("Some error Occurrred!!");
            }
        } catch (error) {
            
        }
        

    }
    const handleChange=(e:any)=>{
        setData({...data,[e.target.id]:e.target.value});
    }
  return (
    <>
    <div className="con flex w-[100%] min-h-[100vh] items-center p-[3rem] bg-[#b6e8f5] ">
        

<div className="max-w-sm mx-auto p-[2rem] rounded-[1rem] bg-[white]">
  <div className="mb-5">
    <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Name</label>
    <input onChange={handleChange} type="name" id="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter Your Name" required />
  </div>
  <div className="mb-5">
    <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your password</label>
    <input onChange={handleChange} type="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 "  placeholder="Enter Your Password" required />
  </div>
  <div className="mb-5">
    <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Contact No</label>
    <input onChange={handleChange} type="contactNo" id="contactNo" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  placeholder="Enter Your Contact No." required />
  </div>
  <div className="flex items-center justify-center mb-5">
  <button  onClick={handleUpdate} className="text-white mr-[1rem] bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Update</button>
  <button onClick={()=>{
    navigate("/UserHome")
  }} className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Cancel</button>
    
  </div>
  
</div>

    

    </div>
    
    
    </>
  )
}

export default UserUpdate