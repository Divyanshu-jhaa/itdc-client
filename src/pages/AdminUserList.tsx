import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
interface User{
	uid:String,
	name:String,
	contactNo:String,
	wallet:Number
}
function AdminUserList() {
	const [users,setUsers]=useState<User[]>([]);
	const navigate=useNavigate();
	const fetchUsers=async()=>{

		try {
			const res=await axios.get(import.meta.env.VITE_ADMIN_URL+"/getAllUsers");
			setUsers(res.data);
		} catch (error) {
			console.log(error);
		}
	}
	const deleteUser=async(uid:number)=>{
        try {
            const res=await axios.delete(import.meta.env.VITE_ADMIN_URL+"/deleteByUserId/"+uid);
            alert("User delete Successfully!!");
			fetchUsers()
        } catch (error) {
        }
    }
	useEffect(()=>{
		fetchUsers();
	},[]);
  
  return (
    <>
          <Navbar/>
    <div className="con flex w-[100%] items-center min-h-[100vh] pt-[3rem] flex-col bg-[#b6e8f5] ">
      <div className="title mb-[1rem] flex p-[2rem] w-[100%] text-[#201E43] text-[3rem] justify-center">Users</div>
      <div className="">

	<div className="  shadow-md rounded-lg bg-[#508C9B] ">
		{/* <div className="p-4 bg-[#134B70]">
			<label  className="sr-only">Search</label>
			<div className="relative mt-1">
				<input type="text" id="table-search" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-80 pl-10 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search for items"/>
        </div>
			</div> */}
			<table className="w-full text-sm text-left text-black dark:text-gray-400 ">
				<thead className="text-xs  uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400 text-black">
					<tr>
				
						<th scope="col" className="px-6 py-3 text-black">
							User ID
						</th>
						<th scope="col" className="px-6 py-3 text-black">
							User Name
						</th>
						<th scope="col" className="px-6 py-3 text-black">
							Contact No.
						</th>
						<th scope="col" className="px-6 py-3 text-black">
							Wallet
						</th>
						<th scope="col" className="px-6 py-3 text-black">
							Bookings
						</th>
						<th scope="col" className="px-6 py-3 text-black">
							Action
						</th>
					</tr>
				</thead>
				<tbody>
					{
						users.map((u)=>{
							return <>
								<tr
						className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
				
						<th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-black whitespace-nowrap">
							{u.uid}
						</th>
						<td className="px-6 py-4 text-black">
							{u.name}
						</td>
						<td className="px-6 py-4 text-black">
							{u.contactNo}
						</td>
						<td className="px-6 py-4 text-black">
							{String(u.wallet)}
						</td>
						<td className="px-6 py-4 text-black">
							<button onClick={()=>{
								navigate("/AdminUserBookingList",{state:{user:u}})
							}} className='btn text-white bg-[#134B70] rounded p-[10px] w-[10rem]'>Get Bookings</button>
						</td>
						<td className="px-6 py-4 text-black">
							<button className='btn text-white bg-red-500 rounded p-[10px] w-[10rem]' onClick={()=>{
								deleteUser(Number(u.uid));
							}}>Delete</button>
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
		navigate("/AdminHome")
	}}>Go Back</button>




    </div>

    
    
    </>
  )
}

export default AdminUserList
