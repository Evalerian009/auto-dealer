import { BiRightArrowAlt } from "react-icons/bi"

const Button = ({title='', icon, style=''}) => {
  const Icon = icon
  return (
    <button className={`hover:bg-zinc-800/30 duration-300 border rounded-lg flex items-center justify-between capitalize pl-4 pr-1 py-1 text-base ${style}`}>
      {title}
      <span className="bg-zinc-50 rounded text-zinc-900  size-8 grid place-content-center text-xl">
        <BiRightArrowAlt className="-rotate-45" />
      </span>
    </button>
  )
}

export default Button