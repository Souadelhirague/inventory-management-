import {useContext, useState} from 'react'
import {AppContext} from '../../Context/AppContext.jsx'
import Dashboard from '../dashboard/Dashboard';
import { useNavigate } from "react-router-dom";
import '../../App.css'
export default function Login(){
    const {user,setUser, token, setToken}=useContext(AppContext);   
    const [formData, setFormData]=useState({
        'email':'',
        'password':''
    });
   const [errors, setErrors]=useState({});
   const navigate=useNavigate();
   async function handelLogin(e){
      e.preventDefault();
      const res= await fetch("/api/login", {
            method:"POST",
            body: JSON.stringify(formData),
        });
        const data = await res.json();
        console.log(data);
        if(data.errors){
            setErrors(data.errors);
        }
        else{
            localStorage.setItem('token', data.token);
            setToken(data.token);
            navigate('/dashboard');
            console.log( data.token);
        }
    }
    return (
        
            <div className='flex items-center justify-center p-24'>
        <div className="flex flex-col items-center justify-start p-4 shadow-lg w-[350px]  
        bg-white/20 shadow-green-200/30 ring-2 ring-green-400  rounded-xl">
        <div className="flex flex-col gap-0.2 items-center">

        <h1 className="text-2xl mb-4">Welcome back</h1>
        <p className="text-[12px] text-zinc-500">sign in to your account to continue</p>
        </div>
        <form action=""className='flex flex-col gap-8 p-4 w-full h-full'onSubmit={handelLogin}>
         <div className="flex flex-col gap-2">
            <span className="text-[14px] font-medium">Email</span>
            <div className='p-2 bg-transparent ring-1 ring-zinc-500
         outline-none rounded-xl w-full text-zinc-50
        focus-within:ring-2 focus-within:ring-green-400 
        
         '> 
         <span><i className="fa-solid fa-envelope mr-2 text-zinc-900"></i></span>
         <input type="email" name="" id="" className='outline-none text-[14px] text-zinc-900' 
         value={formData.email}
         onChange={(e)=>{
            setFormData({...formData, email:e.target.value})
         }}
         

         placeholder='email@example.com' /> </div>
         {errors.email && <p className="text-red-500">{errors.email[0]}</p>}
         </div>
         <div className="flex flex-col gap-2">
         <span className="text-[14px] font-medium">Password</span>
         <div className='p-2 bg-transparent ring-1 ring-zinc-500
         outline-none rounded-xl w-full focus-within:ring-2 focus-within:ring-green-400 '> 
         <span><i className="fa-solid fa-lock mr-2"></i></span>
         <input type="password" name="" id=""className='text-[14px] outline-none'
         value={formData.password}
                  onChange={(e)=>{
            setFormData({...formData, password:e.target.value})
         }}
         placeholder='password'/> 
 </div>
 {errors.password && <p className="text-red-500">{errors.password[0]}</p>}
         </div>
    <div className="flex gap-2 items-center">
    <input type="checkbox" name="remember_me" className="rounded-xl"/><span className="mr-8 text-[14px]">Remember me</span>
     <a href="#"className="text-green-600 text-[12px] underline cursor-pointer hover:text-green-700">forgot your password ?</a>
         </div>
         <button type="submit" className='p-2 bg-green-400 text-[16px] text-white cursor-pointer font-semibold rounded-xl focus:ring-1 focus:ring-green-400 focus:shadow-2xl focus:bg-transparent focus:text-green-400'>login</button>
         </form>
        </div>
        </div>
    )
}