import { phieuNhapKhoData }  from "../contansts/phieunhapkho.data.js";
export const phieuNhapKho_Extension=async(prisma)=>{
    await prisma.PhieuNhapKho.createMany({
        data:phieuNhapKhoData
       })
}

