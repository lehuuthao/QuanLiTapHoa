import { sanPhamData } from "../contansts/sanpham.data.js";
export const sanPham_Extension=async(prisma)=>{
       await prisma.sanPham.createMany({
        data:sanPhamData
       })
}

