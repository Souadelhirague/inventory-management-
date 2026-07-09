import {BrowserRouter, Routes, Route} from 'react-router-dom'
import {useContext, useState} from 'react'
import {AppContext} from './Context/AppContext.jsx'
import Login from './pages/user/Login';
import Dashboard from './pages/dashboard/Dashboard';
import Products from './pages/products/Products';
import Suppliers from './pages/suppliers/Suppliers';
import Purchases from './pages/purchases/Purchases';
import Sales from './pages/sales/Sales';
import Report from './pages/reports/Report';
import './App.css'
export default function App(){
 const {user}=useContext(AppContext);
  return(
    
    <BrowserRouter>
    <Routes>
    <Route path="/dashboard"element={user?<Dashboard/>:<Login/>}></Route>
    <Route path="/login"element={<Login/>}></Route>
    <Route path="/products"element={<Products/>}></Route>
     <Route path="/purchases"element={<Purchases/>}></Route>
    <Route path="/sales"element={<Sales/>}></Route>
    <Route path="/suppliers"element={<Suppliers/>}></Route> 
    <Route path="/reports"element={<Report/>}></Route>
    </Routes>
    </BrowserRouter>
  )
}
