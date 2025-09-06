import {useState} from 'react'
import Button from './Button'
import Background from './Background'
import CustomSlider from './CustomSlider'
import { carCategories, carsList } from '../assets/constants'
import {LgTitle, SmTitle} from './Title'
import { AnimatePresence, motion } from 'motion/react'

const CarPark = () => {
  const [activeCategory, setActiveCategory] = useState("sports");

  const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // stagger each li
      delayChildren: 0.1,
    },
  },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
};

  return (
    <section className='relative padding-x padding-y text-zinc-100 flex flex-col'>

      <Background 
        imageSrc='car-park.jpg'
      />

      <div className='relative z-20 flex-1 flex flex-col gap-y-14 lg:gap-y-40 font-light'>
        {/* Title */}
        <div className='pointer-events-none'>
          <SmTitle 
            text='01 / Carpark'
          />
          <LgTitle 
            partA='The largest luxury car'
            partB='Fleet in warsaw'
            partD={<Button title='All SPort Cars' style='w-[225px] mt-6 pointer-events-auto' />}
          />
        </div>

        {/* Car Showcase */}
        <div>
        {/* Desktop 4 Horizontal Grid Cells */}
          <ul className="lg:grid lg:grid-cols-4 hidden gap-x-4">
  <AnimatePresence mode="wait">
    <motion.div
      key={activeCategory} // ensures full re-render on toggle
      variants={listVariants}
      initial="hidden"
      animate="show"
      exit="exit"
      className="contents" // keep grid intact
    >
      {carsList[activeCategory].list.map((car) => (
        <motion.li
          key={car.name}
          variants={itemVariants}
          className="flex flex-col gap-y-2 cursor-pointer group"
        >
          {/* Hover Button */}
          <button
            className="opacity-0 group-hover:opacity-100 transition duration-300 border border-zinc-600/70 rounded-lg py-1.5 px-4 text-sm backdrop-blur group-hover:bg-zinc-800/30 text-start"
          >
            {car.price}
          </button>

          {/* Car Card */}
          <div className="border border-zinc-600/70 rounded-lg p-4 backdrop-blur flex flex-col justify-between leading-tight group-hover:bg-zinc-800/30 duration-300">
            <h2 className="h-10 font-normal">{car.name}</h2>
            <motion.img
              key={car.image}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={`images/cars/${carsList[activeCategory].title}/${car.image}.png`}
              alt={car.image}
            />
            <p className="text-sm h-10 text-zinc-400">{car.specs}</p>
          </div>
        </motion.li>
      ))}
    </motion.div>
  </AnimatePresence>
</ul>


          {/* Drop-down for mobile */}
          <div className="md:hidden mt-5">
            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="w-full p-2 rounded-lg border border-zinc-600/70 backdrop-blur bg-black/40 text-white"
            >
              {carCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Mobile/Tabs Carousel */}
          <ul className="lg:hidden">
            <CustomSlider
            cardWidth={{mobile: 'w-[85%]', tablet: 'md:w-[50%]'}}
            height=''
              items={carsList[activeCategory].list}
              renderSlide={(car, idx, isActive) => (
                <li key={idx} className="flex flex-col gap-y-2 cursor-pointer">
                  <button
                    className={`${
                      isActive ? "opacity-100" : "opacity-0"
                    } transition duration-300 border border-zinc-600/70 rounded-lg py-1.5 px-3 text-sm backdrop-blur`}
                  >
                    {car.price}
                  </button>

                  <div className="border rounded-lg p-4 backdrop-blur flex flex-col justify-between">
                    <h2 className="text-xl font-semibold">{car.name}</h2>
                    <img
                    className=''
                    src={`images/cars/${carsList[activeCategory].title}/${car.image}.png`} 
                    alt={car.image} />
                    <p className="text-sm text-zinc-400">{car.specs}</p>
                  </div>
                </li>
              )}
            />
          </ul>

          {/* Categories Toggle */}
          <div className="hidden md:flex w-fit mx-auto text-center mt-7">
            {carCategories.map((cat, idx) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`uppercase w-28 border-l text-[0.85rem] border-y py-1.5 border-zinc-600/70 backdrop-blur transition ${
                  idx === 0 && "rounded-l-xl"
                } ${idx === carCategories.length - 1 && "rounded-r-xl border-r"} ${
                  activeCategory === cat ? "bg-zinc-800 text-white" : "text-zinc-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
        </div>
      </div>

      <div className='bg-gradient-to-b from-zinc-950 from-0% to-100% to-zinc-950/0 absolute top-0 left-0 w-full h-4/10 ' />

    </section>
  )
}

export default CarPark