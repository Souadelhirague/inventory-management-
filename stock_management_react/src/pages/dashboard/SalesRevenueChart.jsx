import{AreaChart, Area, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid} from "recharts";
import {useContext, useEffect, useState} from 'react'
import {AppContext, AppProvider} from '../../Context/AppContext.jsx'
import {useNavigate} from 'react-router-dom'
export default function SalesRevenueChart(){
       const {token}=useContext(AppContext); 
       const [sales, setSales]=useState();
      const [filter, setFilter]=useState('this year');
    //   const [data, setData]=useState({month:'',total:''});
      const navigate=useNavigate();
    async function handaleFilter(selectedFilter){
        
        const res= await fetch(`/api/dashboard/${selectedFilter}`,{
            method:'get',
                 headers:{
            Authorization:`Bearer ${token}`,
        }
        });
        const datas=await res.json();
        setSales(datas); 
        console.log(sales);
        console.log(datas);
    }
    useEffect(()=>{
    handaleFilter(filter)
    }, [filter])
    return(
        <div className="mt-12 p-8 relative flex flex-col gap-8">
            <form className="mb-2">
                <select name="filter"onChange={(e)=>{
                    setFilter(e.target.value)
                }} className=" outline-none absolute right-2 top-1 p-2 h-[40px] text-white text-[16px] bg-green-900 rounded-xl cursor-pointer "> 
                <option value="this year">this year</option>
                <option value="this week">this week</option>
                <option value="this month">this month</option>
                </select>
            </form>
        <div style={{width: "95%", height:300}}>
           <ResponsiveContainer>
            <AreaChart data={sales}>
                <CartesianGrid strokeDasharry="3 3"/>
                <XAxis dataKey="label"/>
                <YAxis/>
                <Tooltip/>
                <legend/> 
                <Area type="monotone" dataKey="total" stroke="#3b82f6" name="total" fill="#3b82f6" />
                {/* <Area type="monotone" dataKey="revenue" stroke="#10b981" name="revenue" fill="#10b981"/> */}
            </AreaChart>
            </ResponsiveContainer>
        </div></div>
    );
}