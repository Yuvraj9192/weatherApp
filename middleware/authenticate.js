import jwt from "jsonwebtoken";
import bycrpt from "bcrypt";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();

const authenticate = async(req, res, next) => {
    try{
        const token = req.cookies.acess_token;
        if(!token) {
            res.status(401).json({
                success: false,
                message: "access token missing"
            })
        }

        const decoded = jwt.verify(token, process.env.Access_TOKEN_SECRET);
        req.user = decoded;
        next();

    }catch(error){
        res.status(401).json(
            {
                success: false,
                message: "Invalid or expired access token"
            }
        );
    }
}

export default authenticate;