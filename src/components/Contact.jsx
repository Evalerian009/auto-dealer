import { SmTitle } from './Title'
import Background from './Background'

const Contact = () => {
  return (
    <section className='padding-y font-light bg-zinc-900 text-zinc-100 flex flex-col gap-y-12 lg:gap-y-36 relative z-30'>

      <Background 
        overlay={false}
      />

      <div className='flex flex-col md:flex-row gap-y-4 justify-between relative z-30 padding-x'>
        <SmTitle text='04 / Contacts' />
        <p className='md:w-1/2'>Driven by design and the greater context. We believe everyone can make a difference. That's our purpose, elevating your ideas.</p>
      </div>

      <div className='flex flex-col lg:flex-row relative z-30 lg:max-h-[650px] lg:rounded-xl overflow-hidden py-7 px-4 lg:py-0 lg:px-7'>
        <div className='lg:w-1/2 absolute size-full inset-0 lg:static'>
          <img src="images/bg/contact.jpg" className='size-full object-cover' alt="" />
        </div>
        <div className='md:w-[600px] relative mx-auto lg:mx-0 lg:w-1/2 backdrop-blur-2xl py-14 px-4 lg:px-12 rounded-2xl lg:rounded-none border-y border-r border-zinc-600/70'>
          <h3 className='text-[2.5rem] capitalize'>Let's get in touch</h3>

          <form action="" className='mt-7 flex flex-col gap-6'>
            <div>
              <span className='font-normal'>Name:</span>
              <div className='flex mt-2 gap-4'>
                <input className='w-1/2 border placeholder:text-zinc-200 outline-none p-2 rounded-lg focus:border-zinc-500! duration-300' placeholder='First name' />
                <input className='w-1/2 border placeholder:text-zinc-200 outline-none p-2 rounded-lg focus:border-zinc-500! duration-300' placeholder='Last name' />
              </div>
            </div>
            <div className='flex flex-col'>
              <span className='font-normal'>Email Address:</span>
              <input className='border placeholder:text-zinc-200 outline-none p-2 rounded-lg mt-2 focus:border-zinc-500! duration-300' placeholder='Your Email' />
            </div>
            <div className='flex flex-col'>
              <span className='font-normal'>Message:</span>
              <textarea className='border placeholder:text-zinc-200 outline-none p-2 rounded-lg mt-2 resize-none focus:border-zinc-500! duration-300' placeholder='Your Message' rows={5} />
            </div>

            <button className='bg-zinc-800 text-zinc-100 p-2 rounded-xl hover:bg-zinc-800/80 duration-300 mt-4'>Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact