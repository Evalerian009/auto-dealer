import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { BiChevronLeft, BiChevronRight } from "react-icons/bi"

const CustomSlider = ({
  items,
  renderSlide,
  initialIndex = 0,
  cardWidth = {
    mobile: "85vw",
    tablet: "75vw",
    desktop: "48%",
    lg: "360px"
  },
  height = "375px",
  dots = true,
  arrows = true,
  sidePadding = true
}) => {
  const [activeIdx, setActiveIdx] = useState(initialIndex)
  const cardRefs = useRef([])

  const scrollToIdx = (idx, behavior = "smooth") => {
    const el = cardRefs.current[idx]
    if (el) {
      el.scrollIntoView({
        behavior,
        inline: "center",
        block: "nearest",
      })
    }
  }

  const prevSlide = () => {
    setActiveIdx((prev) => {
      const newIdx = prev === 0 ? items.length - 1 : prev - 1
      scrollToIdx(newIdx)
      return newIdx
    })
  }

  const nextSlide = () => {
    setActiveIdx((prev) => {
      const newIdx = prev === items.length - 1 ? 0 : prev + 1
      scrollToIdx(newIdx)
      return newIdx
    })
  }

  const goToSlide = (idx) => {
    setActiveIdx(idx)
    scrollToIdx(idx)
  }

  // Keep centered on resize
  useEffect(() => {
    const onResize = () => scrollToIdx(activeIdx, "instant")
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [activeIdx])

  const handleDragEnd = (e, { offset, velocity }) => {
    const swipe = offset.x * velocity.x
    if (swipe < -1000) nextSlide()
    else if (swipe > 1000) prevSlide()
  }

  return (
    <div className="relative w-full max-w-6xl mx-auto mt-7 px-4 md:px-6">
      {/* Track */}
      <div className="overflow-hidden">
        <motion.div
          className="flex items-stretch gap-4 md:gap-6 px-2 md:px-4 snap-x snap-mandatory"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={handleDragEnd}
        >
          {/* Left Spacer */}
          {sidePadding && (
            <div className="shrink-0 w-0 min-[540px]:w-[42.5vw] sm:w-[37.5vw] md:w-[24%] lg:w-[180px]" />
          )}

          {items.map((item, idx) => {
            const isActive = idx === activeIdx
            return (
              <motion.div
                key={idx}
                ref={(el) => (cardRefs.current[idx] = el)}
                animate={{ scale: isActive ? 1 : 0.92 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className={`
                  snap-center shrink-0
                  ${cardWidth.mobile} ${cardWidth.tablet} ${cardWidth.desktop} ${cardWidth.lg}`}
                style={{ height }}
                onClick={() => goToSlide(idx)}
              >
                {renderSlide(item, idx, isActive)}
              </motion.div>
            )
          })}

          {/* Right Spacer */}
          {sidePadding && (
            <div className="shrink-0 w-0 min-[540px]:w-[42.5vw] sm:w-[37.5vw] md:w-[24%] lg:w-[180px]" />
          )}
        </motion.div>
      </div>

      {/* Arrows */}
      {arrows && (
        <>
          <button
            onClick={prevSlide}
            className="absolute top-1/2 -translate-y-1/2 left-2 border border-zinc-400! text-zinc-300 backdrop-blur-2xl shadow rounded-full p-2"
            aria-label="Previous"
          >
            <BiChevronLeft size={22} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 -translate-y-1/2 right-2 border border-zinc-400! text-zinc-300 backdrop-blur-2xl shadow rounded-full p-2"
            aria-label="Next"
          >
            <BiChevronRight size={22} />
          </button>
        </>
      )}

      {/* Dots */}
      {dots && (
        <div className="flex justify-center gap-2 mt-6">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-500 ${
                activeIdx === idx ? "bg-black/50" : "bg-gray-400/50"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default CustomSlider
