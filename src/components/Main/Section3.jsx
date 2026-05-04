import React from 'react'
import c3 from '../../assets/c6.png'
import c4 from '../../assets/c7.png'

const Section3 = () => {
  return (
    <div>
   
   <img className='ml-[70px]' src={c3} alt="" />
   <h1 className='text-[20px] font-bold ml-[500px] mt-[-275px]'><span className='text-[#010053]'>Assessments, <br/>
    <span className='text-[#F48C06] '>Quizzes</span> ,Tests</span></h1>
    <p className='mt-[px] ml-[500px] mt-[10px]'>Easily launch live assignments, quizzes, and <br/>
     tests.Student results are automatically entered in <br/>
      the online gradebook.</p>


      <h1 className='text-[25px] font-bold mt-[150px] ml-[70px]'><span className='text-[#f48c06]'>Class Management <br/></span><span className='text-[#010053]'>Tools for Educators</span></h1>
      <p className='text-[12px] ml-[70px] mt-[15px]'>Class provides tools to help run and manage the class <br/>
       such as Class Roster, Attendance, and more. With the <br/>
        Gradebook, teachers can review and grade tests and <br/>
         quizzes in real-time.</p>
         <img className='ml-[500px] mt-[-200px]' src={c4} alt="" />
    </div>
  )
}

export default Section3