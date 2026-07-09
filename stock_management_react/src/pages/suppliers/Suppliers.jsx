import {useContext, useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom';
import {AppContext} from '../../Context/AppContext.jsx'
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
export default function Suppliers(){
    const initialState={
        'name':'',
        'phone':'',
        'address':'',
        'email':'',
    };
   const [form, setForm]=useState(initialState);
   const [errors, setErrors]=useState(initialState);
    const columns=[ 
       { header:"Name",
        key:"name"
       },
       { header:"Phone",
        key:"phone",
       },
        {header:"Email",
         key:"email"
        },
        {header:"Address",
            key:"address"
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
      key :'name',
      label:'Product Name',
      type:'text',
      placeholder:"Enter supplier name"
      
     },
      {
      key :'email',
      label:'Email',
      type:'email',
      placeholder:"Enter supplier email"
      
     },
      {
      key :'phone',
      label:'Phone',
      type:'text',
      placeholder:"Enter phone number"
      
     },
      {
      key :'address',
      label:'Address',
      type:'text',
      placeholder:"Enter Address"
     }

    ];
    const {token}=useContext(AppContext);
    const [suppliers, setSuppliers]=useState([]);
    const [current, setCurrent]=useState(1);
    const [lastPage, setLastPage]=useState(1);
    const[search, setSearch]=useState('');
    const [open, setOpen]=useState(false);
    // const [openUpdate, setOpenUpdate]=useState(false);
    const [updateData, setUpdateData]=useState();
    const [openDelete, setOpenDelete]=useState(false);
    const [deleteData, setDeleteData]=useState();
    const navigate=useNavigate();
    async function getData(selected_search , page){
        const res=await fetch(`/api/supplier?search=${selected_search}&page=${page}`, {
            method:'get',
            headers:{
                 Authorization:`Bearer ${token}`
            }
        });
        const data=await res.json();
        if(res.ok){
           setSuppliers(data.data);
           setCurrent(data.current_page);
           setLastPage(data.last_page); 
        }
       }
            useEffect(()=>{
        getData(search , current);
        }, [search ,current]);
    async function handleForm(e){
      e.preventDefault();
      const response= await fetch("/api/supplier", {
            method:"POST",
            body: JSON.stringify(form),
                      headers:{
                 Authorization:`Bearer ${token}`
            }
        });
        const data = await response.json();
           if(response.ok){
            console.log(data);
            getData(search , current);
            setOpen(!open);
            navigate('/suppliers');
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
      const response= await fetch(`/api/supplier/${updateData.id}`, {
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
            navigate('/suppliers');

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
            title='Add New Product'
            subtitle='Fill in the product details below to add a new product to your inventory.'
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
                        title='supplier'
                        path='supplier'
                        item={deleteData}
                        close={()=>{
                            setOpenDelete(!openDelete);
                        }}
                        submit={()=>getData(search, current)}
            />}
        <Navbar/>
        <Sidebar/>
        <div className="container relative">
        <div className="flex justify-between mb-8">
        <Header
        title='Suppliers'
        subtitle='Manage your supplier inventory and catalog'
        />
        <div className="flex gap-4">
           <AddButton
             text='Add Supplier'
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
        data={suppliers}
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