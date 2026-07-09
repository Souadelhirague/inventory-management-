 import {useState, useContext} from 'react'
 import {CategoryContext} from '../Context/CategoryContext.jsx'
 import {useNavigate} from 'react-router-dom';
 import {AppContext} from '../Context/AppContext.jsx'
 export default function UpdateCard({item, formData, close}){
    const {category}=useContext(CategoryContext);
    const {token}=useContext(AppContext);
const [formProduct, setFormProduct]=useState({
        'name':item.name,
        'price':item.price,
        'minimum_stock':item.minimum_stock,
        'stock':item.stock,
        'category_id':item.category_id,
        'status':item.status,
    });
   const [errors, setErrors]=useState({
        'name':'',
        'price':'',
        'minimum_stock':'',
        'stock':'',
        'category_id':'',
        'status':'',
    });
   const navigate=useNavigate();
   async function handleProduct(e){
      e.preventDefault();
      const response= await fetch(`/api/product/${item.id}`, {
            method:"PUT",
            body: JSON.stringify(formProduct),
                      headers:{
                 Authorization:`Bearer ${token}`
            }
        });
        const data = await response.json();
           if(response.ok){
            console.log(data);
            navigate('/products');
            }
           else{
            console.log(data);
            // setErrors(data.errors);
            }   
   }
    return (
        <div className='fixed inset-0 backdrop-blur-sm bg-black/40 z-101  flex justify-center items-center'>
          <div className="w-[50%]  rounded-2xl bg-green-100 border-t-4 border-emerald-500 p-4" >
            <div className="flex flex-col gap-2">
                <h2 className="relative text-zinc-950 font-semibold text-[19px] ">Update Product <i className="fa-solid fa-xmark cursor-pointer absolute right-4" onClick={close}></i></h2>
                <p className="text-[16px] text-zinc-500">Fill in the product details below to update a product in your inventory.</p>            
            </div>
            
            <form className=" w-full text-zinc-950  mt-4 " onSubmit={handleProduct}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                 <div className="">
                     <label className="mb-4 text-[16px] font-semibold" >Product Name</label>
                     <input type="text"
                     value={formProduct.name}
                      onChange={(e)=>{
                       setFormProduct({...formProduct, name:e.target.value})
                     }} className="p-2  text-zinc-900 ring-1 ring-zinc-500 outline-none rounded-xl w-full
                      mt-2 focus-within:ring-2 focus-within:ring-green-400 focus:shadow-green-200/30 focus:shadow-lg" 
                     placeholder="Enter product name" />
                     {errors.name && <p className="text-red-500 text-[12px]">{errors.name[0]}</p>}
                 </div>
                 <div className="">
                  <label className="mb-4 text-[16px] font-semibold" >Price</label>
                  <input type="text" value={formProduct.price} onChange={(e)=>{
                    setFormProduct({...formProduct, price:e.target.value})}}
                    className="p-2 text-zinc-900 ring-1 ring-zinc-500
                     outline-none rounded-xl w-full mt-2
                     focus-within:ring-2 focus-within:ring-green-400
                     focus:shadow-green-200/30 focus:shadow-lg" placeholder="0.00"/>
                     {errors.price && <p className="text-red-500 text-[12px]">{errors.price[0]}</p>}
                 </div>
                 <div className="">
                     <label className="mb-4 text-[16px] font-semibold" >Category</label>
                     <select 
                      value={formProduct.category_id} 
                      onChange={(e)=>
                        setFormProduct({...formProduct, category_id:e.target.value})
                         }
                         className="p-2 text-zinc-900 ring-1 ring-zinc-500
                         outline-none rounded-xl w-full mt-2
                         focus-within:ring-2 focus-within:ring-green-400 focus:shadow-green-200/30 focus:shadow-lg">
                            <option value="" className="text-zinc-900 font-semibold">Select category</option>
                            {category && category.map((item)=>(
                            <option className="w-full" key={item.id} value={item.id}>{item.name}</option>
                            ))}
                     </select>
                     {errors.category_id && <p className="text-red-500 text-[12px]">{errors.category_id[0]}</p>}
                 </div>
                 <div className="">
                     <label className="mb-4 text-[16px] font-semibold" >Minimum Stock Level</label>
                     <input type="text" min="5" 
                        value={formProduct.minimum_stock} onChange={(e)=>{
                          setFormProduct({...formProduct, minimum_stock:e.target.value})}}
                        className="p-2 text-zinc-900 ring-1 ring-zinc-500
                            outline-none rounded-xl w-full mt-2
                            focus-within:ring-2 focus-within:ring-green-400 focus:shadow-green-200/30 focus:shadow-lg" placeholder="10"/>
                     {errors.minimum_stock && <p className="text-red-500 text-[12px]">{errors.minimum_stock[0]}</p>}
                 </div>
                 {/* <div className="">
                 <label className="mb-4 text-[16px] font-semibold" > Stock </label>
                 <input type="text" 
                    value={formProduct.stock} onChange={(e)=>{
                    setFormProduct({...formProduct, stock:e.target.value})}}
                    className="p-2 text-zinc-900 ring-1 ring-zinc-500
                      outline-none rounded-xl w-full mt-2
                      focus-within:ring-2 focus-within:ring-green-400 focus:shadow-green-200/30 focus:shadow-lg" placeholder="10"/>
                 </div> */}
 
                 {/* <div className="">
                  <label className="mb-4 text-[16px] font-semibold" >Status</label>
                     <select 
                      value={formProduct.status} 
                      onChange={(e)=>
                        setFormProduct({...formProduct, status:e.target.value})
                         }
                         className="p-2 text-zinc-900 ring-1 ring-zinc-500
                         outline-none rounded-xl w-full mt-2
                         focus-within:ring-2 focus-within:ring-green-400 focus:shadow-green-200/30 focus:shadow-lg">
                            <option value="" className="text-zinc-900 font-semibold"disabled>Select status</option>
                            <option className="w-full"  value='in stock'>In stock</option>
                            <option className="w-full"  value='low stock'>Low stock</option>
                            <option className="w-full"  value='out of stock'>Out of stock</option>
                            
                     </select>
                  {errors.status && <p className="text-red-500 text-[12px]">{errors.status[0]}</p>}
                 </div> */}
             </div> 
                <div className="flex justify-end gap-4 w-full ">
                     <button type="submit"onClick={close} className='w-[20%] p-2  text-[16px] text-zinc-900 cursor-pointer font-semibold rounded-xl ring-1 ring-zinc-400 shadow-2xl bg-zinc-200 text-green-400 hover:bg-zinc-300'>cancel</button>
                     <button type="submit"className='w-[30%] p-2 bg-green-400 text-[16px] text-white cursor-pointer font-semibold rounded-xl focus:ring-1 focus:ring-green-500 focus:shadow-2xl focus:bg-transparent focus:text-green-400 hover:bg-green-500'>Update</button>
                 </div>
         </form>
         </div>
        </div>
    )
}