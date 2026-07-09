import {useContext,} from 'react'
import {AppContext} from '../Context/AppContext';
import {useNavigate} from 'react-router-dom';
export default function DeleteConfirmationModal({title, path, item, close, submit, back}){
    const {token}=useContext(AppContext);
    const navigate=useNavigate();
    async function handleDelete(path, item){
        // e.preventDefault();
     const res=await fetch(`api/${path}/${item}`, {
        method:"DELETE",
         headers:{
                 Authorization:`Bearer ${token}`
            }
     });
     const deleteData= await res.json();
     if(res.ok){
      console.log('deleted');
     }
     
    }
    return (
        <div className='fixed inset-0 backdrop-blur-sm bg-black/40 z-101  flex justify-center items-center'>
          <div className="w-[30%] rounded-2xl bg-white border-t-4 border-red-300 p-4" >
            <div className="flex justify-center items-center gap-2">
                <div className="w-10 h-10 bg-red-100 rounded-full flex justify-center items-center ">
                  <span><i className="fa-solid fa-triangle-exclamation text-xl text-red-600"></i></span>
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 capitalize">Delete {title}</h3>
            </div>
            <p className="text-zinc-500 font-semibold mb-4">Are you sure you want to delete {item.name} ?</p>
             <div className="flex justify-end gap-8">
             <button type="submit"onClick={async ()=>{ 
                 await handleDelete(path, item.id);
                          submit();
                          close();
                  }} className='w-[30%] p-2 bg-red-500 text-[16px] text-white cursor-pointer font-semibold rounded-lg hover:bg-red-600 '>Delete</button>
             <button type="submit"onClick={close} className='w-[20%] p-2  text-[16px] text-zinc-900 cursor-pointer font-semibold rounded-lg ring-1 ring-zinc-400  bg-zinc-200  hover:bg-zinc-50'>cancel</button>
             </div>
            </div>
            </div>
   )
}