import { loginService } from "../service/loginService.js";
export const loginController = async (req, res) => {
    try{
      const {username, password} = req.body;
      console.log("ten dang nhap",username);
      console.log("mat khau", password);
      
           const result = await loginService(username, password);
           switch(result.code){
            case 200:
                res.status(200).json({
                    success: true,
                    data: result.data
                });
                break;
            case 400:
                res.status(400).json({
                    success: false,
                    message: result.message
                });
                break;
            case 404:
                res.status(404).json({
                    success: false,
                    message: result.message
                });
                break;
            }
    }
    catch(error){
        console.log(error);
        res.status(500).json({
            success: false,
            message: "đã có lỗi xảy ra ở máy chủ"
        })
    }
    
}