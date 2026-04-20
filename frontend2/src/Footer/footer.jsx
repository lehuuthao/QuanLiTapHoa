import React from 'react';

const Footermain =()=>{
    return(
        <>
         <div className="layout-content-container max-w-[960px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 text-primary">
          <span className="material-symbols-outlined text-2xl">Store</span>
          <span className="text-[#111318] dark:text-white font-bold text-lg">E-Store</span>
          </div>
          <p className="text-[#637088] dark:text-gray-400 text-sm">
                              Những nơi bạn có thể tìm thấy sản phẩm tốt hơn 
                          </p>
            
          </div>
          <div className="flex flex-col gap-3">
          <h4 className="text-[#111318] dark:text-white font-bold text-sm">Shop</h4>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">New Arrivals</a>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">Best Sellers</a>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">Sale</a>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">All Products</a>
          </div>
          <div className="flex flex-col gap-3">
          <h4 className="text-[#111318] dark:text-white font-bold text-sm">Support</h4>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">Help Center</a>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">Returns</a>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">Shipping Info</a>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">Contact Us</a>
          </div>
          <div className="flex flex-col gap-3">
          <h4 className="text-[#111318] dark:text-white font-bold text-sm">Company</h4>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">About Us</a>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">Careers</a>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">Blog</a>
          <a className="text-[#637088] dark:text-gray-400 text-sm hover:text-primary" href="#">Privacy Policy</a>
          </div>
          </div>
          <div className="layout-content-container max-w-[960px] mx-auto mt-12 pt-8 border-t border-[#f0f2f4] dark:border-[#2a3441] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#637088] dark:text-gray-500 text-sm">© 2024 E-Store Inc. All rights reserved.</p>
          <div className="flex gap-6">
          <a className="text-[#637088] dark:text-gray-500 text-sm hover:text-primary" href="#">Terms</a>
          <a className="text-[#637088] dark:text-gray-500 text-sm hover:text-primary" href="#">Privacy</a>
          <a className="text-[#637088] dark:text-gray-500 text-sm hover:text-primary" href="#">Cookies</a>
          </div>
          </div>
        
        </>
    )
}
export default Footermain;