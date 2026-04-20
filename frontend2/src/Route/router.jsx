import React from 'react';

import { BrowserRouter, Routes, Route  } from 'react-router-dom';
import LayoutMain from '../Layout/layout.jsx';
import AuthLayout from '../Layout/AuthLayout.jsx';
import Home from '../pages/home.jsx';
import Login from '../pages/login.jsx';
import Register from '../pages/register.jsx';
const Router =()=>{
    return(
        <>
          <BrowserRouter>
          <Routes>
             <Route element={<LayoutMain/>} >
                <Route path='/' element={<Home/>}/>
             </Route>

             <Route element={<AuthLayout/>} >
                <Route path='/register' element={<Register/>}/>
                <Route path='/login' element={<Login/>}/>
             </Route>
          </Routes>
          </BrowserRouter>
        </>
    )
}
export default Router;