import React, { useContext, useEffect, useState } from 'react'
import Navbar from './Navbar'
import { Navigate, useNavigate } from 'react-router-dom'
import { LoginContext } from '../contexts/LoginContext';
import axios from 'axios';
interface curr{
    uid:"",
    aid:"",
    name:"",
    contactNo:"",
    wallet:"",
    email:""
  }
function UserHome() {
  const navigate=useNavigate();
 
  const [curr,setCurr]=useState<curr>();
  const [b,setB]=useState({
    b1:0,
    b2:0,
  });

  const fetchUser=async()=>{
    const localStorage=window.localStorage.getItem("user");
    if(localStorage==null){
        navigate("/")
        return;
    }
    try {
      const res=await axios.get(import.meta.env.VITE_USER_URL+"/getUserById/"+JSON.parse(localStorage)?.uid);
      setCurr(res.data);
    } catch (error) {
      console.log(error);
    }

  }
  
  const fetchBookings=async()=>{
    const localStorage=window.localStorage.getItem("user");
    if(localStorage==null){
        navigate("/")
        return;
    }
    try {
      const res=await axios.get(import.meta.env.VITE_USER_URL+"/getAllBookingByUser/"+JSON.parse(localStorage)?.uid);
      let t1=0;
      let t2=0;
      const currDate=new Date();
      
      for(let i=0;i<res.data.length;i++){
        const start=new Date(res.data[i].start);
      
        if(res.data[i].status==1 && start>=currDate){
          t1++;
        }else if(res.data[i].status==0 && start>=currDate){
          t2++;
        }
      }
      setB({b1:t1,b2:t2});
    } catch (error) {
      console.log(error);
    }

  }




  useEffect(()=>{
    fetchUser();
    fetchBookings();
   
  },[])
  return (
    <>
    <Navbar/>
  <div className='con flex justify-center  w-[100vw] min-h-[100vh] bg-[#b6e8f5] pt-[4rem]'>
          <div className="section1 flex flex-col justify-center items-center w-[75%] min-h-[100%]  ml-[5px] mr-[5px] mb-[5px]">
              <div className="s11 flex justify-evenly items-center flex-row w-[100%] h-[50%] m-1 ">
                  <div onClick={()=>{
                      navigate("/UserRechargeWallet",{state:curr})
                      
                  }}  className="addHotel flex-col hover:bg-[#183243] transition delay-150  w-[32%] min-h-[100%] bg-[#134B70] flex justify-center items-center  font-extrabold rounded-lg">
                      
                     <img src="money.png" alt="" className="w-[6rem] h-[6rem] rounded-xxl m-[1rem]" />
                     <h2>Recharge Wallet</h2>
                  </div>
                  <div onClick={()=>{
                         navigate("/UserHotelSearch",{state:curr})
                      
                  }}  className="getcus flex-col hover:bg-[#183243]  w-[32%] min-h-[100%]  transition delay-150 bg-[#134B70] flex justify-center items-center font-extrabold rounded-lg">
                          <img src="hotelList.png" alt="" className="w-[5rem] h-[5rem] rounded-xxl m-[1rem]" />
                          <h2>Search For Hotels</h2>
                  </div>
                  <div onClick={()=>{

                      navigate("/UserHotelList",{state:curr})
                      
                  }}  className="getHotels flex-col hover:bg-[#183243]  w-[32%] min-h-[100%]  transition delay-150 bg-[#134B70] flex justify-center items-center font-extrabold rounded-lg">
                          <img src="hotel.png" alt="" className="w-[5rem] h-[5rem] rounded-xxl m-[1rem]" />
                          <h2>Get All Hotels</h2>
                  </div>
              </div>
              <div className="s12 flex justify-evenly items-center flex-row w-[100%] h-[50%] m-1 ">
              <div  onClick={()=>{
                     navigate("/UserBookingList",{state:curr})
                  
              }} className="hotelBooking flex-col hover:bg-[#183243]  w-[32%] min-h-[100%]  transition delay-150 bg-[#134B70] flex justify-center items-center  font-extrabold rounded-lg">
                      
                      <img src="bookingList.png" alt="" className="w-[5rem] h-[5rem] rounded-xxl m-[1rem]" />
                      <h2>Get Hotel Bookings</h2>
                  </div>
                  <div  onClick={()=>{
                         navigate("/UserPastBookings",{state:curr})
                      
                  }} className="userBooking flex-col hover:bg-[#183243] w-[32%] min-h-[100%]  transition delay-150 bg-[#134B70] flex justify-center items-center font-extrabold rounded-lg">
                      <img src="customerBooking.webp" alt="" className="w-[5rem] h-[5rem] rounded-xxl m-[1rem]" />
                      <h2>View Past Bookings</h2>
                  </div>
                  <div  onClick={()=>{
                         navigate("/UserUpdate",{state:curr})
                  }} className="cancelBooking flex-col hover:bg-[#183243]  w-[32%] min-h-[100%] transition delay-150  bg-[#134B70] flex justify-center items-center font-extrabold rounded">
                          <img src="reset.png" alt="" className="w-[5rem] h-[5rem] rounded-xxl m-[1rem]" />
                          <h2>Update Profile Details</h2>
                  </div>

              </div>
              
          </div>
          <div className="section1 flex flex-col justify-evenly items-center w-[25%] min-h-[100%]  mr-[5px] mb-[5px]">
              <div className="s21 w-[100%] min-h-[59%] bg-[#508C9B]  rounded-lg flex flex-col p-[2rem] justify-center items-center">
                  <img src="profileImg.webp" alt="" className='w-[8rem] min-h-[5rem] m-[1rem]'/>
                  <h1 className='font-extrabold text-[20px]'>Account Id : {curr && curr.uid} </h1>
                  <h1 className='font-extrabold text-[20px]'>Name : {curr && curr.name} </h1>
                  <h1 className='font-extrabold text-[20px]'>Wallet : {curr && curr.wallet} </h1>



              </div>
              <div className="s22  w-[100%] min-h-[38%] bg-[#508C9B] rounded-lg p-[2rem] flex items-center justify-evenly font-bold flex-col">
                  <div className='w-[100%] flex-row justify-between items-center'>
                  <span>Total Acitve Bookings: {b.b1}</span>
                  </div>
                  <div className='w-[100%] flex-row justify-between items-center'>
                  <span>Reqest for Cacellation: {b.b2}</span>
                  </div>



              </div>

              
          </div>


  </div>

  

  
  
  </>
  )
}

export default UserHome