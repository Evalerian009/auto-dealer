import React from 'react'
import { PiSteeringWheelFill } from 'react-icons/pi'
import { footerLinks } from '../assets/constants'

const Footer = () => {
  return (
    <footer className='padding-x md:pt-14 pt-10 pb-4 bg-zinc-900'>
      <div className='grid grid-cols-2 md:grid-cols-3 text-zinc-200 gap-y-12'>
        <div className='col-span-2 md:col-span-1'>
          {/* Logo */}
          <a href="" className='flex items-center gap-0.5 font-semibold text-lg'>
            <PiSteeringWheelFill className='text-2xl' />
            AutoDealer
          </a>
          <p className='text-[0.85rem] text-zinc-400 mt-3 max-[400px] md:max-w-[275px] leading-tight font-light'>AutoDealer redefines convenience and transparency for customers seeking a premium rental experience.</p>
        </div>

        {footerLinks.map(group => (
          <div className='capitalize font-light flex flex-col md:text-center lg:text-start'>
            <h5 className='text-zinc-400 uppercase text-[0.9rem]'>{group.title}</h5>
            <ul className='mt-2 flex flex-col gap-2'>
              {group.links.map(link=>(
                <li>
                  <a href="" className='hover:underline'>{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className='text-zinc-600 font-normal mt-7 border-t pt-2 text-[0.75rem]'>
         &copy; All Right Reserved AutoDealer 
      </p>
    </footer>
  )
}

export default Footer