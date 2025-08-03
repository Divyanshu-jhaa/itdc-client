import React from 'react'
import { useNavigate } from 'react-router-dom'

function Auth() :any{

  const navigate=useNavigate();
  

  return (
    <>
    <div className='con min-w-[100%] min-h-[100vh] bg-[#EEEEEE] flex flex-col items-center justify-center'>
      <div className="auth min-w-[50rem] min-h-[25rem]  rounded-lg flex justify-center items-center flex-row">
        <div className="w-[25rem] h-[25rem] bg-[#134B70] text-center rounded-l-xl p-[3rem] flex  items-center flex-col justify-between">
          <h1 className='text-[50px]'>Welcome</h1>
          <p className=''>The Indian Tourism Development Corporation (ITDC) Hotel Booking Website is a user-friendly platform designed to enhance the travel experience across India. It allows users to seamlessly browse and book a variety of hotels and accommodations.</p>

    

        </div>
        <div className="w-[25rem] h-[25rem] bg-[#508C9B] rounded-r-xl flex justify-between items-center p-[3rem] flex-col">
          <h1 className='text-[50px] m-1'>Login As?</h1>
          <div className='width-[100%] flex justify-center items-center flex-col'>
          <button type="button" onClick={()=>{
            navigate("/AdminAuth")
          }} className="w-[13rem] h-[4rem] text-white bg-gradient-to-r bg-[#201E43]  hover:bg-[#0f0f20]   font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Admin</button>
          <button type="button" onClick={()=>{
            navigate("/UserAuth")
          }} className="w-[13rem] h-[4rem] text-white bg-gradient-to-r bg-[#201E43]  hover:bg-[#0f0f20]   font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Customer</button>

          </div>

        </div>
     






      </div>
    </div>

    
    </>
  )
}

export default Auth