export default function Search({onchange}){
    return (
        <div className="flex items-center relative p-2 ring-0 bg-green-200 rounded-xl text-zinc-900 
                              w-[50%] focus-within:ring-1 ring-green-300">   
          <i className='fa-solid fa-magnifying-glass absolute left-2 mr-4 text-zinc-600' ></i>
          <input type="text" name="" id=""  className="outline-none ml-6 "
          onChange={onchange}
          placeholder='Search products...'/>
          
        </div>
    )
}