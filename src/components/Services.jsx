import { LgTitle, SmTitle } from './Title'
import { BiRightArrow } from 'react-icons/bi'
import { servicesData } from '../assets/constants'
import Background from './Background'
import { useState } from 'react'

const Services = () => {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <section className='padding-x padding-y bg-zinc-800 flex flex-col lg:flex-row gap-y-10 font-light relative'>

      <Background 
        gridlines={true}
        overlay={false}
      />

      <div className='flex-1/2 relative z-30'>
        <div className='relative z-40'>
          <SmTitle text='03 / Our services'/>
          <LgTitle 
            partA='We have all that'
            partB='you may need'
            partC='During your rent'
          />
        </div>

        <img src="images/bg/serve.png" className='hidden lg:block absolute lg:-bottom-8 size-full lg:-left-24 lg:size-[120%] xl:size-full object-cover' alt="" />
      </div>

      <ul className='md:w-[575px] mx-auto lg:mx-0 lg:flex-1/2 text-zinc-50 md:text-xl relative z-20 backdrop-blur lg:backdrop-blur-none'> 
        {servicesData.services.map((service,idx)=>( 
          <li 
            key={service.title} 
            className={`group py-10 px-4
              ${idx === 0 ? '' : 'border-t border-zinc-400'} relative`}>
              <img 
                src={`images/services/0${idx+1}.jpg`} 
                className='absolute inset-0 size-full object-cover opacity-0 duration-300 group-hover:opacity-100' alt="" />
                <div className='bg-zinc-950/40 duration-300 absolute inset-0 opacity-0 group-hover:opacity-100' />
              <div className='flex gap-x-14 justify-between relative z-10 pointer-events-none'>
                <span>{`0${idx+1}`}</span> 
                <p className='capitalize flex-1'>{service.title}</p> 
                <button className='size-10 border text-zinc-100 grid place-content-center rounded-full'> 
                  <BiRightArrow /> 
                </button> 
              </div>
          </li> 
        ))} 
      </ul>
    </section>
  )
}

export default Services