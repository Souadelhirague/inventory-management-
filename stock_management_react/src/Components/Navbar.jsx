import Userdropdown from './Userdropdown'
export default function Navbar(){
   
    return(
        <div className="flex justify-end items-center bg-green-100 shadow-sm shadow-zinc-200 border-b  border-zinc-300  p-4 pl-24 pr-2 ml-[200px]">
           {/* <form onSubmit={handelSearch} >
            
           <div className="ring-1 ring-zinc-300 rounded-md w-[300px] h-[40px] bg-zinc-50 p-2">
            <input type="text" name="search" className="outline-none w-full"placeholder="search products sales ..."/>
            </div> 
          </form> */}
          <div className="flex justify-center items-center gap-10 ">
           <div className='flex'>
            <i className='text-xl cursor-pointer text-zinc-700 fa-regular fa-bell'></i>
           <span className='relative bottom-2.5 right-1 w-4 h-4
            rounded-full bg-red-500 text-white text-center text-[10px]'>2</span>
            </div>
            <i className='text-xl cursor-pointer text-zinc-700 fa-regular fa-moon'></i>
          <Userdropdown/>
          </div>
        </div>
    )
}