import {useContext,createContext,useEffect, useState} from 'react'
import {AppContext} from '../Context/AppContext.jsx'

export const SupplierContext  = createContext();
export function SupplierProvider({children}){
    const {token}=useContext(AppContext);
 const [supplier, setSupplier]=useState();
 async function getSupplier(){
           const res=await fetch('/api/supplier',{
            headers:{
            Authorization:`Bearer ${token}`,
        }
           });
           const suppliers= await res.json();
           console.log(suppliers);
          setSupplier(suppliers.data);
    }
    useEffect(()=>{
    getSupplier();
    }, []);

    return(
    <SupplierContext.Provider value={{supplier}}>
        {children}
    </SupplierContext.Provider>
)
}