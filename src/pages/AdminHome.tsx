import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { LoginContext } from '../contexts/LoginContext';
import axios from 'axios';
interface curr {
  uid: "",
  aid: "",
  name: "",
  contactNo: "",
  wallet: "",
  email: ""
}
interface Hotel {
  hid: string,
  name: string,
  img: string,
  contactNo: string,
  description: string,
  email: string,
  totalRooms: Number,
  address: string,
  price: Number
}
function AdminHome() {
  const navigate = useNavigate();
  // let currAdmin={aid:"",name:""};
  const [users, setUsers] = useState([])
  const [hotels, setHotels] = useState([]);
  const fetchHotels = async () => {
    try {

      const res = await axios.get(import.meta.env.VITE_ADMIN_URL + "/getAllHotels");
      setHotels(res.data);
    } catch (error) {
      console.log(error);
    }
  }
  const fetchUsers = async () => {

    try {
      const res = await axios.get(import.meta.env.VITE_ADMIN_URL + "/getAllUsers");
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  }



  const [curr, setCurr] = useState<curr>();
  const fetchUser = async (aid: number) => {
    try {
      const res = await axios.get(import.meta.env.VITE_ADMIN_URL + "/getAdminById/" + aid)
      setCurr(res.data);
    } catch (error) {

    }
  }
  useEffect(() => {
    const localStorage = window.localStorage.getItem("user");
    if (localStorage != null) {

      fetchUser(JSON.parse(localStorage).aid);
      fetchUsers();
      fetchHotels();
    } else {
      navigate("/")
    }
  }, [])
  return (
    <>
      <Navbar />
      <div className='con flex justify-center  w-[100vw] min-h-[100vh] bg-[#b6e8f5] pt-[4rem]'>
        <div className="section1 flex flex-col justify-center items-center w-[75%] min-h-[100%]  ml-[5px] mr-[5px] mb-[5px]">
          <div className="s11 flex justify-evenly items-center flex-row w-[100%] h-[50%] m-1 ">
            <div onClick={() => {
              navigate("/AdminAddHotel")

            }} className="addHotel flex-col hover:bg-[#183243] transition delay-150  w-[32%] min-h-[100%] bg-[#134B70] flex justify-center items-center  font-extrabold rounded-lg">

              <img src="hotel.png" alt="" className="w-[5rem] h-[5rem] rounded-xxl m-[1rem]" />
              <h2>Add Hotel</h2>
            </div>
            <div onClick={() => {
              navigate("/AdminUserList")

            }} className="getcus flex-col hover:bg-[#183243]  w-[32%] min-h-[100%]  transition delay-150 bg-[#134B70] flex justify-center items-center font-extrabold rounded-lg">
              <img src="user.png" alt="" className="w-[5rem] h-[5rem] rounded-xxl m-[1rem]" />
              <h2>Get All Users</h2>
            </div>
            <div onClick={() => {

              navigate("/AdminHotelList")

            }} className="getHotels flex-col hover:bg-[#183243]  w-[32%] min-h-[100%]  transition delay-150 bg-[#134B70] flex justify-center items-center font-extrabold rounded-lg">
              <img src="hotelList.png" alt="" className="w-[5rem] h-[5rem] rounded-xxl m-[1rem]" />
              <h2>Get All Hotels</h2>
            </div>
          </div>
          <div className="s12 flex justify-evenly items-center flex-row w-[100%] h-[50%] m-1 ">
            <div onClick={() => {
              navigate("/AdminHotelBookings")

            }} className="hotelBooking flex-col hover:bg-[#183243]  w-[32%] min-h-[100%]  transition delay-150 bg-[#134B70] flex justify-center items-center  font-extrabold rounded-lg">

              <img src="bookingList.png" alt="" className="w-[5rem] h-[5rem] rounded-xxl m-[1rem]" />
              <h2>Get Hotel Bookings</h2>
            </div>
            <div onClick={() => {
              navigate("/AdminUpdate", { state: curr })

            }} className="userBooking flex-col hover:bg-[#183243] w-[32%] min-h-[100%]  transition delay-150 bg-[#134B70] flex justify-center items-center font-extrabold rounded-lg">
              <img src="reset.png" alt="" className="w-[5rem] h-[5rem] rounded-xxl m-[1rem]" />
              <h2>Update Profile </h2>
            </div>
            <div onClick={() => {
              navigate("/AdminCancelBooking")
            }} className="cancelBooking flex-col hover:bg-[#183243]  w-[32%] min-h-[100%] transition delay-150  bg-[#134B70] flex justify-center items-center font-extrabold rounded">
              <img src="cancelBooking.png" alt="" className="w-[5rem] h-[5rem] rounded-xxl m-[1rem]" />
              <h2>Cancel Booking</h2>
            </div>

          </div>

        </div>
        <div className="section1 flex flex-col justify-evenly items-center w-[25%] min-h-[100%]  mr-[5px] mb-[5px]">
          <div className="s21 w-[100%] min-h-[59%] bg-[#508C9B]  rounded-lg flex flex-col p-[2rem] justify-center items-center">
            <img src="profileImg.webp" alt="" className='w-[8rem] min-h-[5rem] m-[1rem]' />
            <h1 className='font-extrabold text-[20px]'>Account Id : {curr && curr.aid} </h1>
            <h1 className='font-extrabold text-[20px]'>Name : {curr && curr.name} </h1>




          </div>
          <div className="s22  w-[100%] min-h-[38%] flex items-center justify-center  bg-[#508C9B] rounded-lg flex-col p-[1rem]">
            <div className='w-[100%] flex  items-center  justify-center text-[2rem]'>
              <span>Total Hotels: {hotels.length}</span>
            </div>
            <div className='w-[100%] flex  items-center  justify-center text-[2rem]'>
              <span>Total Users: {users.length} </span>
            </div>

          </div>


        </div>


      </div>





    </>
  )
}

export default AdminHome