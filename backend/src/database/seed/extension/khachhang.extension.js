import { khachHangData } from "../contansts/khachhang.data.js";
export const khachHang_Extension=async(prisma)=>{
         await prisma.khachHang.createMany({
            data:khachHangData
         })
}