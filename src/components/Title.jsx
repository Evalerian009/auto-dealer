import React from 'react'

export const SmTitle = ({text=''}) => {
  return (
    <h2 className='pointer-events-none uppercase relative text-zinc-300 font-light'>{text}</h2>
  )
}

export const LgTitle = ({partA='', partB='', partC, partD, cellBStyles=''}) => (
  <div className='lg:grid grid-cols-3 w-fit text-[1.5rem] md:text-[1.75rem] lg:text-[2rem] xl:text-[2.75rem] lg:leading-[2rem] xl:leading-[2.75rem] capitalize font-light mt-2 text-zinc-50 pointer-events-none'>
    <span className='lg:col-span-3 '>
      {partA}
    </span>
    <span className='lg:hidden '> </span>
    <span className={`${cellBStyles} lg:col-start-2 lg:col-span-4`}>
      {partB}
    </span>
    <span className='lg:hidden '> </span>
    {partC && <span className='lg:col-span-3'>
      <>{partC}</>
    </span>}
    <span className='lg:hidden '> </span>
    {partD && <span className='lg:col-span-2 col-start-2!'>
      {partD}
    </span>}
  </div>
)

// import React from "react";

// export const LgTitle = ({ children }) => {
//   const [partA, partB, partC] = React.Children.toArray(children);

//   return (
//     <div className="md:grid grid-cols-3 w-fit text-[1.5rem] md:text-[1.75rem] lg:text-[2rem] xl:text-[2.75rem] lg:leading-[2rem] xl:leading-[2.75rem] capitalize font-light mt-2 text-zinc-50">
//       <span className="md:col-span-2">{partA}</span>
//       <span className="md:hidden"> </span>
//       <span className="md:col-start-2 md:col-span-3">{partB}</span>
//       <span className="md:hidden"> </span>
//       <span className="md:col-span-2">{partC}</span>
//     </div>
//   );
// };
