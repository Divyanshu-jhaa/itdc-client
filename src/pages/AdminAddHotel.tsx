import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
function AdminAddHotel() {
  const navigate=useNavigate();
  function getBase64(file:any) {
    return new Promise((resolve,reject)=>{
        var reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = function () {
        resolve(reader.result)
      };
      reader.onerror = function (error) {
        reject(error)
      };

    })
  }
  const [hotel,setHotel]=useState({
    name:"",
    totalRooms:"",
    email:"",
    contactNo:"",
    area:"",
    city:"",
    state:"",
    code:"",
    price:"",
    img:"",
    description:""
  });
  const handleChange=(e:any)=>{
    setHotel({...hotel,[e.target.id]:e.target.value});
  }

  const handleSubmit=async()=>{

    if(hotel.name=="" || hotel.area=="" || hotel.totalRooms=="" || hotel.email=="" || hotel.contactNo=="" 
      || hotel.city=="" || hotel.state=="" || hotel.code=="" || hotel.price=="" || hotel.description==""
    ){
      alert("Please Enter All Details!!");
      return;
    }
  
    // const fileInput = document.getElementById('img') as HTMLInputElement;
    // const file = fileInput.files?.[0];
    // const img=await getBase64(file);
    
    const data={
      ...hotel,
      address: hotel.name +" "+hotel.area+" "+hotel.city+" "+hotel.state+" "+hotel.code,
    }
 

    try {
     
      const res=await axios.post(import.meta.env.VITE_ADMIN_URL+"/addHotel",data);
      if(res.data!=""){
        alert("Hotel Registered Successfully!!");
      }else{
        alert("Some error Occurred")
      }
      
    } catch (error) {
      console.log(error);
    }

  }
  return (
    <>
    <Navbar/>
    



<div className="flex items-center justify-center p-[4rem]  bg-[#b6e8f5] ">
  
    <div className="mx-auto w-full max-w-[550px] bg-white bg-[#b6e8f5]">
        <div className='bg-[#b6e8f5]'>
            <div className="mb-5">
                <label className="mb-3 block text-base font-medium text-[#07074D]">
                    Hotel Name
                </label>
                <input type="text" name="name" id="name" placeholder="Enter Hotel Name" onChange={handleChange}
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>
            <div className="mb-5">
                <label  className="mb-3 block text-base font-medium text-[#07074D]">
                    Phone Number
                </label>
                <input type="text" name="contactNo" id="contactNo" placeholder="Enter your phone number"  onChange={handleChange}
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>
            <div className="mb-5">
                <label  className="mb-3 block text-base font-medium text-[#07074D]">
                    Email Address
                </label>
                <input type="email" name="email" id="email" placeholder="Enter your email" onChange={handleChange}
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>
            <div className="-mx-3 flex flex-wrap">
                <div className="w-full px-3 sm:w-1/2">
                    <div className="mb-5">
                        <label className="mb-3 block text-base font-medium text-[#07074D]">
                            Cost / Night
                        </label>
                        <input  name="number" id="price" placeholder='Enter Cost Per Night' onChange={handleChange}
                            className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                    </div>
                </div>
                <div className="w-full px-3 sm:w-1/2">
                    <div className="mb-5">
                        <label className="mb-3 block text-base font-medium text-[#07074D]">
                            Total Rooms
                        </label>
                        <input type="number" name="totalRooms" id="totalRooms" placeholder='Enter Total Rooms ' onChange={handleChange}
                            className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                    </div>
                </div>
            </div>

            <div className="mb-5 pt-3">
                <label className="mb-5 block text-base font-semibold text-[#07074D] sm:text-xl">
                    Address Details
                </label>
                <div className="-mx-3 flex flex-wrap">
                    <div className="w-full px-3 sm:w-1/2">
                        <div className="mb-5">
                            <input type="text" name="area" id="area" placeholder="Enter area" onChange={handleChange}
                                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                        </div>
                    </div>
                    <div className="w-full px-3 sm:w-1/2">
                        <div className="mb-5">
                            <input type="text" name="city" id="city" placeholder="Enter city" onChange={handleChange}
                                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                        </div>
                    </div>
                    <div className="w-full px-3 sm:w-1/2">
                        <div className="mb-5">
                            <input type="text" name="state" id="state" placeholder="Enter state" onChange={handleChange}
                                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                        </div>
                    </div>
                    <div className="w-full px-3 sm:w-1/2">
                        <div className="mb-5">
                            <input type="text" name="code" id="code" placeholder="Post Code" onChange={handleChange}
                                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="mb-5">
                        <label className="mb-3 block text-base font-medium text-[#07074D]">
                            Image URL
                        </label>
                        <input type="text" name="img" id="img" placeholder='Enter Image URL ' onChange={handleChange}
                            className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                    </div>
                    <div className="mb-5">
                        <label className="mb-3 block text-base font-medium text-[#07074D]">
                            Hotel Description
                        </label>
                        <textarea  name="description" id="description" placeholder='Enter Hotel Description ' onChange={handleChange}
                            className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
                    </div>

            <div>
              
                <button onClick={handleSubmit}
                    className="mb-[1rem] hover:shadow-form w-full rounded-md bg-[#201E43] py-3 px-8 text-center text-base font-semibold text-white outline-none">
                    Register Hotel
                </button>
                <button onClick={()=>{
                  navigate("/AdminHome")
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

export default AdminAddHotel