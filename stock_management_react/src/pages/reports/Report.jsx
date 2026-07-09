import {useContext, useState} from 'react'
import {AppContext} from '../../Context/AppContext.jsx'
import Navbar from '../../Components/Navbar.jsx'
import Sidebar from '../../Components/Sidebar.jsx'
import '../../App.css'
export default function Report(){
    return(
        <>
        <Navbar/>
        <Sidebar/>
        </>
    )
}