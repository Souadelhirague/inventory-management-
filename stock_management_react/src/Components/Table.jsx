import Status from '../Components/Status.jsx'
import UpdateCard from '../Components/UpdateCard.jsx'
import {useState, useContext} from 'react';
import {AppContext} from '../Context/AppContext.jsx'
import DeleteConfirmationModal from '../Components/DeleteConfirmationModal'
export default function Table({columns, data}){
    const [openUpdate, setOpenUpdate]=useState(false);
    const [upData, setUpData]=useState([]);
    const [openDelete, setOpenDelete]=useState(false);
    const {token}=useContext(AppContext);
    const [deletePro, setDeletePro]=useState()
   
    return (
        <>
       {/* { openUpdate && <UpdateCard
                 item={upData}
                 close={()=>{
                    setOpenUpdate(!openUpdate)
                 }}/>}
        { openDelete && <DeleteConfirmationModal
                        title='product'
                        path='product'
                        item={deletePro}
                        close={()=>{
                            setOpenDelete(!openDelete);
                        }}
            />} */}
       <table className='border-collapse border border-zinc-300 rounded-2xl w-[90%] mb-8 '>
        <thead>
        <tr>
         {columns.map((column)=>(
            <th key={column.key} className='border border-zinc-300 w-1/6 bg-zinc-50 p-4'>{column.header }</th>
           
         ))}
        </tr>
        </thead>
        <tbody>
            {data.map((item)=>( 
               <tr key={item.id}>
                {columns.map((column)=>(
                  
                <td key={column.key} className={column.render?"":'p-4 bg-transparent w-1/6 text-zinc-800'}>{column.render?column.render(item):column.subData?item[column.subData][column.key]:item[column.key]}</td>
               ) )}
               </tr> 
            ))}




            {/* {td.map((prod)=>(   
                <tr key={prod.id}>
                <td className='p-4 bg-transparent w-1/6 text-zinc-800'>{prod.name}</td>
                 <td className='p-4 bg-transparent w-1/6 text-zinc-800 flex justify-start items-center'>{prod.category.name}</td>
                 <td className='p-4 bg-transparent w-1/6 text-zinc-800'>{prod.price}</td>
                 <td className='p-4 bg-transparent w-1/6 text-zinc-800 flex justify-start items-center'>{prod.stock} </td>
                 <td className='p-4 bg-transparent w-1/6 text-zinc-800'><Status status={prod.status}/></td>
                 <td className='p-4 bg-transparent w-1/6 text-zinc-800 flex justify-start items-center gap-12'>
                 
                 <i className="fa-regular fa-trash-can text-red-500 cursor-pointer"
                  onClick={()=>{ 
                    setOpenDelete(!openDelete);
                   setDeletePro(prod);
                  }}
                 ></i><i className="fa-regular fa-pen-to-square text-blue-500 cursor-pointer" onClick={()=>{
                    setOpen(!open);
                    setUpData(prod);
                 }}></i>
                 </td>

            </tr>
              
            ))} */}
           
        </tbody>
       </table>
       </>
    )
}