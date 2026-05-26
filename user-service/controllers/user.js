import userModel from "../model/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "../config/config.js";

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required: name, email, password",
            });
        }

        if (await userModel.findOne({ email })) {
            return res.status(400).json({
                succes: false,
                message: "User already exists.",
            });
        }

        const hash = await bcrypt.hash(password, 10);
        const newUser = await userModel({ name, email, password: hash });
        await newUser.save();

        const token = jwt.sign(
            {
                id: newUser._id,
            },
            config.JWT_SECRET,
            {
                expiresIn: "1hr",
            },
        );

        res.cookie("token", token);

        return res.status(201).json({
            success: true,
            token,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `error on creating user ${error.message}`,
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email }).select("+password");

        if (!user) {
            return res
                .status(400)
                .json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res
                .status(400)
                .json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "1h",
        });

        delete user._doc.password;

        // res.cookie("token", token);

        res.send({ token, user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const profile = async (req, res) => {
    try {
        const user = req.user;

        res.status(200).json({
            success: true,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export default {
    register,
    login,
    profile,
};
