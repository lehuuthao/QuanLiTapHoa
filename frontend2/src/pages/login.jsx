import React, { useState } from 'react';
import {useForm} from 'react-hook-form';
import axios from 'axios';
import imagelogo from "../../public/6213932.jpg";
import {useNavigate} from 'react-router-dom';

const dangnhap =()=>{
    const navigate = useNavigate();

    const {
        register, // Hàm để đăng ký các trường input
        handleSubmit,// Hàm để xử lý khi form được submit
        watch, // Hàm để theo dõi giá trị của các trường input
         formState:{errors} // Đối tượng chứa thông tin về lỗi của form
        } = useForm({
            defaultValues:{
                name:'',
                matkhau:''
            }
        });
        
        
    const HandleonSubmit = async (data) => {
        try {          // Gửi yêu cầu đăng nhập đến backend
          const response = await axios.post('http://localhost:4000/api/v1/auth/login', {
            username: data.name,
            password: data.matkhau
        });
            // Xử lý phản hồi từ backend
            console.log('Login successful:', response.data);
            // Điều hướng đến trang chủ hoặc trang dashboard sau khi đăng nhập thành công
            navigate('/');
            // Lưu token hoặc thông tin người dùng vào localStalorage hoặc state
        } catch (error) {
          console.error('Login failed:', error);
        if(error.response.status===404){
          alert(error.response.data.message);
}
          // Hiển thị thông báo lỗi cho người dùng
        }
        
    }
    
    return(
        <>
          <div name="login" className=" min-h-screen w-screen flex justify-center items-center bg-cover bg-center bg-no-repeat"
           style={{
            backgroundImage:`url(${imagelogo})`
           }}
            >
             <form action="" onSubmit={handleSubmit(HandleonSubmit)}>
              <div name="khunglogin" className='bg-cornflower-blue-1900 opacity-70 z-10 p-10 rounded-lg flex justify-center flex-col gap-4'>              
                      <h2 className='flex justify-center text-white tracking-light text-[32px] font-bold '>
                        welcome to back</h2>
                       
                    <div name="khunginput" className="">
                        <label htmlFor="name" className="text-white text-base font-medium">Username</label>
                        <input id="name" required className='border-b-2 border-solid border-white rounded-full w-full py-2 px-2 text-white'  name="name" type="text" placeholder="Nhập tên"
                        {...register('name',{required:true})}
                        />
                    </div>
                    <div name="khunginput" className="">
                        <label htmlFor='password' className="text-white text-base font-medium">Password</label>
                        <input id='password' required className='border-b-2 border-solid border-white rounded-full w-full py-2 px-2 text-white '  name='matkhau' type="password" placeholder="Nhập mật khẩu"
                        {...register('matkhau',{required:true})}
                        />
                    </div>
                    
                    <button type="submit" className="bg-cornflower-blue-2000 rounded-full text-white font-bold h-9 mt-10" 
                    >Login</button>

                    <div name="khung_phu" className="flex flex-col justify-between items-center text-white text-[12px]">
                        <div name="khungquenpass" className="w-full text-start">
                        <a href='/login/quenmatkhau' >Quên mật khẩu</a>
                        </div>
                        <div name="khungRegister" className="flex justify-between items-center gap-2">
                            <p>Bạn đã có tài khoản chưa?</p>
                            <a href='/register' className="text-cornflower-blue-2000 hover:underline">Đăng ký</a>
                        </div>

                    </div>
            
                    
              </div>
               </form>
          </div>
        </>
    )
}
export default dangnhap;