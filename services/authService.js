import jwt from "jsonwebtoken";

const key = String(process.env.JWT_SECRET);

function generateToken(user) {
  const payload = {
    _id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    profilePicUrl: user.profilePicUrl,
  };

  const token = jwt.sign(payload, key);

  return token;
}

function validateToken(token) {
  const payload = jwt.verify(token, key);
  return payload;
}

export { generateToken, validateToken };
