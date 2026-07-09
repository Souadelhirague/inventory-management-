import {useState, useContext} from 'react'
import {AppContext} from '../Context/AppContext.jsx'
import {useNavigate} from 'react-router-dom'
export default function Userdropdown(){
    const [open, setOpen]=useState(false);
    const {user, token, setToken, setUser}=useContext(AppContext);
    const navigate=useNavigate()
   async function handalLogout(e){
     e.preventDefault();
     const res= await fetch('/api/logout',{
        method:"post",
        headers:{
                        Authorization:`Bearer ${token}`,
                    },
        
     }
     );
     const data =await res.json();
     if (res.ok){
      localStorage.removeItem("token");
      navigate('/login');
      setUser(null);
      setToken(null);
      
     }
   }
    return(
        <div className="flex items-center justify-center">
        <div className="flex items-center justify-center  gap-2 " >
          <h1 className="text-center text-orange-400 bg-orange-100 rounded-full w-[40px] h-[40px] text-[20px] "> {user && user.name.charAt(0) }{user && user.name.charAt(1)}</h1>
          <p className='text-[18px] text-zinc-700 pb-1'>{user && user.name}</p>
          <i className="fa-solid fa-angle-down cursor-pointer text-[12px] relative top-0.5 font-normal"onClick={()=>setOpen(!open)}></i>
        </div>
        {open &&
        <div className="flex flex-col border border-zinc-400 rounded-md absolute z-20 bg-zinc-50  b-8 ">
          <a href="#" className="p-2 px-4 border-b border-zinc-300 w-full">profile</a>
          <form onSubmit={handalLogout}>
          <button type="submit"className="p-2 px-4 w-full cursor-pointer">logout</button>
          </form>
        </div>
        }
        </div>
    )
}