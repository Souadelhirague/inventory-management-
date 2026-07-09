export default function ButtonIcon({text, icon}){
    return (
        <h3 className=' p-2 h-[40px] text-green-900
         bg-white/60 backdrop-blur-sm
          border-white/40 shadow-lg rounded-lg ' >
            <i className={`fa-regular fa-${icon} mr-2`}></i>
          {text}</h3>
    )
}