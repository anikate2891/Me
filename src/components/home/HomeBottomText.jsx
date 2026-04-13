import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center gap-6'>

      <div >
        <Link id='link' className='text-[6vw] font-semibold uppercase rounded-full leading-[5vw] px-5 bg-transparent text-white hover:text-[#D3FD50]'
        to='/projects' >Projects</Link>
      </div>

      <div>
        <Link id='link' className='text-[6vw] font-semibold uppercase rounded-full leading-[5vw] px-5 bg-transparent text-white hover:border-[#D3FD50] hover:text-[#D3FD50]' 
        to='/agence'>Profile</Link>
      </div>
    </div>
  )
}
export default HomeBottomText
