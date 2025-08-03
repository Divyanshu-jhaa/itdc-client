import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LoginContext } from '../contexts/LoginContext';

function AdminAuth() {



    const navigate=useNavigate();
    const [data,setData]=useState({aid:"",password:""});
    // const [curr,setCurr]=useState({});
    // useEffect(()=>{
    //   const localStorage=window.localStorage.getItem("user");
    //   if(localStorage!=null){
    //     setCurr(JSON.stringify(localStorage));
    //   }
    // },[])

    
    const handleLogin=async()=>{
        try {
            const res=await axios.post(import.meta.env.VITE_ADMIN_URL+"/authAdmin",data);
            
        
            if(res.data!=""){
                window.localStorage.setItem("user",JSON.stringify({"aid":res.data.aid,"name":res.data.name}));
                // setCurr({aid:res.data.aid,name:res.data.name});
                navigate("/AdminHome")
            }else{
                alert("Invalid Credentials!!");
            }
        } catch (error) {
            console.log(error);
        }

    }

    



  return (
    <>
    <div className='con min-w-[100%] min-h-[100vh] bg-[#EEEEEE] flex flex-col items-center justify-center'>
      <div className="auth min-w-[50rem] min-h-[25rem]  rounded-lg flex justify-center items-center flex-row">
        <div className="w-[25rem] h-[25rem] bg-[#134B70] text-center rounded-l-xl p-[3rem] flex  items-center flex-col justify-between">
          <h1 className='text-[50px]'>Welcome</h1>
          <p className=''>The Indian Tourism Development Corporation (ITDC) Hotel Booking Website is a user-friendly platform designed to enhance the travel experience across India. It allows users to seamlessly browse and book a variety of hotels and accommodations.</p>

    

        </div>

        {/* Admin Login */}

        <div className="w-[25rem] h-[25rem] bg-[#508C9B] rounded-r-xl flex justify-evenly items-center p-[3rem] flex-col">
          <h1 className='text-[40px] m-1 text-center'>Admin Login</h1>
          <div className="auth flex items-center flex-col justify-evenly h-[100%] w-[100%]">
          <div>
            <label  className="block mb-2 text-sm font-medium text-[#201E43] dark:text-white">Admin ID</label>
            <input type="number" id="aid" onChange={(e)=>{
                setData({...data,aid:e.target.value})
            }} className=" mb-[1rem] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[18rem] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Please Enter Your Id" required />
          </div>
          <div>
            <label  className="block mb-2 text-sm font-medium text-[#201E43] dark:text-white" >Password</label>
            <input  onChange={(e)=>{
                setData({...data,password:e.target.value})
            }} type="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[18rem] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Please Enter Password" required />
          </div>
          <div className='w-[100%] justify-center items-center flex flex-row'>
          <button type="button" className="text-white w-[40%] bg-[#201E43]  hover:bg-[#0f0f20] font-medium rounded-lg text-sm px-5 py-2.5 text-center m-[10px]  me-2 mb-2" onClick={handleLogin}>Login</button>
          <button type="button" onClick={()=>{
                navigate("/")
            }} className="text-white w-[40%] bg-[#201E43]  hover:bg-[#0f0f20] font-medium rounded-lg text-sm px-5 py-2.5 text-center m-[10px]  me-2 mb-2">Back</button>
          </div>

          </div>
         

        </div>
      </div>
    </div>

    
    </>
  )
}

export default AdminAuth