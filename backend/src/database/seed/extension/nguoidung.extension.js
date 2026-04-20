// hàm sử lý thêm vào dữ liệu sẵn 
import {nguoiDungData } from "../contansts/nguoidung.data.js";
export const nguoiDung_Extension=async(prisma)=>{
       const data = await nguoiDungData();
       await prisma.nguoiDung.createMany({
        data:data
       })
}

