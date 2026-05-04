import React from 'react'
import c7 from '../../assets/c1.png'
import c8 from '../../assets/c2.png'
import c5 from '../../assets/c3.png'

const Section1 = () => {
  return (
    <div>
      <main>
        <p className='text-center'>Trusted by 5,000+ Companies Worldwide</p>
        <img className='w-[1000px] h-[60]' src={c7} alt="" />
        <h1 className='text-center text-[29px] font-bold'><span className='text-[#010053]'>What is </span> <span className='text-[#F48C06]'>Skilline?</span></h1>
        <p className='text-center text-[12px]'>Skilline is a platform that allows educators to create online classes whereby they can <br/>
         store the course materials online; manage assignments, quizzes and exams; monitor<br/>
           due dates; grade results and provide students with feedback all in one place.</p>

           <img className='w-[250px] h-[150px] mt-[40px] ml-[230px]' src={c8} alt="" />
           <img className='w-[250px] h-[150px] mt-[-150px] ml-[515px]' src={c5} alt="" />
           
      </main>
    </div>
  )
}

export default Section1