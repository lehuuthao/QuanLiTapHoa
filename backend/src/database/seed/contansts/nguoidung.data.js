import {hashPassword} from "../../../utils/bcrypt.js";
const password = "123456";
const hashedPassword = async () => await hashPassword(password);
// data sắ dạng json 
export const nguoiDungData = async () => [
  {
    id: "65a1b2c3d4e5f6a7b8c90001",
    ten_dang_nhap: "admin01",
    mat_khau: await hashedPassword(),
    ho_ten: "Nguyễn Văn A",
    vai_tro: "QUAN_TRI",
    ngay_tao: new Date(),
    gioi_tinh: "NAM",
    email: "admin01@gmail.com",
    so_dien_thoai: "0900000001",
    id_mxh: null,
    loai_mxh: null
  },
  {
    id: "65a1b2c3d4e5f6a7b8c90002",
    ten_dang_nhap: "user01",
    mat_khau: await hashedPassword(),
    ho_ten: "Trần Thị B",
    vai_tro: "THU_NGAN",
    ngay_tao: new Date(),
    gioi_tinh: "NU",
    email: "user01@gmail.com",
    so_dien_thoai: "0900000002",
    id_mxh: null,
    loai_mxh: null
  },
  {
    id: "65a1b2c3d4e5f6a7b8c90003",
    ten_dang_nhap: "staff01",
    mat_khau: await hashedPassword(),
    ho_ten: "Lê Văn C",
    vai_tro: "THU_NGAN",
    gioi_tinh: "NAM",
    email: "staff01@gmail.com",
    so_dien_thoai: "0900000003",
    id_mxh: null,
    loai_mxh: null
  }
];
