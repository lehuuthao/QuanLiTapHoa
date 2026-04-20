import { nhaCungCapData } from "../contansts/nhacungcap.data.js";
export const nhaCungCap_Extension=async(prisma)=>{
       await prisma.nhaCungCap.createMany({
        data:nhaCungCapData
       })
}
