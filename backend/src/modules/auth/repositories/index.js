import {prisma} from "../../../database/init.mongodb.js";

export const getUser=async (where)=>{
    return await prisma.nguoiDung.findFirst({
        where,
        select:{
            id: true,
            ten_dang_nhap: true,
            email: true,
            mat_khau: true,
            ho_ten: true,
            vai_tro: true,
            ngay_tao: true,
            gioi_tinh: true,
            so_dien_thoai: true,
        }
    });
};

export const createUser = async (data) =>{
   return await prisma.nguoiDung.create({
    data
   });
};