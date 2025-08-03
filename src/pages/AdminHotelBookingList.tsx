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
    bid:string,
    start:string,
    end:string,
    price:number,
    status:number,
    user:user,
    hotel:hotel,
    numRooms:number
  
  }
function AdminHotelBookingList() {
    const navigate=useNavigate();
    const [bookings,setBookings]=useState<booking[]>()
       const location=useLocation();
       const {hotel}=location.state;
   
  
  
    const fetchBookings=async()=>{
        console.log(hotel)
        console.log(hotel.hid)
        console.log(hotel.name)
    
      try {
        const res=await axios.get(import.meta.env.VITE_ADMIN_URL+"/getBookingByHotel/"+hotel.hid);
      
        setBookings(res.data);
      } catch (error) {
        console.log(error);
      }
      
    }
    useEffect(()=>{
        fetchBookings();
    },[])
  return (
    <>
    <Navbar/>
    <div className="con flex w-[100%] min-h-[100vh] flex-col p-[2rem] pt-[3rem] items-center">
    <div className="title mb-[10px] flex p-[1rem] w-[100%] text-[#201E43] text-[3rem] justify-center">{hotel?.name}</div>
      <div className="">

	<div className=" shadow-md bg-[#508C9B] ">
		{/* <div className="p-4 bg-[#134B70]">
			<label  className="sr-only">Search</label>
			<div className="relative mt-1">
				<input type="text" id="table-search" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-80 pl-10 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search for items"/>
        </div>
			</div> */}
			<table className=" text-sm text-left text-black dark:text-gray-400 ">
				<thead className="text-xs  uppercase bg-[#134B70] dark:text-gray-400 text-black">
					<tr>
				
						<th scope="col" className="px-6 py-3 text-white">
							Booking Id
						</th>
					
						<th scope="col" className="px-6 py-3 text-white">
							Hotel Name
						</th>
            <th scope="col" className="px-6 py-3 text-white">
							Check In Date
						</th>
            <th scope="col" className="px-6 py-3 text-white">
							Check Out Date
						</th>
            <th scope="col" className="px-6 py-3 text-white">
							Rooms Booked
						</th>
            <th scope="col" className="px-6 py-3 text-white">
							Cost / Night
						</th>
            <th scope="col" className="px-6 py-3 text-white">
							Total Cost
						</th>
						<th scope="col" className="px-6 py-3 text-white">
							Status
						</th>
					</tr>
				</thead>
				<tbody>
					{
						bookings?.map((u)=>{
              
							return <>
								<tr
						className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
				
						<th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-black whitespace-nowrap">
							{u?.bid}
						</th>
					
						<td className="px-6 py-4 text-black">
							{u?.hotel?.name}
						</td>
            <td className="px-6 py-4 text-black">
							{u?.start}
						</td>
            <td className="px-6 py-4 text-black">
							{u?.end}
						</td>
            <td className="px-6 py-4 text-black">
							{u?.numRooms}
						</td>
            <td className="px-6 py-4 text-black">
							{u?.hotel?.price}
						</td>
            <td className="px-6 py-4 text-black">
							{u?.price}
						</td>
						<td className="px-6 py-4 text-black">
							{u?.status==1 &&  <div className='btn w-[9rem] text-[green] rounded p-[10px] font-bold'>Confirmed</div>}
              {u?.status==0 &&  <div className='btn w-[9rem]  text-red-600 rounded p-[10px] font-bold' >Requested for Cancellation</div>}
              {u?.status==2 &&  <div className='btn w-[9rem] text-gray-600 rounded p-[10px] font-bold' >Cancelled</div>}


						</td>
						
					</tr>
							</>
						})
						
					}
					
				</tbody>
			</table>
		</div>
	</div>
	<button className='btn p-[10px] bg-black rounded mt-[1rem] w-[7rem]' onClick={()=>{
		navigate("/AdminHotelBookings")
	}}>Go Back</button>


    </div>


    
    
    
    </>
  )
}

export default AdminHotelBookingList