import React from 'react';
import { FaUser } from "react-icons/fa";
import { FaHome } from "react-icons/fa";
import img from '../assets/anhxin.png';
const headers123 = () => {
    return (
        <>
        <div name="khung_tren" className="bg-black text-white h-11 py-2 px-4 md:px-10 flex justify-between items-center text-sm font-semibold">
            <div className="flex gap-6 font-bold text-lg ">
            <a href="/login" className="hover:text-red-500 transition">Login</a>
            <a href="/signup" className="hover:text-red-500 transition">Sign Up</a>
            </div>

            <div className="hidden md:flex gap-4">
            <span className="cursor-pointer hover:text-red-500">Instagram</span>
            <span className="cursor-pointer hover:text-red-500">Facebook</span>
          </div>
           
      </div>

      <div name="khung_giua" className='bg-white h-25 flex items-center gap-5 px-10 '>
        {/* khung logo */}
        <div className='w-60 flex items-center gap-2'>
            <div className="text-red-500 border-2 border-red-500 p-1 rounded-lg">Logo</div>
            <div className="font-bold text-xl">Grocery</div>
        </div>

        {/* khung tìm kiếm */}
        <div className='flex-1 max-w-3xl h-12 flex border border-gray-200 rounded-lg overflow-hidden'>
          <div className="px-4 bg-gray-50 flex items-center text-sm border-r">All Categories</div>
            <input type="text" placeholder="Search..." className="flex-1 px-4 outline-none" />
            <button className="bg-[#00d084] text-white px-5">Search</button>
        </div>

         {/* khung liên hệ và giỏ hàng */}
        <div className='w-60 h-full  flex justify-center items-center gap-6'>
            <div className="">
                <p className="text-[10px] text-gray-400 font-bold">CALL US</p>
                <p className="font-bold">555 51243</p>
            </div>
            
            <div className="">
                <p className="text-[10px] text-gray-400 font-bold">My Cart</p>
                <div className=" text-black font-bold"> $0.0</div>
            </div>
        </div>
      </div>

      <div name="khung_duoi" className='bg-black h-20 flex items-center px-0'>
        {/* Nút All Categories màu đỏ */}
      <button className="bg-[#ff2d46] text-white h-full px-10 font-bold flex items-center gap-2">
        <span>☰</span> ALL CATEGORIES
      </button>

      {/* Các Link điều hướng */}
      <nav className="flex gap-8 px-20 text-white font-semibold text-[20px]">
        <a href="#" className="hover:text-red-500">Bột Giặt</a>
        <a href="#" className="hover:text-red-500">Sửa tắm</a>
        <a href="#" className="hover:text-red-500 uppercase">Nước uống</a>
        <a href="#" className="hover:text-red-500 uppercase">Mỳ gói</a>
        <a href="#" className="hover:text-red-500 uppercase">đồ ăn vật</a>
        <a href="#" className="hover:text-red-500 uppercase">Dung dịch tẩy rửa</a>
        <a href="#" className="hover:text-red-500 uppercase">Đồ gia dụng</a>
        <a href="#" className="hover:text-red-500 uppercase">đồ gia vị</a>

      </nav>
      </div>
           
        </>
    )
}

export default headers123
