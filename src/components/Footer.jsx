import React from 'react'
import logo from '../assets/logo 1.png'

const Footer = () => {
  return (
    <div className='bg-[#252641]'>

      <img className='mt-[100px] w-[70px] h-[35px] ml-[400px]' src={logo} alt="" />
      <p className='text-white ml-[550px] mt-[-35px]'>Virtual Class <br/>
       for Zoom</p>

       <p className='text-gray-500 text-center mt-[30px]'>Subscribe to get our Newsletter</p>

       <input className='mt-[30px] ml-[250px] w-[300px] h-[50px] border-[#83839A] border-[1px] text-[#83839A] text-[20px] font-[400] rounded-[80px] placeholder:p-[20px] text-[#83839A]' type="text" placeholder='Your Email' />
       <button className='w-[100px] h-[50px] ml-[50px] rounded-[29px] bg-[#545AE7] text-white'>Subscribe</button>
       <p className='text-gray-500 text-center mt-[50px]'>Careers   Privacy Policy   Terms & Conditions</p>
       <p className='text-gray-500 text-center mt-[30px]'>© 2021 Class Technologies Inc. </p>
           </div>
  )
}

export default Footer