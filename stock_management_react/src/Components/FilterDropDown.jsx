export default function FilterDropDown({data, onchange}){
    return (
                <div className="w-[30%]">
            <select className="w-full rounded-xl text-zinc-900 outline-none p-2 border-1 border-zinc-400" name="filter" id=""
             onChange={onchange}>
              <option value='0'>All</option>
                {data.map((item)=>(
                <option key={item.id} value={item.id}>{item.name}</option>
                ))}
            </select>
          </div>
    )
}