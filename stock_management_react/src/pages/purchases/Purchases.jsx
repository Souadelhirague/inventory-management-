import {useContext, useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom';
import {AppContext} from '../../Context/AppContext.jsx'
import {ProductContext} from '../../Context/ProductContext.jsx'
import {SupplierContext} from '../../Context/SupplierContext.jsx'
import Navbar from '../../Components/Navbar.jsx'
import Sidebar from '../../Components/Sidebar.jsx'
import '../../App.css'
import Header from '../../Components/Hearder.jsx'
import AddButton from '../../Components/AddButton.jsx'
import AddCard from '../../Components/AddCard.jsx'
import Table from '../../Components/Table.jsx'
import FilterDropDown from '../../Components/FilterDropDown.jsx'
import Search from '../../Components/Search.jsx'
import PrevButton from '../../Components/PrevButton.jsx'
import NextButton from '../../Components/NextButton.jsx'
import DeleteConfirmationModal from '../../Components/DeleteConfirmationModal'
import UpdateCard from '../../Components/UpdateCard.jsx'
import InputField from '../../Components/InputField';
import SelectField from '../../Components/SelectField';
import TableActions from '../../Components/TableActions';
import ModalHead from '../../Components/ModalHead.jsx';
import Modal from '../../Components/Modal.jsx';
import Status from '../../Components/Status.jsx';
export default function Purchases(){
     const [category, setCategory]=useState([]);
    const initialState={
        'product_id':'',
        // 'supplier_id':'',
        'stock':'',
        'unit_cost':'',
    };
   const [form, setForm]=useState([initialState]);
   const [errors, setErrors]=useState(initialState);
    const columns=[ 
       { header:"Supplier",
        key:"name",
        subData:"supplier",
       },
        {header:"Items",
         key:"total_items"
        },
        {header:"Total",
            key:"total_price",
           
        },
        {header:"Date ",
            key:"created_at",
           
        },
        {header:"Actions",
          key:"action",
         render:(item)=>(
            <TableActions
          item={item}
          openDelete={()=>{ 
                         setOpenDelete(!openDelete);
                         setDeleteData(item)}}
          openUpdate={()=>{
                    setOpen(!open);
                    setUpdateData(item);}
          }
         />
         )
        }
    ];
     const InputCard=[
      {
      key :'unit_cost',
      label:'Unit Cost',
      type:'text',
      placeholder:"0.00"
      
     },
      {
      key :'stock',
      label:'Stock',
      type:'text',
      placeholder:"Enter Stock"
      
     },
         ];
    const {token}=useContext(AppContext);
    const {product}=useContext(ProductContext);
    const {supplier}=useContext(SupplierContext);
    const [purchase, setPurchases]=useState([]);
    const [current, setCurrent]=useState(1);
    const [lastPage, setLastPage]=useState(1);
    // const [category, setCategory]=useState([]);
    const [filter, setFilter]=useState(0);
    const [search, setSearch]=useState('');
    const [open, setOpen]=useState(false);
    const [updateData, setUpdateData]=useState();
    const [openDelete, setOpenDelete]=useState(false);
    const [deleteData, setDeleteData]=useState();
    const [selected_supplier, SetSelected_supplier]=useState('');
    const navigate=useNavigate();

    async function getData( selected_search, page){
        const res=await fetch(`/api/purchase?search=${selected_search}&page=${page}`, {
            method:'get',
            headers:{
                 Authorization:`Bearer ${token}`
            }
        });
        const purchases=await res.json();
        if(res.ok){
            console.log(purchases);
           setPurchases(purchases.data); 
           setCurrent(purchases.current_page);
           setLastPage(purchases.last_page); 
        }
    }
     useEffect(()=>{
        getData(search, current);
        }, [search, current]);
 async function handleForm(e){
      e.preventDefault();
    const info={
        supplier_id:Number(selected_supplier), 
        items:form.map(item => (
               {
                product_id: Number(item.product_id),
                stock: parseInt(item.stock),
                unit_cost: parseFloat(item.unit_cost)
               }
        )),
    };
      const response= await fetch("/api/purchase", {
            method:"POST",
            body: JSON.stringify(info),
                      headers:{
                 Authorization:`Bearer ${token}`
            }
        });
        const data = await response.json();
           if(response.ok){
            console.log(data);
            getData(search , current);
            setOpen(!open);
            navigate('/purchase');
            setForm(initialState);
            setErrors(initialState);
    }
        else{
            console.log(data);
            console.log(data.errors);
            setErrors(data.errors);
        } 
   }

       async function handleUpdateForm(e){
      e.preventDefault();
      const response= await fetch(`/api/purchase/${updateData.id}`, {
            method:"PUT",
            body: JSON.stringify(updateData),
                      headers:{
                 Authorization:`Bearer ${token}`
            }
        });
        const data = await response.json();
           if(response.ok){
            console.log(data);
            getData(search , current);
            setOpen(!open);
            setUpdateData();
            setErrors(initialState);
            navigate('/purchase');

            }
           else{
            console.log(data);
            setErrors(data.errors);
            }   
   }
    return(
        <>
          
        {open && <Modal> 
          <ModalHead
            title='Add New Purchase'
            subtitle='Fill in the purchase details below to add a new purchase to your inventory.'
            close={()=>{
            setOpen(false);
            // setForm(initialState); 
            updateData?setUpdateData():setForm(initialState);
            setErrors(initialState);
          }}
            />    
         <form className=" w-full text-zinc-950  mt-4 " onSubmit={updateData?handleUpdateForm:handleForm}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                {InputCard.map((item)=>( 
                      <InputField
                key={item.key}
                label={item.label}
                type={item.type}
                value={updateData?updateData[item.key]:form[item.key]}
                onchange={(e)=>{
                     updateData?setUpdateData({...updateData, [item.key]:e.target.value}) :setForm({...form, [item.key]:e.target.value})
                     }}
                placeholder={item.placeholder}
                error={errors[item.key] && errors[item.key][0]}
                /> 
                ))}
                <SelectField
                label='Product'
                value={updateData?updateData.product_id:form.product_id}
                data={product}
                title='select product'
                onchange={(e)=>{
                     updateData?setUpdateData({...updateData, product_id:e.target.value}) :setForm({...form, product_id:e.target.value})
                     }}
                error={errors.product_id && errors.product_id[0]}
                
                />
                <SelectField
                label='Supplier'
                value={updateData?updateData.supplier_id:selected_supplier}
                data={supplier}
                title='select supplier'
                onchange={(e)=>{
                     updateData?setUpdateData({...updateData, supplier_id:e.target.value}) :SetSelected_supplier(e.target.value)
                     }}
                error={errors.supplier_id && errors.supplier_id[0]}
                
                />
               </div> 
                <div className="flex justify-end gap-4 w-full ">
                     <button type="submit"onClick={()=>{
            setOpen(false);
            updateData?setUpdateData():setForm(initialState);
            setErrors(initialState);
          }} className='w-[20%] p-2  text-[16px] text-zinc-900 cursor-pointer font-semibold rounded-lg ring-1 ring-zinc-400 shadow-2xl bg-zinc-200 text-green-400 hover:bg-zinc-300'>cancel</button>
                     <button type="submit"className='w-[30%] p-2 bg-green-400 text-[16px] text-white cursor-pointer font-semibold rounded-lg focus:ring-1 focus:ring-green-500 focus:shadow-2xl focus:bg-transparent focus:text-green-400 hover:bg-green-500'>Add</button>
                 </div>
         </form>
        </Modal>
        }        
        { openDelete && <DeleteConfirmationModal
                        title='purchase'
                        path='purchase'
                        item={deleteData}
                        close={()=>{
                            setOpenDelete(!openDelete);
                        }}
                        submit={()=>getData( search, current)}
            />}
        <Navbar/>
        <Sidebar/>
        <div className="container relative">
        <div className="flex justify-between mb-8">
        <Header
        title='Purchases'
        subtitle='Manage your purchase inventory and catalog'
        />
        <div className="flex gap-4">
           <AddButton
             text='Add Purhase'
             icon='plus'
             onclick={()=>{
                setOpen(!open);
             }}
            />
        </div>
       </div>
        <form className="mb-10 flex items-center gap-10 w-[60%]">
          <Search
           onchange={(e)=>{
            setSearch(e.target.value)
           }}
          />
        </form>
        <Table 
        columns={columns}
        data={purchase}
        />
              <div className='absolute right-8 flex justify-center items-center mb-4 gap-4'>
               <PrevButton
                current={current}
                onclick={()=>{current>1 && setCurrent(current-1)}}
               />
               <NextButton
                 current={current}
                 lastPage={lastPage}
                 onclick={()=>{
                        current< lastPage && setCurrent(current+1)}}
               />
          <p className=""> {current}/{lastPage}</p>
       </div>
       </div> 
        </>
    )
}