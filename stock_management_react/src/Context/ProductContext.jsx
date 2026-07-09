import {useContext,createContext,useEffect, useState} from 'react'
import {AppContext} from '../Context/AppContext.jsx'

export const ProductContext  = createContext();
export function ProductProvider({children}){
    const {token}=useContext(AppContext);
 const [product, setProduct]=useState();
 async function getProduct(){
           const res=await fetch('/api/product',{
            headers:{
            Authorization:`Bearer ${token}`,
        }
           });
           const products= await res.json();
           console.log(products);
          setProduct(products.data);
    }
    useEffect(()=>{
    getProduct();
    }, []);

    return(
    <ProductContext.Provider value={{product}}>
        {children}
    </ProductContext.Provider>
)
}