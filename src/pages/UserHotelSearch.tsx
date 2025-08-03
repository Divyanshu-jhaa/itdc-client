import axios from 'axios';
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
interface Hotels{
  hid:string,
  name:string,
  img:string,
  contactNo:string,
  description:string,
  email:string,
  totalRooms:Number,
  address:string,
  price:Number
}
function UserHotelSearch() {
  const [hotels,setHotels]=useState<Hotels[]>();
  const [data,setData]=useState({
    address:"",
    start:"",
    end:"",
    rooms:"",
    name:""
  })
  const location=useLocation();
  const curr=location.state;
  const navigate=useNavigate();
  const handleSearch=async()=>{
    const date1=new Date(data.start)
    const date2=new Date(data.end)
    const currDate=new Date();      
               
    if(date2<date1){
      alert("Please enter valid check In and CheckOut date!!")
      return;
    }else if(currDate>date1){
      alert("Booking cannot be in the Past!!");
      return;
    }

    const address=data.name.replace(" ","+")+"+"+data.address.replace(" ","+");
    console.log(address);
    try {
      const res=await axios.get(import.meta.env.VITE_USER_URL+"/searchHotels/"+address+"/"+data.start+"/"+data.end+"/"+data.rooms);
      console.log(res.data);
      setHotels(res.data);
    } catch (error) {
      
    }
  }
  const handleChange=(e:any)=>{
    setData({...data,[e.target.id]:e.target.value});
  }
  
  return (
    <>
     <Navbar/>
    <div className="con flex w-[100%] min-h-[100vh] pt-[3rem] items-center bg-[#b6e8f5] flex-col">
    <div className="w-full max-w-4xl p-8 bg-white shadow-lg rounded-lg m-[2rem]">
    <h1 className="text-2xl font-bold mb-6 text-gray-800">Search For Hotels</h1>
    <div className="space-y-4">
   
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
            <div>
                <label htmlFor="hotel-name" className="block text-gray-700 font-medium">Hotel Name</label>
                <input type="text" id="name" onChange={handleChange} name="hotel_name" className="text-black mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" required />
            </div>

          
            <div>
                <label htmlFor="address" className="block text-gray-700 font-medium">Address</label>
                <input type="text" id="address" onChange={handleChange} name="address" className="text-black mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" required />
            </div>

     
            <div>
                <label htmlFor="rooms-to-book" className="block text-gray-700 font-medium">Rooms to Book</label>
                <input type="number" id="rooms" onChange={handleChange} name="rooms_to_book" className="text-black mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" required />
            </div>
        </div>

    
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    
            <div>
                <label htmlFor="check-in-date" className="block text-gray-700 font-medium">Check-in Date</label>
                <input type="date" id="start" onChange={handleChange} name="check_in_date" className="text-black mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" required />
            </div>

          
            <div>
                <label htmlFor="check-out-date" className="block text-gray-700 font-medium">Check-out Date</label>
                <input type="date" id="end" onChange={handleChange} name="check_out_date" className="text-black mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" required />
            </div>
        </div>

       
        <div className="flex w-[100%] justify-center items-center" >
            <button onClick={handleSearch}  className="w-[6rem] px-4 py-2 bg-[#134B70]  text-white font-semibold rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Search</button>
            <button onClick={()=>{
              navigate("/UserHome")
            }}  className="ml-[1rem] w-[6rem] m px-4 py-2 bg-[#134B70]  text-white font-semibold rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Back</button>
        </div>
    </div>
</div>
{
  hotels?.length!=0? <div className="grid grid-cols-3 gap-3 grid-flow-row- p-[1rem] ">

  {
    hotels?.map((h)=>{
      console.log(h.img)
      return(
        <>


         {/* hotel card */}
              <div className="relative flex max-w-[26rem] flex-col rounded-xl bg-white bg-clip-border text-black shadow-lg">
                <div
                  className="w-[90%] h-[15rem]  mx-4 mt-4 overflow-hidden text-black shadow-lg rounded-xl bg-blue-gray-500 bg-clip-border shadow-blue-gray-500/40">
                  <img
                    src={h.img} className='w-[100%] h-[100%]' 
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
                      {h.name}
                    </h5>
                    <h5 className="block font-sans text-xl antialiased font-medium leading-snug tracking-normal text-black">
                      {String(h.price)}/-
                    </h5>
                    
                  </div>
                  <p className="block font-sans text-base antialiased font-light leading-relaxed text-black">
                    {h.description}
                  </p>
                  <span className='block font-sans text-base antialiased font-light leading-relaxed text-black'>
                    Contact No : {h.contactNo}
                  </span>
                  <span className='block font-sans text-base antialiased font-light leading-relaxed text-black'>
                    Email : {h.email}
                  </span>
                  <span className='block font-sans text-base antialiased font-light leading-relaxed text-black'>
                    Address : {h.address}
                  </span>
                  
                </div>
                <div className="p-6 pt-3">
                  <button onClick={()=>{
                    navigate("/UserBook",{state:{hotel:h,curr}})
                    
                  }}
                    className="block w-full select-none rounded-lg bg-red-700 py-3.5 px-7 text-center align-middle font-sans text-sm font-bold uppercase text-white shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                    type="button">
                      Book Now
                  </button>
                </div>
              </div> 

        </>
      )

    })
  }






</div>
:<></>



}

      
      
    </div>
    
    
    </>
  )
}

export default UserHotelSearch