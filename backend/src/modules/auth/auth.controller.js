const User = require("../users/user.model");
const Organization = require("../orgs/org.model");

const {
  hashPass,
  comparePassword,
  generateToken,
  hashedPass,
} = require("./auth.utils");

const {
  isValidEmail,
  isValidPassword,
} = require("../../validators/auth.validators");

const { ERRORS, throwError } = require("../../errorCodes.js");

exports.register = async (req, res) => {
  const { email, password, organizationName } = req.body;

  if (!email || !password || !organizationName) {
    return throwError(res, ERRORS.VALIDATION.MISSING_FIELDS);
  }

  if (!isValidEmail(email)) {
    return throwError(res, ERRORS.VALIDATION.INVALID_EMAIL);
  }

  if (!isValidPassword(password)) {
    return throwError(res, ERRORS.VALIDATION.INVALID_PASSWORD);
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return throwError(res, ERRORS.USER.ALREADY_EXISTS);
  }

  let org = await Organization.findOne({ name: organizationName });
  if (!org) {
    org = await Organization.create({ name: organizationName });
  }

  const passwordHash = await hashedPass(password);

  const user = await User.create({
    email,
    passwordHash,
    role: "admin",
    organization: org._id,
  });

  const token = generateToken(user);
  res.status(201).json({ token });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return throwError(res, ERRORS.VALIDATION.MISSING_FIELDS);
  }

  const user = await User.findOne({ email });
  if (!user) {
    return throwError(res, ERRORS.AUTH.INVALID_CREDENTIALS);
  }

  const valid = await comparePassword(password, user.passwordHash);
  if (!valid) {
    return throwError(res, ERRORS.AUTH.INVALID_CREDENTIALS);
  }

  const token = generateToken(user);
  res.json({ token });
};
