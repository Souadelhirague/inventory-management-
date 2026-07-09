export default function ModalHead({title, subtitle, close}){
    return(
        <div className="flex flex-col gap-2">
                     <h2 className="relative text-emerald-700 font-bold text-2xl ">{title} <i className="fa-solid fa-xmark cursor-pointer absolute right-4" onClick={close}></i></h2>
                     <p className="text-[16px] text-zinc-500">{subtitle}</p>            
                    </div>
    )
}