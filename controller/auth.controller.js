import userModel from "../models/userModel.js";
import * as tokenGen from "../util/tokenGen.js";
import genPass from "../util/passHash.js";
import mongoose from "mongoose";
import bycrpt from "bcrypt";

// Signup Page
export const signupPage = (req, res) => {
    res.render("signUp");
};


export const signUp = async (req, res) => {
    try {
        const { name, userMail, userPass} = req.body;
        const existingUser = await userModel.findOne({ userMail });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        } else {
            const saltRound = 10
            const hashedPassword = await genPass(userPass, saltRound);


            const newUser = await userModel.create({
                name,
                userMail,
                userPass: hashedPassword
            });

            const refreshToken = await tokenGen.generateRefreshToken(newUser._id);

            await userModel.findByIdAndUpdate(newUser._id, { refreshToken: refreshToken });
            return res.status(201).json({
                success: true,
                message: "User created successfully",
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.userMail,
                    refreshToken: newUser.refreshToken
                }
            });

        }

        
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "User not created"
        });
    }
};

//login functionality

//login page
export const loginPage = (req, res) => {
    res.render("logIn");
}

//post login
export const logIn = async(req, res) => {
    const {userMail,  userPass} = req.body;

    console.log(userMail, userPass);

    const user = await userModel.findOne({userMail});

    if(!user){
        res.send("no such mail found please register!")
    }

    const matchPass = await bycrpt.compare(userPass, user.userPass);

    if(matchPass && user) {
        let accessToken = await tokenGen.generateAccessToken(user._id);

        res.cookie("acess_token", accessToken, {
            httpOnly: true
        });

        res.cookie("refresh_token", user.refreshToken);


        res.status(201).json({
        email: userMail,
        });
    } else {
        res.send("wrong password");
    }
    
}


//logout feature
export const logout = async(req, res) => {
    try {
        const ifLogut = res.clearCookie("acess_token");

        if(ifLogout){
            res.status(201).json({
                message: "user logout successfully",
                success: true
            })
        }
    } catch (error) {
        res.send("failed to logout");
    }
}