import bcrypt from "bcrypt";
export const hashPassword = async (password) => {
    // tạo ramdon salt để tăng độ bảo mật cho mật khẩu
    
    const saltRounds = Math.floor(Math.random() * (12 - 10 + 1)) + 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
}
export const comparePassword = async (password, hashedPassword) => {
    try {
        return await bcrypt.compare(password, hashedPassword);
    } catch (error) {
        console.error("Error comparing passwords:", error);
        return false; // Trả về false nếu có lỗi xảy ra
    }
   
}