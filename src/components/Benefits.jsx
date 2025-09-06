import React from 'react'
import { LgTitle, SmTitle } from './Title'
import { benefitsCards } from '../assets/constants'
import { PiCoins } from 'react-icons/pi'
import CustomSlider from './CustomSlider'
import Background from './Background'

const Benefits = () => {
  return (
    <section className='pt-40 bg-zinc-900 relative md:px-4 lg:px-7'>

      <div className='absolute pt-14 inset-0 w-full md:px-4 lg:px-7'>
        <div className='bg-gradient-to-b from-zinc-900 from-0% to-100% to-zinc-950/0 absolute top-0 left-0 w-full h-3/10' />
        <div className='hidden md:block absolute top-0 left-0 size-full bg-zinc-950/50 z-10' />
        <img src="images/bg/img.jpg" alt="" className='h-full md:max-h-120 w-full object-cover' />
      </div>

      <Background 
        overlay={false}
      />

      <div className='flex flex-col md:grid grid-cols-3 lg:grid-cols-4 gap-2 lg:gap-0 pb-20 w-full relative z-30 px-4 md:px-0'>
        
        <div className='md:col-span-3'>
          <SmTitle text='03 / our benefits' />
          <LgTitle 
            partA='What you get with'
            partB='our premium'
            cellBStyles={'lg:relative lg:left-20'}
            partC={'Car rental service'}
          />
        </div>

        <p className=' text-base lg:row-start-2 lg:col-start-1 col-span-2 relative md:py-7 lg:pt-14 max-w-[400px] lg:w-1/2 lg:mx-auto leading-tight text-zinc-300 md:text-[0.9rem]'>In Warsaw, our luxury car fleet boasts all major brands, with FREE delivery. Benefit from a clear zero-deposit policy, effortless transactions, and no hidden fees or charges.</p>

        {benefitsCards.map((cell,idx)=>{
          const Icon = cell.icon
          return(
            <div key={cell.title} className={`${cell.placement} ${idx===0 ? 'backdrop-blur' : 'bg-zinc-950'}  hidden md:flex flex-col p-4 border rounded-xl gap-y-5 max-w-[300px] md:max-w-max mx-auto md:mx-0 mt-7 md:mt-0 leading-tight font-light hover:border-zinc-400! duration-700`}>
              <span className={`text-zinc-400`}>0{idx+1}</span>
              <Icon className={`text-zinc-100 text-2xl`} />
              <p className={`text-zinc-400`}><span className={`text-zinc-100 font-normal`}>{cell.title}. <br /> </span>{cell.txt}</p>
            </div>
          )
        })}

        <div className='md:hidden relative text-zinc-50'>
          {/* Mobile slide */}
          <CustomSlider
            sidePadding={false}
            items={benefitsCards}
            cardWidth={{mobile:'w-[95%] max-w-[350px]'}}
            height='350px'
            renderSlide={(card,idx)=>{
              const Icon = card.icon
              return(
                <div className='backdrop-blur border rounded-xl flex flex-col gap-y-7 h-full p-4 text-lg justify-center'>
                  <span className={`text-zinc-50`}>0{idx+1}</span>
                  <Icon className={`text-zinc-100 text-4xl`} />
                  <p className={`text-zinc-300`}><span className={`text-zinc-100 font-normal`}>{card.title}. <br /> </span>{card.txt}</p>
                </div>
              )
            }}
          />
        </div>
      </div>

      <div className='bg-zinc-900 md:bg-transparent text-zinc-50 grid grid-cols-4 leading-tight font-light pt-12 pb-20 relative z-30 px-4 md:px-0'>
        <span className='col-start-2 w-fit ml-auto text-[1.75rem] min-[540px]:text-[2.5rem] md:text-[3.5rem] lg:text-[4.5rem] xl:text-[6rem] col-span-3'>"They are an agency</span>
        <span className='row-start-2 text-[1.75rem] min-[540px]:text-[2.5rem] md:text-[3.5rem] lg:text-[4.5rem] xl:text-[6rem] col-span-3'>for big growth"</span>
        <div className='row-start-3 col-start-2 md:col-start-3 col-span-3 max-w-[300px] flex gap-3.5 pt-7 md:pt-12'>
          <div className='min-w-8 h-8'>
            <img src="images/av00.jpg" alt="" className='size-full object-cover rounded-full' />
          </div>
          <div>
            <p>We are just a team of friends, we're a community.</p>
            <p>Alex White</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Benefits