import React, { useState } from 'react';
import axios from 'axios';
import imagelogo from "../../public/6213932.jpg";
import { useForm } from 'react-hook-form';
const dangky =()=>{
     const {
        register,
        handleSubmit,
        watch,
        formState:{errors}
     } = useForm({
        defaultValues:{
            name:'',
            email:'',
            ngaysinh:'',
            gioitinh:'',
            matkhau:'',
            dlmatkhau:''
        }

     });


     
        const handle_onclick=async(data)=>{
        
            try{
                const res = await axios.post("http://localhost:4000/api/v1/auth/register",data);
                console.log("đăng ký thành công", res.data);

            }catch (error) {
                if(error.response.status===400)
                    console.log("lỗi dữ liệu");
            }
        }

    

    


    return(
        <>
          <div name="register" className='min-h-screen w-screen flex justify-center items-center bg-cover bg-center bg-no-repeat'
           style={{
            backgroundImage:`url(${imagelogo})`
           }}
            >
              <form onSubmit={handleSubmit(handle_onclick)} action="">
              <div name="khungRegister" className='bg-cornflower-blue-1900 opacity-70 z-10 p-10 rounded-lg w-[400px] flex justify-center  flex-col gap-4'>
                      <h2 className='flex justify-center text-white tracking-light text-[32px] font-bold '>Register</h2>
                    <div name="khunginput" className="">
                        <input  required  className='bg-cornflower-blue-1400 rounded-full w-full py-2 px-2 text-white'  name='name' {...register('name', { required: true })} type="text" placeholder="Name"/>
                    </div>

                    <div className="khunginput">
                        <input  required  className='bg-cornflower-blue-1400 rounded-full w-full py-2 px-2 text-white' name="email" {...register('email', { required: true })} type="email" placeholder="Email"/>
                    </div>

                    <div className="khunginput">
                      
                        <input  required  className='bg-cornflower-blue-1400 rounded-full w-full py-2 px-2 text-white'  name='matkhau' {...register('matkhau', { required: true })} type="password" placeholder="mật khẩu"/>
                    </div>

                    <div className="khunginput">
                      
                        <input required  className='bg-cornflower-blue-1400 rounded-full w-full py-2 px-2 text-white'  name='dlmatkhau' {...register('dlmatkhau', { required: true })} type="password" placeholder="điền lại mật khẩu"/>
                    </div>

                    <div className='khungpick'>
                        <div className="khunginputDate">
                            <input required className='bg-cornflower-blue-1400 rounded-full w-full py-2 px-2 text-white'  name='ngaysinh' type="date" placeholder="NgaySinh"
                            {...register('ngaysinh',{required:true})}
                            />
                        </div>

                        <select name="" id=""  className='mt-3 text-white w-full border-b border-white'
                        {...register('gioitinh',{required:true})}
                        >
                            <option value="" className='text-black' disabled>chọn gioi tinh</option>
                            <option value="nam"className='text-black' >Nam</option>
                            <option value="nu" className='text-black' >Nữ</option>
                            <option value="khac" className='text-black'  >khac</option>
                        </select>
                    </div>
                    <button type='submit' className="bg-cornflower-blue-2000 rounded-full text-white font-bold h-9 " >Register</button>
                    <div className="text-[15px] text-white flex justify-center gap-2">
                        <p>Bạn đã có tài khoản</p>
                        <a href='/login' className="text-cornflower-blue-2000 hover:underline">Đăng nhập</a>
                    </div>
                   
               </div>
              </form>
          </div>
        </>
    )
}
export default dangky;