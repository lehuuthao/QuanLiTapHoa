import React from 'react';

import {Outlet} from 'react-router-dom';
import Heade from '../Header/header.jsx';
import Footer from '../Footer/footer.jsx';
import {Toaster} from "sonner"

const LayoutMain=()=>{
    return (
        <>
          <header  className='bg-black/95  top-0 w-full h-56'>
            <Heade/>
          </header>

          <main className="layoutMain">
             <Outlet/>
              <Toaster 
        position="top-right"
        richColors
        closeButton
        style={{top:"100px"}}
      />
         </main>

         <footer className='bg-white h-100'>
          <Footer/>
         </footer>

        </>
    )
}

export default LayoutMain;