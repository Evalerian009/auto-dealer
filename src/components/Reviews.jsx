import React from 'react'
import { SmTitle } from './Title'
import { PiStarDuotone } from 'react-icons/pi'
import CustomSlider from './CustomSlider'
import { reviewsData } from '../assets/constants'

const Reviews = () => {
  return (
    <div className='bg-zinc-900 padding-x padding-y'>
      <div className='flex flex-col md:flex-row gap-y-4 justify-between relative z-30'>
        <SmTitle text='04 / Client Experiences' />
        <p className='md:w-1/2 text-zinc-100 font-light'>Hear what our customers say about us</p>
      </div>

      <div className='mt-20'>
        <CustomSlider 
          items={reviewsData.reviews}
          cardWidth={{mobile: 'w-[95%]', tablet: 'md:w-1/2' }}
          height='350px'
          renderSlide={(card, idx, isActive)=>(
            <div className={`${isActive && 'border-zinc-400!'} duration-1000 border h-full px-4 md:px-7 py-7 rounded-lg flex flex-col font-light leading-tight justify-between`}>
              <div className='flex items-center gap-1'>
                <span className='text-zinc-200'>4</span>
                <PiStarDuotone className='text-amber-400' />
              </div>
              <q className='text-zinc-100 mt-7 leading-normal'>{card.txt}</q>
              <div>
                <img 
                  src={`images/avatars/av0${idx+1}.jpg`} 
                  alt="" 
                  className='size-8 rounded-full object-cover mt-7' />
                <h3 className='text-zinc-50 font-normal mt-2'>{card.name}</h3>
                <h4 className='text-zinc-400 font-normal text-[0.8rem]'>{card.location}</h4>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  )
}

export default Reviews