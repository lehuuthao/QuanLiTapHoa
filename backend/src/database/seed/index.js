// hàm main tổng hợp các hàm extension theo thứ tạo data dựa theo mối quan hệ của table
import {prisma } from "../init.mongodb.js";
import { chiTietPhieuNhap_Extension } from "./extension/chitietphieunhap.extension.js";
import {chiTietHoaDon_Extension} from "./extension/chitiethoadon.extension.js";
import { sanPham_Extension } from "./extension/sanpham.extension.js";
import { phieuNhapKho_Extension } from "./extension/phieunhapkho.extension.js"; 
import { hoaDonBan_Extension } from "./extension/hoadonban.extension.js";
import {nguoiDung_Extension} from "./extension/nguoidung.extension.js";
import {nhaCungCap_Extension} from "./extension/nhacungcap.extension.js";
import {khachHang_Extension} from "./extension/khachhang.extension.js";
import { danhMuc_Extension } from "./extension/danhmuc.extension.js";

const main = async () => {
    try {
        // gọi hàm tạo data cho từng bảng
        // xoá dữ liệu cũ trước khi tạo mới
            await prisma.chiTietHoaDon.deleteMany(); 
            await prisma.chiTietPhieuNhap.deleteMany();
            await prisma.hoaDonBan.deleteMany();
            await prisma.sanPham.deleteMany();
            await prisma.phieuNhapKho.deleteMany();
            await prisma.hoaDonBan.deleteMany();
            await prisma.nguoiDung.deleteMany();
            await prisma.danhMuc.deleteMany();
            await prisma.nhaCungCap.deleteMany();
            await prisma.khachHang.deleteMany();


        //tạo dư liệu mới cho bảng
        await chiTietHoaDon_Extension(prisma);
        await chiTietPhieuNhap_Extension(prisma);
        await sanPham_Extension(prisma);
        await phieuNhapKho_Extension(prisma);
        await hoaDonBan_Extension(prisma);
        await nguoiDung_Extension(prisma);
        await danhMuc_Extension(prisma);
        await nhaCungCap_Extension(prisma);
        await khachHang_Extension(prisma);
        

    } catch (error) {
        console.error('Error seeding data:', error);
    }
};

// gọi hàm main để thực hiện quá trình tạo data
main();