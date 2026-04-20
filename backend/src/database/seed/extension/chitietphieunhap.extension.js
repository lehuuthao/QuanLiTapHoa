import { chiTietPhieuNhapData } from "../contansts/chitietphieu.data.js";
export const chiTietPhieuNhap_Extension=async(prisma)=>{
         await prisma.chiTietPhieuNhap.createMany({
           data:chiTietPhieuNhapData
         })
}