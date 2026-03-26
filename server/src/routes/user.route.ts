import { Router } from "express";
import { 
    loginUser, 
    registerUser,
    logoutUser,
    getCurrentUser,
    updateUserProfile
} from "../controllers/user.controllers.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router: Router = Router();

/**
 * @route   POST /api/v1/users/register
 */
router.route("/register").post(registerUser);

/**
 * @route   POST /api/v1/users/login
 */
router.route("/login").post(loginUser);
router.route("/me").get(verifyJWT, getCurrentUser);
router.route("/logout").post(verifyJWT, logoutUser);
router.route("/update-profile").patch(verifyJWT, updateUserProfile);

export default router;