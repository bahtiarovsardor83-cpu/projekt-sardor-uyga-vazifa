import React from 'react'
import logo from '../assets/logo.png'
import head from '../assets/header.png'

const Header = () => {
  return (
    <div>
        <header className='bg-[#FFF2E1]'>
            <nav className=''>
                
                <ul className='flex justify-center gap-[30px] '>
                    <img src={logo} alt="" />   
                    <li className='pt-[32px]'><a href="#">Home</a></li>
                    <li className='pt-[32px]'><a href="#">Careers</a></li>
                    <li className='pt-[32px]'><a href="#">Blog</a></li>
                    <li className='pt-[32px]'><a href="#">About Us</a></li>
                    <li className='pt-[20px]'><button className='w-[100px] h-[50px] rounded-[29px] bg-white'>Login</button></li>
                    <li className='pt-[20px]'><button className='w-[100px] h-[50px] rounded-[29px] bg-[#F48C06] text-white'>Sign Up</button></li>
                </ul>
            </nav> 
            <div className='mt-[125px]'>
            <h1 className='text-[30px] font-bold mt-[20px] ml-[70px]'><span className='text-[#F48C06]'>Studying</span> <span className='text-[#010053]'> Online is now <br/>
                 much easier</span></h1>
                 <p className='mt-[20px] ml-[70px]'>Skilline is an interesting platform that will teach <br/>
                  you in more an interactive way</p>
                  <button className='w-[100px] h-[50px] rounded-[29px] bg-[#F48C06] mt-[20px] text-white ml-[70px]'>Join for free</button>
                  <p className='ml-[190px] mt-[-36px]'>Watch how it works</p>
                  <img className='ml-[400px] mt-[-300px] h-[400px]' src={head} alt=""  />
                  </div>
        </header>
    </div>
  )
}
 
export default Header