import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
interface Hotels {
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
function AdminHotelList() {
  const [hotels, setHotels] = useState<Hotels[]>([]);
  const navigate = useNavigate()
  const fetchHotels = async () => {
    try {

      const res = await axios.get(import.meta.env.VITE_ADMIN_URL + "/getAllHotels");
      setHotels(res.data);
    } catch (error) {
      console.log(error);
    }
  }
  const handleRemove = async (hid: number) => {
    try {
      const res = await axios.delete(import.meta.env.VITE_ADMIN_URL + "/deleteHotelById/" + hid);
      if (res.data == true) {
        alert("Hotel Deleted Successfully!!");
        fetchHotels();
        // setHotels([])
      } else {
        alert("Some error Occurred!!");
      }
    } catch (error) {
      console.log(error);
    }

  }

  useEffect(() => {
    fetchHotels();
  }, [])
  return (

    <>
      <Navbar />

      <div className="con flex w-[100%] items-center min-h-[100vh] pt-[3rem] flex-col bg-[#b6e8f5] ">
        <div className="title mb-[1rem] flex p-[2rem] w-[100%] text-[#201E43] text-[3rem] justify-center">Registered Hotels</div>


        {hotels.length != 0 ? <div className="grid grid-cols-3 gap-3 grid-flow-row- p-[1rem] ">

          {
            hotels.map((h) => {
              console.log(h.img)
              return (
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
                      <span className='block font-sans text-base antialiased font-bold leading-relaxed text-black'>
                        Contact No : {h.contactNo}
                      </span>
                      <span className='block font-sans text-base antialiased font-bold leading-relaxed text-black'>
                        Email : {h.email}
                      </span>

                    </div>
                    <div className="p-6 pt-3">
                      <button onClick={(e: any) => {
                        handleRemove(Number(h.hid))
                      }}
                        className="block w-full select-none rounded-lg bg-red-700 py-3.5 px-7 text-center align-middle font-sans text-sm font-bold uppercase text-white shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                        type="button">
                        Remove

                      </button>
                    </div>
                  </div>

                </>
              )

            })
          }






        </div>
          : <h1 className='text-[3rem] m-[5rem]'>No Hotels Registered!!</h1>}
        <div className='w-[100%] flex justify-center items-center'><button className='p-[15px] m-[1rem] rounded bg-black text-white' onClick={() => {
          navigate("/AdminHome")
        }}>Go Back</button></div>

























      </div>


    </>















  )
}

export default AdminHotelList