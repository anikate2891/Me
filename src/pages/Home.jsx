import React from 'react'
import HomeBottomText from '../components/home/HomeBottomText.jsx'

const Home = () => {
  return (
    <div className='bg-black'>
        <div className='h-screen w-screen fixed bg-black'> </div>

        <div className='relative h-screen w-screen flex flex-col justify-between bg-black'>
          <HomeBottomText />
        </div>

    </div>
  )
}

export default Home
