import {useContext, useEffect, useState} from 'react'
import {AppContext, AppProvider} from '../../Context/AppContext.jsx'
import Navbar from '../../Components/Navbar.jsx'
import Sidebar from '../../Components/Sidebar.jsx'
import '../../App.css'
import MiniCard from '../../Components/MiniCard.jsx'
import SalesRevenueChart from './SalesRevenueChart.jsx'
import { use } from 'react'
import Header from '../../Components/Hearder.jsx'
import ButtonIcon from '../../Components/ButtonIcon.jsx'
import Button from '../../Components/Button.jsx'
export default function Dashboard(){
    const [sale, setSale]=useState();
    const {token}=useContext(AppContext);
    async function getData(){
        const res= await fetch('/api/dashboard',{
            method:'get',
                   headers:{
            Authorization:`Bearer ${token}`,
        }});
        const data=await res.json();
        // console.log(data);

        if(res.ok){
            setSale(data); 
        }
    }
    useEffect(()=>{
     getData();
    }, [])
    return(
        <>
        <Navbar/>
        <Sidebar/>
        <div className='container'>
           <div className="flex justify-between mb-8">
                 <Header
                 title='Dashboard'
                 subtitle="Welcome back! Here's what's happening with your inventory"
                 />
                 
                 <div className="flex gap-4">
                    <ButtonIcon
                        text='Last 30 days'
                        icon='calendar'
                     />
                     <Button
                    text='Generate Report'
                    />
                 </div></div>
                
         <div className=' grid grid-cols-4 gap-12 '>
          <MiniCard 
          title={sale?sale.total_revenue.title:''}
          value={sale?sale.total_revenue.total:''}
          percen="12,5%"
          icon="dollar"
          /> 
           <MiniCard 
          title={sale?sale.total_sales.title:''}
          value={sale?sale.total_sales.total:''}
          percen="12,5%"
          icon="dollar"
          />
           <MiniCard 
          title={sale?sale.total_products.title:''}
          value={sale?sale.total_products.total:''}
          percen="12,5%"
          icon="dollar"
          />
            <MiniCard 
          title={sale?sale.total_suppliers.title:''}
          value={sale?sale.total_suppliers.total:''}
          percen="12,5%"
          icon="dollar"
          />
          </div> 
          <SalesRevenueChart/>
        </div>
        
        </>
    )
}