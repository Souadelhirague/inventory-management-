import {useContext, useEffect, useState} from 'react'
export default function Status({stock, minimum_stock}){
//   const [status, setStatus]=useState('');
//   const [classStyle, setClassStyle]=useState('');
   const getStatus=()=>{
    if(stock > minimum_stock){
     return {status:"in stock", classStyle:` text-xs font-medium in`}
    }
    else if(stock === 0){
      return {status:"out of stock", classStyle:` text-xs font-medium out`}
    }
    else if(stock < minimum_stock && stock>0){
      return {status:"low stock", classStyle:` text-xs font-medium low`}
    }}
    const {status, classStyle}=getStatus();
    //  useEffect(()=>{
    //   getStatus();
    //  },[stock, minimum_stock]);
     const getIcon=()=>{
        switch (status) {
        case 'in stock':
            return ` fa-check`;
        case 'out of stock':
            return ` fa-triangle-exclamation`;
        case 'low stock':
           return ` fa-box-open `;
           default :
           return `border-blue-500 text-blue-500`}
    }
    return (
       <button className={`border-1 px-2.5 py-1.5 capitalize rounded-full ${classStyle}`}>
        <i className={`fa-solid ${getIcon()} mr-1`}></i>  {status} </button> 
    )
} 