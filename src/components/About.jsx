import React from 'react'
import { SmTitle } from './Title'
import { aboutData } from '../assets/constants'
import Background from './Background'

const About = () => {
  return (
    <section className='bg-zinc-900 text-zinc-100 padding-x padding-y font-light relative'>

      <Background 
        imageSrc={false}
        overlay={false}
      />

      <div className='relative z-30 pointer-events-none'>
        <SmTitle 
          text='02 / About'
        />

        <p className='text-lg md:text-xl lg:text-2xl mt-4 md:max-w-[500px] lg:max-w-[700px]'>{aboutData.abtText}</p>

        <ul className='mt-7 grid gap-10 md:gap-4 grid-cols-2 md:grid-cols-4'>
          {aboutData.abtStats.map(stat=>(
            <li className='' key={stat.statTxt}>
              <p className='flex items-center gap-3'>
                <span className='text-[1.75rem] md:text-[2.5rem] lg:text-[3rem] font-normal'>{stat.value}</span>
                {stat.suffix && <span className='md:text-lg'>{stat.suffix}</span>}
              </p>
              <p className='text-[0.85rem] md:text-[0.9rem]'>{stat.statTxt}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About

{/* <h3>
  <Typewriter
    cursor
    cursorBlinking
    delaySpeed={1000}
    deleteSpeed={25}
    loop={0}
    typeSpeed={75}
    words={[
      'Hello World',
      'Welcome to',
      'React Simple Typewriter',
      'A Simple React Component/Hook for adding a nice Typewriter effect to your project.'
    ]}
  />
</h3> */}