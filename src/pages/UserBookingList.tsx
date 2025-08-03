import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios';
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
function UserBookingList() {
  const navigate=useNavigate();
  const [bookings,setBookings]=useState<booking[]>(

  )
  const location=useLocation();
  const curr=location.state;

  const fetchBookings=async()=>{
    
    try {
      const res=await axios.get(import.meta.env.VITE_USER_URL+"/getAllBookingByUser/"+curr.uid);
      const currDate=new Date();
      res.data=res.data.filter((x:any)=>{
        return new Date(x.start)>=currDate
      })
      setBookings(res.data);
    } catch (error) {
      console.log(error);
    }
    
  }
  const requestCancellation=async(bid:any)=>{
    try {
      console.log(bid)
      const res=await axios.post(import.meta.env.VITE_USER_URL+"/requestCancellation/"+bid);
      if(res.data==true){
        alert("Cancellation Request Sent to the Admin!");
        navigate("/UserHome")
      }else{
        alert("Some error Occurred!!");
      }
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
    <div className="con flex w-[100%] items-center min-h-[100vh] pt-[3rem] flex-col bg-[#b6e8f5] p-[2rem]">
      <div className="title mb-[10px] flex p-[1rem] w-[100%] text-[#201E43] text-[3rem] justify-center">Active Bookings</div>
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
							Action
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
							{u?.status==1 &&  <button className='btn w-[9rem] bg-red-500 rounded p-[10px]' onClick={(e)=>{
                requestCancellation(u?.bid);
              }}>Request For Cancellation</button>}
              {u?.status==0 &&  <button className='btn text-white w-[9rem] bg-gray-600 rounded p-[10px]' >Waiting For Approval</button>}
              {u?.status==2 &&  <button className='btn text-white w-[9rem] bg-black rounded p-[10px]' >Cancelled</button>}


						</td>
						
					</tr>
							</>
						})
						
					}
					
				</tbody>
			</table>
		</div>
	</div>
	<button className='btn p-[10px] bg-black rounded mt-[1rem]' onClick={()=>{
		navigate("/UserHome")
	}}>Go Back</button>




    </div>

    
    
    </>
  
    
    
   
  )
}

export default UserBookingList