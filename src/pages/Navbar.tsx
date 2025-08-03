import React, { useContext, useEffect, useState } from 'react'
import { LoginContext } from '../contexts/LoginContext';
interface curr{
  uid:"",
  aid:"",
  name:"",
  contactNo:"",
  wallet:"",
  email:""
}
function Navbar() {
  const [curr,setCurr]=useState<curr>();
  useEffect(()=>{
    const localStorage=window.localStorage.getItem("user");
    if(localStorage!=null){
      setCurr(JSON.parse(localStorage));
   
    
    }
  },[])
  // console.log(curr)
  return (
    <>
            <nav className="bg-gray-800 text-white py-3 px-4 flex items-center justify-between absolute w-[100%]">
        <a className="font-bold text-xl tracking-tight" href="#">ITDC</a>
        <div className="flex items-center">
            <a className="text-sm px-4 py-2 leading-none rounded-full hover:bg-gray-700" href={curr && (curr.uid!=undefined?"/UserHome":"/AdminHome")}>Home</a>
            <a className="text-sm px-4 py-2 leading-none rounded-full hover:bg-gray-700" href="#">About</a>
            <a className="text-sm px-4 py-2 leading-none rounded-full hover:bg-gray-700" href="/" onClick={()=>{
                window.localStorage.removeItem("user");
            
            }}>Logout</a>
        </div>
    </nav>
    
    
    </>
  )
}

export default Navbar