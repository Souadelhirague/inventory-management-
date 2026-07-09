 import {useState, useContext} from 'react'
 import {CategoryContext} from '../Context/CategoryContext.jsx'
 import {useNavigate} from 'react-router-dom';
 import {AppContext} from '../Context/AppContext.jsx'
 import InputField from '../Components/InputField';
  import SelectField from '../Components/SelectField';
 import Modal from '../Components/Modal.jsx';
 export default function AddCard({path, modalTitle, formData, close, formProduct, setFormProduct, errors, setErrors , children}){
    const {category}=useContext(CategoryContext);
    const {token}=useContext(AppContext);
   const navigate=useNavigate();
    return (
         <Modal>
            {children}
        </Modal>
    )
}