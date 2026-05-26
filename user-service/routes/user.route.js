import express from "express";
import userController from "../controllers/user.js";
import auth from "../middleware/auth.js";
const router = express.Router();

router.post("/register", userController.register);
router.post("/login", userController.login);
router.get("/me", auth.userAuth, userController.profile);

export default router;
