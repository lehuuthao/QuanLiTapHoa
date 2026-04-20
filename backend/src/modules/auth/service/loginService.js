import { getUser } from "../repositories/index.js";
import { comparePassword } from "../../../utils/bcrypt.js";
export const loginService = async (ten_dang_nhap, passwordToFE) => {
    const where = {
        OR:[
            {ten_dang_nhap: ten_dang_nhap},
            {email: ten_dang_nhap}
        ]
    }
    const user = await getUser(where);
    if(!user) return {code:404, message: "tên đăng nhập hoặc email không tồn tại"};
    const isPasswordValid = await comparePassword(passwordToFE, user.mat_khau);
    if(!isPasswordValid) return {code:400, message: "mật khẩu không chính xác"};
    delete user.mat_khau;
    return {code:200, data: user};
}