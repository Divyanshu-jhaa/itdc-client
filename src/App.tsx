import { useEffect, useState } from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Auth from './pages/Auth'
import AdminAuth from './pages/AdminAuth'
import UserAuth from './pages/UserAuth'
import AdminHome from "./pages/AdminHome";
import UserHome from './pages/UserHome'
import AdminAddHotel from './pages/AdminAddHotel'
import AdminUserList from './pages/AdminUserList'
import AdminBookingList from './pages/AdminBookingList'
import AdminCancelBooking from './pages/AdminCancelBooking'

import AdminHotelList from './pages/AdminHotelList'
import UserRechargeWallet from './pages/UserRechargeWallet'
import UserHotelList from './pages/UserHotelList'
import UserBook from './pages/UserBook'
import UserBookingList from './pages/UserBookingList'
import UserPastBookings from './pages/UserPastBookings'
import UserHotelSearch from './pages/UserHotelSearch'
import UserUpdate from './pages/UserUpdate'
import AdminHotelBookings from './pages/AdminHotelBookings'
import AdminHotelBookingList from './pages/AdminHotelBookingList'
import AdminUpdate from './pages/AdminUpdate'
import AdminUserBookingList from './pages/AdminUserBookingList'
import { LoginContext } from './contexts/LoginContext'


function App() :any{

  // const [curr,setCurr]=useState<curr>();  
  // const localStorage=window.localStorage.getItem("user");
  // useEffect(()=>{
  //   if(localStorage!=null){
    
  //       setCurr(JSON.parse(localStorage));
      
  //   }
  // },[])
  return (
    <>
   
    <BrowserRouter>
		<Routes>
			<Route path="/" element={<Auth />} />
      <Route path="/AdminAuth" element={<AdminAuth/>} />
      <Route path="/UserAuth" element={<UserAuth/>} />
      <Route path="/AdminHome" element={<AdminHome/>} />
      <Route path="/UserHome" element={<UserHome/>} />

      <Route path="/AdminAddHotel" element={<AdminAddHotel/>} />

      <Route path="/AdminUserList" element={<AdminUserList/>} />

      <Route path="/AdminBookingList" element={<AdminBookingList/>} />

      <Route path="/AdminCancelBooking" element={<AdminCancelBooking/>} />

    
      <Route path="/AdminHotelList" element={<AdminHotelList/>} />
      <Route path="/UserRechargeWallet" element={<UserRechargeWallet/>} />
      <Route path="/UserHotelList" element={<UserHotelList/>} />
      <Route path="/UserBook" element={<UserBook/>} />
      <Route path="/UserBookingList" element={<UserBookingList/>} />
      <Route path="/UserPastBookings" element={<UserPastBookings/>} />
      <Route path="/UserHotelSearch" element={<UserHotelSearch/>} />
      <Route path="/UserUpdate" element={<UserUpdate/>} />
      <Route path="/AdminHotelBookings" element={<AdminHotelBookings/>} />
      <Route path="/AdminHotelBookingList" element={<AdminHotelBookingList/>} />
      <Route path="/AdminUserBookingList" element={<AdminUserBookingList/>} />
      <Route path="/AdminUpdate" element={<AdminUpdate/>} />
      

		</Routes>
	</BrowserRouter>

     
    </>
  )
}

export default App
