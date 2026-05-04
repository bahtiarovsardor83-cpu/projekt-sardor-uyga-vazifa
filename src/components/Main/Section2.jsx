import React from 'react'
import c1 from '../../assets/c4.png'
import c2 from '../../assets/c5.png'

const Section2 = () => {
  return (
    <div> 
      <h1 className='text-[25px] ml-[75px] mt-[35px]'> <span className='text-[#010053]'>Everything you can do in a physical <br/> classroom,</span>
      <span className='text-[#F3AC50]'>you can do with Skilline</span></h1>
      <p className='text-[15px] ml-[75px] mt-[15px]'>Skilline’s school management software helps traditional <br/>
       and online schools manage scheduling, attendance, <br/>
        payments and virtual classrooms all in one secure <br/>
         cloud-based system.</p>
         <p className='text-[15px] ml-[75px] mt-[15px]'>Learn more</p>
         <img className='w-[350px] h-[220px] ml-[550px] mt-[-200px]' src={c1} alt="" />

         <h1 className='text-center text-[32px] font-bold mt-[30px]'> <span className='text-[#010053]'>Our</span> <span className='text-[#F4B767]'> Features</span></h1>
         <p className='text-center'>This very extraordinary feature, can make learning activities more efficient</p>

         <h1 className='text-[22px] font-bold mt-[100px] ml-[85px]'><span className='text-[#f3ac67]'>Tools</span> <span className='text-[#010053]'> For Teachers <br/> And Learners</span></h1>
         <p className='text-[15px] ml-[85px] mt-[15px]'>Class has a dynamic set of teaching tools built to <br/>
          be deployed and used during class.Teachers can <br/>
           handout assignments in real-time for students to <br/> 
           complete and submit.</p>
           <img className='h-[300px] w-[350px] ml-[550px] mt-[-250px]' src={c2} alt="" />
    </div>
  )
}

export default Section2