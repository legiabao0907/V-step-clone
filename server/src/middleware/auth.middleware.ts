import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import { validateSession } from "../services/redis/index.js";
import dotenv from "dotenv";
import { redisClient } from "../services/redis/client.js";
dotenv.config();

interface DecodedToken {
    _id: string;
    sessionId: string;
}

export const verifyJWT = asyncHandler(async (
    req: Request, 
    _: Response, 
    next: NextFunction
) => {
    try {
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");
        
        if (!token) {
            throw new ApiError(401, "Unauthorized request");
        }
    
        const decodedToken = jwt.verify(
            token, 
            process.env.ACCESS_TOKEN_SECRET as string
        ) as DecodedToken;
    
        const user = await User.findById(decodedToken?._id).select("-password -refreshToken");
    
        if (!user) {
            throw new ApiError(401, "Invalid Access Token");
        }

        // ✅ Kiểm tra Single Session: validate sessionId với Redis
        console.log("--- TRUY TÌM THỦ PHẠM ---");
        console.log("1. SID từ Token:", decodedToken.sessionId);
        console.log("2. ID User từ Token:", decodedToken._id);
        const checkRedis = await redisClient.get(`user:${decodedToken._id}:session`);
        console.log("3. SID trong Redis hiện tại:", checkRedis);
        const sessionStatus = await validateSession(
            decodedToken._id,
            decodedToken.sessionId
        );

        if (sessionStatus === 'kicked') {
            // Session này đã bị kick do user đăng nhập từ thiết bị khác
            throw new ApiError(401, "Your session has been terminated. Please log in again.");
        }

        if (sessionStatus === 'invalid') {
            // Session không tồn tại trong Redis (hết hạn hoặc đã logout)
            throw new ApiError(401, "Session expired. Please log in again.");
        }

        // Gán user và sessionId vào request để các controller dùng

        (req as any).user = user;
        (req as any).sessionId = decodedToken.sessionId;
        
        next();
    } catch (error: any) {
        throw new ApiError(401, error?.message || "Invalid access token");
        
    }
});

