export default function InputField({label, type, value, onchange, placeholder, error}){
    return(
        <div className="">
           <label className="mb-4 text-[17px] font-semibold text-green-600" >{label}</label>
                     <input type={type}
                      value={value}
                      onChange={onchange}
                       className="p-2  text-zinc-900 ring-1 ring-green-300 outline-none rounded-lg w-full shadow-green-100/30 shadow-xl
                      mt-2 focus-within:ring-1 focus-within:ring-green-400 focus:shadow-green-400/30 focus:shadow-lg" 
                      placeholder={placeholder} />
                    {error && <p className="text-red-500 text-[12px]">{error}</p>}
        </div>
    )
}