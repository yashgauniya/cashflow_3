const tempEmailDomains = [
  "tempmail",
  "10minutemail",
  "mailinator",
  "guerrillamail",
];

const isTempEmail = (email) =>
  tempEmailDomains.some((domain) => email.includes(domain));

export const validateSignup = ({ username, email, password }) => {
  const errors = {};

  // Username validation
  if (!username.trim()) {
    errors.username = ["Username is required"];
  } else if (username.length > 50) {
    errors.username = ["Username must be 50 characters or less"];
  }

  // Email validation
  if (!email.trim()) {
    errors.email = ["Email is required"];
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      errors.email = ["Invalid email format"];
    } else if (isTempEmail(email)) {
      errors.email = ["Temporary email addresses are not allowed"];
    }
  }

  // Password validation
  if (!password) {
    errors.password = ["Password is required"];
  } else if (password.length > 32) {
    errors.password = ["Password must be 32 characters or less"];
  }

  return errors;
};
