const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

const isValidEmail = (email) => emailRegex.test(email);
const isValidPassword = (password) => passwordRegex.test(password);

module.exports = {
  isValidEmail,
  isValidPassword,
};
