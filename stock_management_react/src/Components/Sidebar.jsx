import {useState} from 'react'
import { NavLink} from 'react-router-dom';
export default function Sidebar(){
    // const [isActive, setIsActive]=useState(false);
    return(
        <div className="flex fixed flex-col   h-full border-r-1 border-zinc-200 bg-zinc-50 absolute top-0 left-0">
         <div className="border-b-1 border-zinc-200 py-6 px-14">
          <h1>my app logo</h1>
         </div>
         <div className="flex flex-col items-start py-4 px-1 gap-6 ">
          <NavLink to="/dashboard" className={({isActive})=> isActive ? "flex items-center gap-4 py-2 px-4 w-full cursor-pointer border-l-4 border-green-400 text-green-400 rounded-bl-md rounded-tl-md  hover_link ":"flex items-center gap-4 py-2 px-4 text-zinc-700 w-full cursor-pointer border-l-4 border-transparent hover:border-l-4 hover:border-green-400 hover:text-green-400 hover:rounded-bl-md hover:rounded-tl-md hover_link"}><i className="fa-solid fa-house  link"></i>Dashboard</NavLink>
          <NavLink to="/products" className={({isActive})=> isActive ? "flex items-center gap-4 py-2 px-4 w-full cursor-pointer border-l-4 border-green-400 text-green-400 rounded-bl-md rounded-tl-md  hover_link ":"flex items-center gap-4 py-2 px-4 text-zinc-700 w-full cursor-pointer border-l-4 border-transparent hover:border-l-4 hover:border-green-400 hover:text-green-400 hover:rounded-bl-md hover:rounded-tl-md hover_link"}><i className="fa-solid fa-layer-group  link"></i>Products</NavLink>          
          <NavLink to="/suppliers"className={({isActive})=> isActive ? "flex items-center gap-4 py-2 px-4 w-full cursor-pointer border-l-4 border-green-400 text-green-400 rounded-bl-md rounded-tl-md  hover_link ":"flex items-center gap-4 py-2 px-4 text-zinc-700 w-full cursor-pointer border-l-4 border-transparent hover:border-l-4 hover:border-green-400 hover:text-green-400 hover:rounded-bl-md hover:rounded-tl-md hover_link"}><i className="fa-solid fa-users t link"></i>Suppliers</NavLink>
          <NavLink to="/purchases" className={({isActive})=> isActive ? "flex items-center gap-4 py-2 px-4 w-full cursor-pointer border-l-4 border-green-400 text-green-400 rounded-bl-md rounded-tl-md  hover_link ":"flex items-center gap-4 py-2 px-4 text-zinc-700 w-full cursor-pointer border-l-4 border-transparent hover:border-l-4 hover:border-green-400 hover:text-green-400 hover:rounded-bl-md hover:rounded-tl-md hover_link"}><i className="fa-solid fa-cubes  link"></i>Purchases</NavLink>
          <NavLink to="/sales" className={({isActive})=> isActive ? "flex items-center gap-4 py-2 px-4 w-full cursor-pointer border-l-4 border-green-400 text-green-400 rounded-bl-md rounded-tl-md  hover_link ":"flex items-center gap-4 py-2 px-4 text-zinc-700 w-full cursor-pointer border-l-4 border-transparent hover:border-l-4 hover:border-green-400 hover:text-green-400 hover:rounded-bl-md hover:rounded-tl-md hover_link"}><i className="fa-solid fa-sack-dollar  link"></i>Sales</NavLink>
          <NavLink to="/reports" className={({isActive})=> isActive ? "flex items-center gap-4 py-2 px-4 w-full cursor-pointer border-l-4 border-green-400 text-green-400 rounded-bl-md rounded-tl-md  hover_link ":"flex items-center gap-4 py-2 px-4 text-zinc-700 w-full cursor-pointer border-l-4 border-transparent hover:border-l-4 hover:border-green-400 hover:text-green-400 hover:rounded-bl-md hover:rounded-tl-md hover_link"}><i className="fa-solid fa-chart-column link"></i>Reports</NavLink>
         </div>
        </div>
    )
}