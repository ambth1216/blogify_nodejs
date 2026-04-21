import { validateToken } from "../services/authService.js";

function checkForAuthCookie(cookieName) {
  return (req, res, next) => {
    const cookieValue = req.cookies[cookieName];
    
    if (!cookieValue) return next();

    try {
      const userPayload = validateToken(cookieValue);
      req.user = userPayload;
    } catch (error) {
      console.log(error);
    }
    return next();
  };
}

export default checkForAuthCookie;
