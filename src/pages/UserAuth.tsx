import axios from 'axios';
import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { LoginContext } from '../contexts/LoginContext';

function UserAuth() {
  const navigate = useNavigate();
  const [data, setData] = useState({ uid: "", password: "", name: "", wallet: "", contactNo: "" });
  const [toggle, setToggle] = useState(0);
  // const {curr,setCurr}=useContext(LoginContext);

  const handleLogin = async () => {
    if (data.name == "" || data.password == "") {
      alert("Please enter all the details!!")
      return;
    }
    try {
      const res = await axios.post(import.meta.env.VITE_USER_URL + "/authUser", data);
      if (res.data != "") {

        window.localStorage.setItem("user", JSON.stringify({ uid: res.data.uid, name: res.data.name, wallet: res.data.wallet, contactNo: res.data.contactNo, email: res.data.email }));
        // setCurr({uid:res.data.uid,name:res.data.name,wallet:res.data.wallet,contactNo:res.data.contactNo,email:res.data.email});

        navigate("/UserHome")
      } else {
        alert("Invalid Credentials!!");
      }
    } catch (error) {
      console.log(error);
    }

  }


  const handleRegister = async () => {
    try {
      if (data.name == "" || data.password == "" || data.contactNo == "") {
        alert("Please enter all the details!!")
        return;
      }
      const res = await axios.post(import.meta.env.VITE_USER_URL + "/registerUser", data);
      if (res.data != "") {
        if (res.data == true) {
          alert("User registered Successfully!!")
          setToggle(0)
        } else {
          alert("Error occurred");

        }
      } else {
        alert("Error occurred");
      }
    } catch (error) {
      console.log(error);
    }

  }






  return (
    <>
      <div className='con min-w-[100%] min-h-[100vh] bg-[#EEEEEE] flex flex-col items-center justify-center'>
        <div className="auth min-w-[50rem] min-h-[25rem]  rounded-lg flex justify-center  flex-row">
          <div className="w-[25rem] min-h-[100] bg-[#134B70] text-center rounded-l-xl p-[3rem] flex  items-center flex-col justify-evenly">
            <h1 className='text-[50px]'>Welcome</h1>
            <p className=''>The Indian Tourism Development Corporation (ITDC) Hotel Booking Website is a user-friendly platform designed to enhance the travel experience across India. It allows users to seamlessly browse and book a variety of hotels and accommodations.</p>



          </div>



          {
            toggle == 0 ? <div className="login w-[25rem] min-h-[25rem] bg-[#508C9B] rounded-r-xl flex justify-evenly items-center p-[3rem] flex-col">
              <h1 className='text-[40px] m-1 text-center'>User Login</h1>
              <div className="auth flex items-center flex-col justify-evenly h-[100%] w-[100%]">
                <div>
                  <label className="block mb-2 text-sm font-medium text-[#201E43] dark:text-white">User Name</label>
                  <input type="text" id="name" onChange={(e) => {
                    setData({ ...data, name: e.target.value })
                  }} className=" mb-[1rem] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[18rem] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Please Enter Your Name" required />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-[#201E43] dark:text-white" >Password</label>
                  <input onChange={(e) => {
                    setData({ ...data, password: e.target.value })
                  }} type="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[18rem] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Please Enter Password" required />
                </div>
                <div className='w-[100%] justify-center items-center flex flex-row'>
                  <button type="button" className="text-white w-[40%] bg-[#201E43]  hover:bg-[#0f0f20] font-medium rounded-lg text-sm px-5 py-2.5 text-center m-[10px]  me-2 mb-2" onClick={handleLogin}>Login</button>
                  <button type="button" onClick={() => {
                    setToggle(1);
                  }} className="text-white w-[40%] bg-[#201E43]  hover:bg-[#0f0f20] font-medium rounded-lg text-sm px-5 py-2.5 text-center m-[10px]  me-2 mb-2">Register</button>
                </div>

              </div>


            </div> : <div className="login w-[25rem] min-h-[25rem] bg-[#508C9B] rounded-r-xl flex justify-evenly items-center p-[3rem] flex-col">
              <h1 className='text-[40px] m-1 text-center'>User Sign Up</h1>
              <div className="auth flex items-center flex-col justify-evenly h-[100%] w-[100%]">
                <div>
                  <label className="block mb-2 text-sm font-medium text-[#201E43] dark:text-white">User Name</label>
                  <input type="text" id="name" onChange={(e) => {
                    setData({ ...data, name: e.target.value })
                  }} className=" mb-[1rem] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[18rem] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Please Enter Your Name" required />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-[#201E43] dark:text-white" >Password</label>
                  <input onChange={(e) => {
                    setData({ ...data, password: e.target.value })
                  }} type="password" id="password" className="bg-gray-50 mb-[1rem] border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[18rem] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Please Enter Password" required />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-[#201E43] dark:text-white" >Contact No</label>
                  <input onChange={(e) => {
                    setData({ ...data, contactNo: e.target.value })
                  }} type="tel" id="contactNo" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[18rem] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Please Enter Your Contact No." required />
                </div>

                <div className='w-[100%] justify-center items-center flex flex-row'>
                  <button type="button" className="text-white w-[40%] bg-[#201E43]  hover:bg-[#0f0f20] font-medium rounded-lg text-sm px-5 py-2.5 text-center m-[10px]  me-2 mb-2" onClick={handleRegister}>Submit</button>
                  <button type="button" onClick={() => {
                    setToggle(0);
                  }} className="text-white w-[40%] bg-[#201E43]  hover:bg-[#0f0f20] font-medium rounded-lg text-sm px-5 py-2.5 text-center m-[10px]  me-2 mb-2">Login</button>
                </div>

              </div>


            </div>



          }











        </div>
      </div>


    </>
  )
}

export default UserAuth