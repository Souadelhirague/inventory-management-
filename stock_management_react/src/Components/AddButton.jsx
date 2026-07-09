export default function AddButton({text, icon, onclick}){
    return (
        <h3 className="p-2 h-[40px] text-white text-[16px]
         bg-green-900 rounded-xl cursor-pointer hover:bg-green-700" onClick={onclick} ><i className={`fa-regular fa-${icon} mr-2`}></i>
         {text}</h3>
    )
}