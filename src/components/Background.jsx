import React from 'react'

const Background = ({imageSrc, gridlines = true, overlay = true}) => {
  return (
    <>
      {/* GridLines */}
      {gridlines && <div className='grid grid-cols-3 lg:grid-cols-4 grid-rows-1 absolute z-10 top-0 left-0 size-full padding-x text-zinc-500/10'>
        <div className='w-max border-r' />
        <div  className='w-max border-l relative -left-1/2' />
        <div  className='w-max border-r col-start-3' />
        <div  className='hidden lg:block w-max border-r lg:col-start-4' />
      </div>}
      
      {/* Background Image */}
      {imageSrc && <img src={`images/bg/${imageSrc}`} className='size-full absolute object-cover inset-0 z-0' />}

      {/* Overlay */}
      {overlay && <div className='absolute top-0 left-0 size-full bg-zinc-950/50 z-10' />}
    </>
  )
}

export default Background