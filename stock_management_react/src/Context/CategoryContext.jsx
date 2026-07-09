import {useContext,createContext,useEffect, useState} from 'react'
import {AppContext} from '../Context/AppContext.jsx'

export const CategoryContext  = createContext();
export function CategoryProvider({children}){
    const {token}=useContext(AppContext);
 const [category, setCategory]=useState();
 async function getCategory(){
           const res=await fetch('/api/category',{
            headers:{
            Authorization:`Bearer ${token}`,
        }
           });
           const categories= await res.json();
           console.log(categories);
          setCategory(categories.data);
    }
    useEffect(()=>{
    getCategory();
    }, []);

    return(
    <CategoryContext.Provider value={{category}}>
        {children}
    </CategoryContext.Provider>
)
}