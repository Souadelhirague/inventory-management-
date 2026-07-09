import Button from "./Button";
import ButtonIcon from "./ButtonIcon";

export default function Header({title, subtitle}){
    return (
         
         <div className="flex flex-col">
                <h1 className='text-3xl font-semibold text-zinc-800'>{title}</h1>
                <p className='text-zinc-500 text-[14px]'>{subtitle}</p>
          
            </div>
    )
}