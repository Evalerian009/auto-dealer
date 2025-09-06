import { heroData } from "../assets/constants"
import Button from "./Button"
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import { useRef } from "react";
gsap.registerPlugin(useGSAP);

const Hero = () => {
  const textRef = useRef(null);

  useGSAP(() => {
    const words = gsap.utils.toArray(".word");

    gsap.fromTo(
      words,
      { y: "100%", opacity: 0, scale: 0.95 }, // start lower + slightly smaller
      {
        y: "0%",
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
      }
    );
  }, { scope: textRef }); // scope selectors inside this ref only

  // Helper to wrap words
  const wrapWords = (text) =>
    text.split(" ").map((word, i) => (
      <span key={i} className="overflow-hidden inline-block">
        <span className="word inline-block">{word}&nbsp;</span>
      </span>
    ));

  return (
    <section className='relative flex-1 flex flex-col pt-7 pb-24 xl:py-12 font-light gap-y-14 lg:gap-y-16 z-20'>
<h1
      ref={textRef}
      className="text-center w-fit capitalize text-[2rem] md:text-[2.5rem] lg:text-[3.25rem] xl:text-[4.5rem] lg:leading-[3.5rem] xl:leading-[4.5rem] pointer-events-none"
    >
      {wrapWords("Embark on the journey")} <br className="hidden md:block" />
      {wrapWords("of luxury -")} <br className="hidden md:block" />
      <span className="relative md:-left-1.5 lg:-left-2.5">
        {wrapWords("your dream car awaits")}
      </span>
    </h1>


      <div className='lg:mt-24 flex flex-col md:grid md:grid-cols-3 lg:grid-cols-4 gap-y-14 md:flex-row md:justify-between md:items-end pointer-events-none'>
        <div className='flex gap-x-10 xl:gap-x-16 justify-center md:justify-start'>
          {heroData.specs.map((spec,idx)=>(
          <span className="flex flex-col lg:leading-[2rem] xl:leading-[2.25rem]" key={spec.title}>
            <p className="text-[2rem] lg:text-[2.75rem] xl:text-[3.5rem]">{spec.value}</p>
            <small>{spec.title}</small>
          </span>
          ))}
        </div>

        <div className="flex flex-col col-start-3 lg:col-start-4 gap-y-2 pointer-events-auto group">
          <div className="border border-zinc-600/70 rounded-lg p-4 backdrop-blur flex flex-col justify-between leading-tight group-hover:bg-zinc-800/30 duration-300">
            <h2 className="h-10  font-normal">Lamborghini Aventador</h2>
            <img
              className='size-[90%] mx-auto'
              src='images/cars/exotic/aventador.png' />
            <p className="text-sm h-10 text-zinc-400">V12 - Auto transmission</p>
          </div>
          <Button title="Explore our cars" style=" backdrop-blur group-hover:bg-zinc-800/30" />
        </div>
      </div>
    </section>
  )
}

export default Hero