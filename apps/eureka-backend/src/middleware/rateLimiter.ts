import rateLimit from "express-rate-limit";

// 20 submissions per IP per 15-minute window — generous for real parents,
// tight enough to blunt a scripted spam flood.
export const formRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." },
});
