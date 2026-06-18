import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asyncHandler";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model";
import { validateSession } from "../services/redis/index";
import dotenv from "dotenv";
import { redisClient } from "../services/redis/client";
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

        console.log(`[Auth] Token Verified: User=${decodedToken._id}, SID=${decodedToken.sessionId}`);

        const user = await User.findById(decodedToken?._id).select("-password -refreshToken");
    
        if (!user) {
            throw new ApiError(401, "Invalid Access Token");
        }

        const sessionStatus = await validateSession(
            decodedToken._id,
            decodedToken.sessionId
        );

        if (sessionStatus === 'kicked') {
            throw new ApiError(401, "Your session has been terminated. Please log in again.");
        }

        if (sessionStatus === 'invalid') {
            throw new ApiError(401, "Session expired. Please log in again.");
        }

        const newAccessToken = user.generateAccessToken(decodedToken.sessionId);
        
        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: (process.env.NODE_ENV === "production" ? "strict" : "lax") as "strict" | "lax",
        };


        _.cookie("accessToken", newAccessToken, options);

        console.log(`[Auth] Sliding Expiration: Extended for user ${user.username}`);

        (req as any).user = user;
        (req as any).sessionId = decodedToken.sessionId;
        
        next();
    } catch (error: any) {
        throw new ApiError(401, error?.message || "Invalid access token");
    }
});

