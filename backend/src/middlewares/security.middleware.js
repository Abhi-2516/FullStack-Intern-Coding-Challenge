import rateLimit from "express-rate-limit";
import xss from "xss";

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true
});

export const sanitizeInput = (req, _res, next) => {
  const sanitizeObject = (obj) => {
    if (!obj || typeof obj !== "object") return obj;
    for (const key of Object.keys(obj)) {
      if (typeof obj[key] === "string") obj[key] = xss(obj[key].trim());
      else if (typeof obj[key] === "object") sanitizeObject(obj[key]);
    }
    return obj;
  };
  sanitizeObject(req.body);
  sanitizeObject(req.query);
  next();
};
