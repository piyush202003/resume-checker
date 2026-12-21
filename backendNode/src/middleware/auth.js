import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { verifyToken } from "../utils/jwt.js";

export async function requireAuth( req, res, next) {
    try {
        const token = req.cookies?.[env.cookieName]
        if(!token) throw ApiError.unautharized()
        
        const payload = verifyToken(token)
        const user = await User.findById(payload.sub)
        if(!user) throw ApiError.unautharized('Session no longer valid')
        
        req.user = user
        next()
    } catch (err) {
        if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError'){
            return next(ApiError.unautharized('Invalid or expired session'))
        }
        next(err)
    }
}