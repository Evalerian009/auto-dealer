import React from 'react'
import { PiSteeringWheelFill } from 'react-icons/pi'

const Navbar = () => {
  return (
    <nav className='relative py-6 lg:py-4 z-20'>
      {/* Logo */}
      <a href="" className='flex items-center gap-0.5 font-semibold'>
        <PiSteeringWheelFill className='text-xl' />
        AutoDealer
      </a>


    </nav>
  )
}

export default Navbar