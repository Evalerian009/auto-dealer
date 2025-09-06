import React from 'react'
import { LgTitle, SmTitle } from './Title'
import { GiSteeringWheel } from 'react-icons/gi'
import { PiBookmarkLight, PiChatCircle, PiHeart, PiTelegramLogoLight } from 'react-icons/pi'
import { socialsData } from '../assets/constants'
import CustomSlider from './CustomSlider'
import Background from './Background'

const Socials = () => {
  return (
    <div className='padding-x padding-y relative bg-zinc-900'>

      <Background 
        overlay={false}
      />

      <div className='relative z-30'>
        <SmTitle text='03 / instagram' />
        <LgTitle 
          partA='Hundreds of people'
          partB='Already use'
          cellBStyles='relative lg:left-20'
          partC={'car rental service'}
        />

        <ul className='lg:flex mt-16 h-[500px] gap-5 hidden w-fit justify-center xl:max-w-[1200px] mx-auto'>
          {/* Instagram post card */}
          {socialsData.map((card,idx)=>(
            <li className={`${idx%2 === 0 ?'':'mt-auto'} bg-zinc-100 w-1/4 rounded-xl h-fit`}>
              <div className='flex gap-2 leading-tight p-3'>
                <GiSteeringWheel className='text-[1.75rem] relative top-1.5' />
                <div className='text-[0.95rem]'>
                  <b>autodealer.rent</b>
                  <p>Warsaw, Poland</p>
                </div>
              </div>

              <div className='h-[225px] w-full'>
                <img src="" alt="" className='size-full object-cover' />
              </div>

              <div className='p-3'>
                <div className='flex justify-between items-center mt-1 text-[1.1rem]'>
                  <div className='flex gap-1'>
                    <PiHeart />
                    <PiChatCircle />
                    <PiTelegramLogoLight />
                  </div>

                  <div className='flex'>
                    {}<span className='size-1.25 rounded-full bg-zinc-600' />
                  </div>

                  <PiBookmarkLight />
                </div>

                <p className='text-[0.9rem] mt-1.5 font-bold'>{card.likes} likes</p>

                <p  className='text-[0.9rem] mt-0.75 leading-tight'><span  className='font-bold'>autodealer.rent</span> introducing our new model, visit us to discover more.</p>
              </div>
              
            </li>
          ))}
        </ul>


        <div className='lg:hidden'>
          <CustomSlider 
            items={socialsData}
            cardWidth={{mobile:'max-w-[285px]', tablet: 'w-[285px]'}}
            height='400px'
            renderSlide={()=>(
              <div className='bg-zinc-100 rounded-xl border relative'>
                <div className='flex gap-2 leading-tight p-3'>
                  <GiSteeringWheel className='text-[1.75rem] relative top-1.5' />
                  <div className='text-[0.95rem]'>
                    <b>autodealer.rent</b>
                    <p>Warsaw, Poland</p>
                  </div>
                </div>

                <div className='h-[225px] w-full'>
                  <img src="" alt="" className='size-full object-cover' />
                </div>

                <div className='p-3'>
                  <div className='flex justify-between items-center mt-1 text-[1.1rem] relative'>
                    <div className='flex gap-1'>
                      <PiHeart />
                      <PiChatCircle />
                      <PiTelegramLogoLight />
                    </div>

                    <div className='absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2'>
                      <div className='size-1.25 rounded-full bg-zinc-600' />
                    </div>

                    <PiBookmarkLight />
                  </div>

                  <p className='text-[0.9rem] mt-1.5 font-bold'>{} likes</p>

                  <p  className='text-[0.9rem] mt-0.75 leading-tight'><span  className='font-bold'>autodealer.rent</span> introducing our new model, visit us to discover more.</p>
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  )
}

export default Socials