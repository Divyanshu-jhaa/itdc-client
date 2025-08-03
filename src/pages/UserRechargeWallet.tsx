import React, { useContext, useEffect, useState } from 'react'
import Navbar from './Navbar'
import { LoginContext } from '../contexts/LoginContext';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
interface curr{
  uid:"",
  aid:"",
  name:"",
  contactNo:"",
  wallet:"",
  email:""
}
function UserRechargeWallet() {
  const navigate=useNavigate();
  const [amt,setAmt]=useState(0);
  const location=useLocation();
  const curr=location.state;
  useEffect(()=>{
    const localStorage=window.localStorage.getItem("user");
    if(localStorage==null){
        navigate("/")
    }
  },[])
  const handleAdd=async()=>{
    try {
      if(amt<0){
        alert("Amount cannot be Negative!!");
        return;
      }
      const res=await axios.get(import.meta.env.VITE_USER_URL+"/addMoney/"+(curr && curr.uid)+"/"+amt);
      if(res.data!="" && res.data!=-1){
        
        // window.localStorage.setItem("user",JSON.stringify({...curr,wallet:res.data}));
        setAmt(0);
        alert('Amount Added Successfully!!');
      }else{
        alert("Some error occurred")
      }
    } catch (error) {
      alert("Some error occurred")
      console.log(error);
    }
  }
  return (
    <>
    <Navbar></Navbar>
   <div className="con flex w-[100%] min-h-[100vh] justify-center items-center bg-[#b6e8f5]">
   <div className="w-full max-w-xs">
  <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
    <div className="mb-4">
      <label className="block text-gray-700 text-sm font-bold mb-2">
        Amount
      </label>
      <input  onChange={(e)=>{
        setAmt(Number(e.target.value))
      
      }}  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="number" placeholder="Enter the Amount" min={0} required/>
    </div>

    <div className="flex items-center justify-center flex-row">
      <button onClick={handleAdd} className="bg-[#201E43]  w-[7rem] hover:bg-[#0f0f20] text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="button">
          Add
      </button>
      <button onClick={()=>{
        navigate("/userHome")
      }} className="bg-[#201E43] ml-[1rem] hover:bg-[#0f0f20] w-[7rem] text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="button">
          Cancel
      </button>
   
    </div>
  </div>
</div>



   </div>
    
    
    
    
    </>
  )
}

export default UserRechargeWallet