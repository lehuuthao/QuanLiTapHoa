import { hoaDonBanData } from "../contansts/hoadon.data.js";
export const hoaDonBan_Extension=async(prisma)=>{
    await prisma.hoaDonBan.createMany({
        data:hoaDonBanData
       })

}