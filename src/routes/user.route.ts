import { Router } from "express";
import { 
    loginUser, 
    registerUser 
} from "../controllers/user.controllers.js";
const router: Router = Router();

/**
 * @route   POST /api/v1/users/register
 */
router.route("/register").post(registerUser);

/**
 * @route   POST /api/v1/users/login
 */
router.route("/login").post(loginUser);

export default router;