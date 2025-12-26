const ERRORS = {
  AUTH: {
    INVALID_CREDENTIALS: {
      code: "AUTH_INVALID_CREDENTIALS",
      message: "Invalid email or password",
      status: 401,
    },
    TOKEN_MISSING: {
      code: "AUTH_TOKEN_MISSING",
      message: "Authorization token missing",
      status: 401,
    },
    TOKEN_INVALID: {
      code: "AUTH_TOKEN_INVALID",
      message: "Invalid or expired token",
      status: 401,
    },
  },

  USER: {
    ALREADY_EXISTS: {
      code: "USER_ALREADY_EXISTS",
      message: "User already exists",
      status: 400,
    },
  },

  ORG: {
    NOT_FOUND: {
      code: "ORG_NOT_FOUND",
      message: "Organization not found",
      status: 404,
    },
  },

  VALIDATION: {
    INVALID_EMAIL: {
      code: "INVALID_EMAIL",
      message: "Email format is invalid",
      status: 400,
    },
    INVALID_PASSWORD: {
      code: "INVALID_PASSWORD",
      message:
        "Password must be at least 8 characters and include letters and numbers",
      status: 400,
    },
    MISSING_FIELDS: {
      code: "MISSING_FIELDS",
      message: "Required fields are missing",
      status: 400,
    },
  },
};

const throwError = (res, error) => {
  return res.status(error.status).json({
    error: {
      code: error.code,
      message: error.message,
    },
  });
};

module.exports = {
  ERRORS,
  throwError,
};
