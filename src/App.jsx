import { Routes,Route } from 'react-router-dom';
import Home from './users/pages/Home';
import './App.css'
import AllBooks from './users/pages/AllBooks'
import Auth from './users/pages/Auth';
import Contact from './users/pages/Contact';
import Viewbook from './users/pages/Viewbook';
import Carier from './users/pages/Carier';
import Preloader from './users/components/Preloader';
import Profile from './users/pages/Profile';
import Paymentsuccess from './users/pages/Paymentsuccess';
import Paymenterror from './users/pages/Paymenterror';
import  AdminHome from './admin/pages/AdminHome';
import AdminBooks from './admin/pages/AdminBooks';
import AdminCareers from './admin/pages/AdminCareers';
import AdminSettings from './admin/pages/AdminSettings';
import { useEffect, useState } from 'react';
import EditProfile from './users/pages/EditProfile';
function App() {
const[isLoading,setIsLoading]=useState(false)
useEffect(()=>{
  setTimeout(()=>{
    setIsLoading(true)
  },5000)
}, [])   // correct
  

  return (
    <>
  
     <Routes>
     <Route path='/' element={isLoading?<Home/>:<Preloader />}/>

<Route path='/register' element={<Auth register />} />

<Route path='/login' element={<Auth  />} />
<Route path='/profile' element={<Profile/>}/>

<Route path='/allbooks' element={<AllBooks/>} />

<Route path='/contact' element={<Contact/>} />

<Route path='/career' element={<Carier/>} />

<Route path='/edit'element={<EditProfile/>}/>
<Route path='/viewbook/:id' element={<Viewbook/>} />

<Route path='/payment-success' element={<Paymentsuccess/>} />

<Route path='/payment-error' element={<Paymenterror/>} />



  
    <Route path='/admin-home' element={<AdminHome/>} />
    <Route path='/admin-books' element={<AdminBooks/>} />
    <Route path='/admin-careers' element={<AdminCareers/>} />
    <Route path='/admin-settings' element={<AdminSettings/>} />
  


     </Routes>
    </>
  )
}

export default App
