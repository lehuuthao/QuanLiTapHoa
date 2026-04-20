import { danhMucData } from "../contansts/danhmuc.data.js";
export const danhMuc_Extension=async(prisma)=>{
       await prisma.danhMuc.createMany({
        data:danhMucData
       })
}   