import React from 'react'

const CarCard = ({idx,car,carsList,activeCategory}) => {
  return (
    <li
      key={idx}
      className="flex flex-col gap-y-2 cursor-pointer group"
    >
      {/* Hover Button */}
      <button
        className="opacity-0 group-hover:opacity-100 transition duration-300 border border-zinc-600/70 rounded-lg py-1.5 px-3 text-sm backdrop-blur"
      >
        {car.price}
      </button>

      {/* Car Card */}
      <div className="border border-zinc-600/70 rounded-lg p-4 backdrop-blur flex flex-col justify-between leading-tight">
        <h2 className="h-10  font-normal">{car.name}</h2>
        <img
          className=''
          src={`images/cars/${carsList[activeCategory].title}/${car.image}.png`}
          alt={car.image} />
        <p className="text-sm h-10 text-zinc-400">{car.specs}</p>
      </div>
    </li>
  )
}

export default CarCard