export default function ({label, value, data, title, onchange, error}){
    return(
      <div className="">
                     <label className="mb-4 text-[16px] font-semibold text-green-600" >{label}</label>
                    <select 
                      value={value} 
                      onChange={onchange}
                         className="p-2  text-zinc-900 ring-1 ring-green-300 outline-none rounded-lg w-full shadow-green-100/30 shadow-xl
                      mt-2 focus-within:ring-1 focus-within:ring-green-400 focus:shadow-green-400/30 focus:shadow-lg">
                            <option value="" className="text-zinc-900 font-semibold">{title}</option>
                            {data && data.map((item)=>(
                            <option className="w-full" key={item.id} value={item.id}>{item.name}</option>
                            ))}
                     </select>
                     {error && <p className="text-red-500 text-[12px]">{error}</p>}
                </div>  
    )
}