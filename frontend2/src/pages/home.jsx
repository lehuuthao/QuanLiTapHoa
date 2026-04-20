import React from 'react';
import { useEffect } from "react";

import { toast } from "sonner";
const Home =()=>{
const notify = () => toast.success("Chào thảo đã tử vì đạo");

    return(
         <div className="flex flex-col lg:flex-row gap-6 bg-gray-50 p-6 font-sans ">
  
            <aside className="w-full lg:w-1/4 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mx-auto max-w-7xl min-h-[550px]">
              <nav className="flex flex-col">
                <a href="#" className="group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 hover:bg-[#ef263c]">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl text-gray-600 group-hover:text-white transition-colors">🍼</span>
                    <span className="text-2xl text-gray-600 group-hover:text-white transition-colors">Baby Care</span>
                  </div>
                </a>
                
                <a href="#" className="group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 hover:bg-[#ef263c]">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl text-gray-600 group-hover:text-white transition-colors">🧹</span>
                    <span className="text-2xl text-gray-600 group-hover:text-white transition-colors">Cleaning</span>
                  </div>
                </a>

                <a href="#" className="group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 hover:bg-[#ef263c]">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl text-gray-600 group-hover:text-white transition-colors">🍞</span>
                    <span className="text-2xl text-gray-600 group-hover:text-white transition-colors">Dairy & Bakery</span>
                  </div>
                </a>

                <a href="#" className="group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 hover:bg-[#ef263c]">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl text-gray-600 group-hover:text-white transition-colors">🍎</span>
                    <span className="text-2xl text-gray-600 group-hover:text-white transition-colors">Fruits</span>
                  </div>
                </a>

                <a href="#" className="group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 hover:bg-[#ef263c]">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl text-gray-600 group-hover:text-white transition-colors">☰</span>
                    <span className="text-2xl text-gray-600 group-hover:text-white transition-colors">More Categories</span>
                  </div>
                </a>
              </nav>
            </aside>

            <main className="flex-1 bg-[#007bff] rounded-3xl p-8 lg:p-16 flex flex-col lg:flex-row items-center justify-between relative overflow-hidden min-h-[450px]">
              
              <div className="z-10 text-white space-y-6 text-center lg:text-left">
                <p className="text-xl lg:text-2xl font-medium opacity-90">Grocery Just $5</p>
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">Daily Household</h1>
                <p className="text-xl lg:text-2xl opacity-90">Minimum 40% Off Every Day</p>
                
                <button className="mt-4 px-8 py-3 bg-[#00d084] hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors duration-200"
                onClick={()=>{notify();}}
                >
                  Shop Now
                </button>
              </div>
               
              <div className="mt-12 lg:mt-0 relative flex items-end gap-2">
                  <div className="w-32 h-48 bg-gray-200 rounded shadow-2xl transform -rotate-6 translate-y-4">
                      <img src="https://via.placeholder.com/150x250" alt="Cereal" className="w-full h-full object-cover rounded" />
                  </div>
                  <div className="w-40 h-64 bg-white rounded shadow-2xl z-20">
                      <img src="https://via.placeholder.com/200x350" alt="Milk" className="w-full h-full object-cover rounded" />
                  </div>
              </div>

              <div className="hidden lg:flex flex-col gap-2 absolute right-0 top-1/4 translate-x-2">
                  <button className="bg-[#2d3436] text-white text-[10px] p-2 rounded-l-md flex items-center gap-2">
                      <span>Browse Demos</span>
                  </button>
                  <button className="bg-[#2d3436] text-white text-[10px] p-2 rounded-l-md flex items-center gap-2">
                      <span>Buy Now!</span>
                  </button>
              </div>

            </main>
      </div>

    )
}
export default Home;
