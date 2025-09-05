import rateLimit from "express-rate-limit";


export const loginLimiter = rateLimit({
    windowMs:10 * 60* 1000,
    max:5,
    standardHeaders:true,
    message:{message:"Too many login attempts. Try again Later"}
})