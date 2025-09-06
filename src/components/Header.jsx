import Navbar from './Navbar'
import Hero from './Hero'
import Background from './Background'

const Header = () => {
  return (
    <header className='w-vw flex flex-col relative padding-x text-zinc-100'>
      <Background 
        imageSrc='hero.jpg'
      />
      <Navbar />
      <Hero />
      <div className='bg-gradient-to-t from-zinc-950 from-0% to-100% to-zinc-950/0 absolute bottom-0 left-0 w-full h-4/10 ' />
    </header>
  )
}

export default Header