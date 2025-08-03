import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
interface hotel{
  name:"",
  totalRooms:"",
  email:"",
  contactNo:"",
  area:"",
  city:"",
  state:"",
  code:"",
  price:"",
  description:""
}
interface user{
  uid:"",
  name:"",
  contactNo:"",
  email:""
}

interface booking{
  start:string,
  end:string,
  price:number,
  status:1,
  user:user,
  hotel:hotel;
}
function UserBook() {
  const [available,setAvailable]=useState(0);
 

  useEffect(()=>{
    const localStorage=window.localStorage.getItem("user");
    if(localStorage==null){
   
        navigate("/")
    }
  },[])
  const navigate=useNavigate();
  const [booking,setBooking]=useState({ start:"",
    numRooms:0,
  end:"",
  price:0,
  status:1,
  user:"",
  hotel:""});
  const location=useLocation();
  const {hotel,curr}=location.state;
  const getAvailable=async()=>{
    try {
      const res=await axios.get(import.meta.env.VITE_USER_URL+"/getAvailableRoomsByHotel/"+hotel.hid+"/"+booking.start+"/"+booking.end);
      if(res.data>=0){
        setAvailable(res.data);
      }
    } catch (error) {
      console.log(error)
    }
  }
  const handleChange=(e:any)=>{
    setBooking({...booking,[e.target.id]:e.target.value});
    console.log(booking)
  }
  const handleSubmit=async()=>{
    if(booking.end=="" || booking.start=="" ){
      alert("Please enter All The Details!!")
      return;
    }
    if(booking.numRooms<0){
      alert("Rooms cannot be negative!!");
      return;
    }
    const date1=new Date(booking.start)
    const date2=new Date(booking.end)
    const currDate=new Date();                         
   
    if(date2<date1){
      alert("Please enter valid check In and CheckOut date!!")
      return;
    }else if(currDate>date1){
      alert("Booking cannot be in the Past!!");
      return;
    }
    try {
      const res=await axios.post(import.meta.env.VITE_USER_URL+"/addBooking",{...booking,user:curr,hotel:hotel});
      alert(res.data);
    } catch (error) {
      console.log(error);
      alert("Some error Occurred!!");
    }
  }

 
  useEffect(()=>{
    if(booking.start!="" && booking.end!="" && booking.numRooms>=0){
      const date1=new Date(booking.start)
      const date2=new Date(booking.end)                     
      if(date2>=date1){

      
        var diff = Math.abs(date1.getTime() - date2.getTime());
        var diffDays = Math.ceil(diff / (1000 * 3600 * 24))+1; 
        console.log(diff,diffDays);
    
        const totalPrice=Number(booking.numRooms)*Number(hotel?.price)*diffDays;
        setBooking({...booking,price:totalPrice});
        getAvailable()
      }else{
        setBooking({...booking,price:0});
        setAvailable(0)

      }
      

  }
  },[booking.start,booking.end,booking.numRooms])

  return (
    <>
     <Navbar/>
    <div className="con w-[100%] min-h-[100vh] flex  pt-[5rem] pb-[5rem] bg-[#b6e8f5] flex-row justify-evenly">


       {/* hotel card */}
       <div className=" flex max-w-[26rem] flex-col rounded-xl bg-white bg-clip-border text-black shadow-lg">
                      <div
                        className="w-[90%] h-[15rem]  mx-4 mt-4 overflow-hidden text-black shadow-lg rounded-xl bg-blue-gray-500 bg-clip-border shadow-blue-gray-500/40">
                        <img
                          src={hotel.img} className='w-[100%] h-[100%]' 
                          alt="ui/ux review check" />
                        {/* <div
                          className="absolute inset-0 w-full h-full to-bg-black-10 bg-gradient-to-tr from-transparent via-transparent to-black/60">
                        </div> */}
                        {/* <button
                          className="!absolute  top-4 right-4 h-8 max-h-[32px] w-8 max-w-[32px] select-none rounded-full text-center align-middle font-sans text-xs font-medium uppercase text-red-500 transition-all hover:bg-red-500/10 active:bg-red-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                          type="button">
                        
                        </button> */}
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3 w-[100%]">
                          <h5 className="block font-sans text-xl antialiased font-medium leading-snug tracking-normal text-black">
                            {hotel.name}
                          </h5>
                          <h5 className="block font-sans text-xl antialiased font-medium leading-snug tracking-normal text-black">
                            {String(hotel.price)}/-
                          </h5>
                          
                        </div>
                        <p className="block font-sans text-base antialiased font-light leading-relaxed text-black">
                          {hotel.description}
                        </p>
                        <span className='block font-sans text-base antialiased font-light leading-relaxed text-black'>
                          Contact No : {hotel.contactNo}
                        </span>
                        <span className='block font-sans text-base antialiased font-light leading-relaxed text-black'>
                          Email : {hotel.email}
                        </span>
                        <span className='block font-sans text-base antialiased font-light leading-relaxed text-black'>
                          Address : {hotel.address}
                        </span>
                        
                      </div>
                     
                    </div> 























      
      

      <div className=" w-full max-w-[550px] ">
        <div className='bg-[#b6e8f5]'>
            <div className="mb-5">
                <label className="mb-3 block text-base font-medium text-[#07074D]">
                    User Name
                </label>
                <input type="text" name="name" id="name" placeholder="Enter Hotel Name" value={curr?.name}
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>
            <div className="mb-5">
                <label  className="mb-3 block text-base font-medium text-[#07074D]">
                    Phone Number
                </label>
                <input type="text" name="contactNo" id="contactNo" placeholder="Enter your phone number"  value={curr?.contactNo}
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>

              
            <div className="-mx-3 flex flex-wrap">
                <div className="w-full px-3 sm:w-1/2">
                    <div className="mb-5">
                        <label className="mb-3 block text-base font-medium text-[#07074D]">
                            Check In 
                        </label>
                        <input  name="start" id="start"  onChange={handleChange} type='date'
                            className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                    </div>
                </div>
                <div className="w-full px-3 sm:w-1/2">
                    <div className="mb-5">
                        <label className="mb-3 block text-base font-medium text-[#07074D]">
                            Check out
                        </label>
                        <input type="date" name="end" id="end"   onChange={handleChange}
                            className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                    </div>
                </div>
                <div className="w-[100%] flex justify-between items-center mt-[2rem] mb-[2rem]">
                    <span className='text-black text-[25px] font-bold'>Available Rooms:</span>
                    <span className='text-black text-[25px]'>{!(booking.start=="" || booking.end=="")?available:<p className='text-[15px] text-black w-[9rem]'>Please enter the check-in and check-out dates!</p>} </span>
                </div>
               
                
            </div>
            
            




         
            <div className="-mx-3 flex flex-wrap">
                <div className="w-full px-3 sm:w-1/2">
                    <div className="mb-5">
                        <label className="mb-3 block text-base font-medium text-[#07074D]">
                            Cost / Night
                        </label>
                        <input  name="number" id="price" placeholder='Enter Cost Per Night' value={hotel.price}
                            className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                    </div>
                </div>
                <div className="w-full px-3 sm:w-1/2">
                    <div className="mb-5">
                        <label className="mb-3 block text-base font-medium text-[#07074D]">
                            Number of Rooms to Book
                        </label>
                        <input type="number" name="totalRooms" id="totalRooms" placeholder='Enter number of Rooms ' onChange={(e)=>{
                          setBooking({...booking,numRooms:Number(e.target.value)})
                        }}
                            className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                    </div>
                </div>
                <div className="w-[100%] flex justify-between items-center m-[1rem] ">
                    <span className='text-black text-[25px] font-bold'>Total Price</span>
                    <span className='text-black text-[25px]'>&#8377; {booking.price} /-</span>
                </div>
            
            </div>

        

          
          

            <div>
              
                <button onClick={handleSubmit}
                    className="mb-[1rem] hover:shadow-form w-full rounded-md bg-[#201E43] py-3 px-8 text-center text-base font-semibold text-white outline-none">
                   Book 
                </button>
                <button onClick={()=>{
                  navigate("/UserHome")
                }}
                    className="hover:shadow-form w-full rounded-md bg-[#201E43] py-3 px-8 text-center text-base font-semibold text-white outline-none">
                    Go Back
                </button>
            </div>
        </div>
    </div>
























    </div>
    
    
    </>
  )
}

export default UserBook