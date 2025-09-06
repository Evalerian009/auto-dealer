import { LgTitle, SmTitle } from './Title'
import { PiCoins } from 'react-icons/pi'
import { rentProcessData } from '../assets/constants'
import Background from './Background'

const RentProcess = () => {
  return (
    <section className='padding-x padding-y bg-zinc-800  relative'>

      <Background 
        overlay={false}
      />

      <div className='flex flex-col font-light md:grid md:grid-cols-3 lg:grid-cols-4 text-zinc-50 md:gap-2 lg:gap-0 relative z-30'>
        <div className='md:col-span-3'>
          <SmTitle text='03 / Rent preocess' />
          <LgTitle 
              partA='How it works: straight forawrd'
              partB='Steps to get behind'
              partC={'Your luxury dream car'}
            />
        </div>
        
        <p className='lg:row-start-2 lg:col-start-1 col-span-2 relative md:py-7 max-w-[400px] md:w-1/2 lg:mx-auto lg:left-12 leading-tight text-zinc-300'>In Warsaw, our luxury car fleet boasts all major brands, with FREE delivery. Benefit from a clear zero-deposit policy, effortless transactions, and no hidden fees or charges.</p>

        {rentProcessData.map((cell,idx)=>{
          const Icon = cell.icon
          return(
            <div key={cell.title} className={`${cell.placement} flex flex-col p-4 text-zinc-50 border rounded-xl gap-y-7 max-w-[300px] md:max-w-max mx-auto md:mx-0 mt-7 md:mt-0 hover:border-zinc-400! duration-700`}>
              <span>0{idx+1}</span>
              <Icon className='text-2xl' />
              <p className='text-zinc-400 leading-tight '><span className='text-zinc-50'>{cell.title}. <br /> </span>{cell.txt}</p>
            </div>
          )
        })}
      </div>
      
    </section>
  )
}

export default RentProcess