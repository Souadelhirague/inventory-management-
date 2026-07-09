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
import Status from '../../Components/Status.jsx';
export default function Products(){
     const [category, setCategory]=useState([]);
    const initialState={
        'name':'',
        'price':'',
        'minimum_stock':'',
        'stock':'',
        'category_id':'',
        'status':'',
    };
   const [form, setForm]=useState(initialState);
   const [errors, setErrors]=useState(initialState);
    const thead=[ 
        "Product",
        "Category",
        "Price",
        "Stock",
        "Status",
        "Actions"
    ];

    const columns=[ 
       { header:"Product Name",
        key:"name"
       },
       { header:"Price",
        key:"price",
       },
        {header:"Minimum Stock",
         key:"minimum_stock"
        },
        {header:"Stock",
            key:"stock"
        },
        {header:"Category",
            key:"name",
            subData:"category",
        },
         {header:"Status",
          key:"status",
         render:(item)=>(
         <Status stock={item.stock}
                minimum_stock={item.minimum_stock}
         />
         )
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
             placeholder:"Enter Product name"
      
         },
      {
      key :'price',
      label:'Price',
      type:'text',
      placeholder:"0.00"
      
     },
      {
      key :'minimum_stock',
      label:'Minimum Stock',
      type:'text',
      placeholder:"10"
      
     },
      {
      key :'stock',
      label:'Stock',
      type:'text',
      placeholder:"Enter Stock"
     },
         ];
    const {token}=useContext(AppContext);
    const [products, setProducts]=useState([]);
    const [current, setCurrent]=useState(1);
    const [lastPage, setLastPage]=useState(1);
    // const [category, setCategory]=useState([]);
    const [filter, setFilter]=useState(0);
    const [search, setSearch]=useState('');
    const [open, setOpen]=useState(false);
    const [updateData, setUpdateData]=useState();
    const [openDelete, setOpenDelete]=useState(false);
    const [deleteData, setDeleteData]=useState();
    const navigate=useNavigate();
    async function getData(filter_selected , selected_search , page){
        const res=await fetch(`/api/product?filter=${filter_selected}&search=${selected_search}&page=${page}`, {
            method:'get',
            headers:{
                 Authorization:`Bearer ${token}`
            }
        });
        const product=await res.json();
        if(res.ok){
           setProducts(product.data); 
           setCurrent(product.current_page);
           setLastPage(product.last_page); 
        }
    }
    async function getCategory(){
           const res=await fetch('/api/category',{
            headers:{
            Authorization:`Bearer ${token}`,
        }
           });
           const categories= await res.json();
           console.log(categories);
          setCategory(categories);
    }
    useEffect(()=>{
    getCategory();
    }, [])
     useEffect(()=>{
        getData(filter, search , current);
        }, [filter, search ,current]);


        async function handleForm(e){
      e.preventDefault();
      const response= await fetch("/api/product", {
            method:"POST",
            body: JSON.stringify(form),
                      headers:{
                 Authorization:`Bearer ${token}`
            }
        });
        const data = await response.json();
           if(response.ok){
            console.log(data);
            getData(filter, search , current);
            setOpen(!open);
            navigate('/products');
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
      const response= await fetch(`/api/product/${updateData.id}`, {
            method:"PUT",
            body: JSON.stringify(updateData),
                      headers:{
                 Authorization:`Bearer ${token}`
            }
        });
        const data = await response.json();
           if(response.ok){
            console.log(data);
            getData(filter, search , current);
            setOpen(!open);
            setUpdateData();
            setErrors(initialState);
            navigate('/product');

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
                <SelectField
                label='Category'
                value={updateData?updateData.category_id:form.category_id}
                data={category}
                title='select category'
                onchange={(e)=>{
                     updateData?setUpdateData({...updateData, category_id:e.target.value}) :setForm({...form, category_id:e.target.value})
                     }}
                error={errors.category_id && errors.category_id[0]}
                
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
                        title='product'
                        path='product'
                        item={deleteData}
                        close={()=>{
                            setOpenDelete(!openDelete);
                        }}
                        submit={()=>getData(filter, search, current)}
            />}
        <Navbar/>
        <Sidebar/>
        <div className="container relative">
        <div className="flex justify-between mb-8">
        <Header
        title='Products'
        subtitle='Manage your product inventory and catalog'
        />
        <div className="flex gap-4">
           <AddButton
             text='Add Product'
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
        data={products}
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
        

        {/* {
         open &&<AddCard
         path='product'
          close={()=>{
            setOpen(false)
            setFormProduct(initialProductState);
            setErrors(initialProductState);
          }}
          formProduct={formProduct}
          setFormProduct={setFormProduct}
          errors={errors}
          setErrors={setErrors}
         />
        }
        
        <Navbar/>
        <Sidebar/>
        <div className="container relative">
        <div className="flex justify-between mb-8">
        <Header
        title='Products'
        subtitle='Manage your product inventory and catalog'
        />
        <div className="flex gap-4">
           <AddButton
             text='Add Product'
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
         <FilterDropDown
          data={category}
          onchange={(e)=>{
            setFilter(e.target.value)
          }}
         />
        </form>
        <Table
         thead={thead}
         td={products}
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

       </div> */}
        </>
    )
}