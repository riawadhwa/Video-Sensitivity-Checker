const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const hashedPass = async (password) => {
  return bcrypt.hash(password, 10);
};

const comparePassword = async (password, hash) => {
  return bcrypt.compare(password, hash);
};

const generateToken = (user) => {
  return jwt.sign(
    {
      userId: user._id,
      orgId: user.organization,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );
};

module.exports = {
  hashedPass,
  comparePassword,
  generateToken,
};
