import {registerService} from "../service/registerService.js";
export const registerController = async (req, res) => {
    try {
        const userData = req.body;
        const newUser = await registerService(userData); 
        return res.status(201).json({
            success: true,
            message: "Đăng ký tài khoản thành công!",
            data: newUser
        });
    } catch (error) {
        res.status(400).json({ success: false, message: "Không tạo được user" });
    }
}