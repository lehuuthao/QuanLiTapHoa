import { chiTietHoaDonData } from "../contansts/chitiethoadon.data.js";
export const chiTietHoaDon_Extension=async(prisma)=>{
            await prisma.chiTietHoaDon.createMany({
                data:chiTietHoaDonData
            })
}