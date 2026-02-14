const tempEmailDomains = [
  "tempmail",
  "10minutemail",
  "mailinator",
  "guerrillamail",
];

const isTempEmail = (email) =>
  tempEmailDomains.some((domain) =>
    email.toLowerCase().includes(domain)
  );

export const validateSignup = ({ username, email, password }) => {
  const errors = {};

  /* ================= USERNAME ================= */
  if (!username.trim()) {
    errors.username = ["Username is required"];
  } else if (username.length > 50) {
    errors.username = ["Username must be 50 characters or less"];
  } else {
    // ✅ ONLY letters, numbers, _ and -
    const usernameRegex = /^[a-zA-Z0-9_-]+$/;

    if (!usernameRegex.test(username)) {
      errors.username = [
        "Username may only contain letters, numbers, dashes and underscores",
      ];
    }
  }

  /* ================= EMAIL ================= */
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

  /* ================= PASSWORD ================= */
  const passwordErrors = [];

  if (!password || !password.trim()) {
    passwordErrors.push("Password is required");
  } else {
    if (password.length < 8) {
      passwordErrors.push("yPassword must be at least 8 characters");
    }

    if (password.length > 32) {
      passwordErrors.push("yPassword must be 32 characters or less");
    }

    if (!/[A-Z]/.test(password)) {
      passwordErrors.push("yPassword must contain at least one uppercase letter");
    }

    if (!/[a-z]/.test(password)) {
      passwordErrors.push("yPassword must contain at least one lowercase letter");
    }

    if (!/[0-9]/.test(password)) {
      passwordErrors.push("yPassword must contain at least one number");
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      passwordErrors.push(
        "yPassword must contain at least one special character"
      );
    }
  }

  if (passwordErrors.length > 0) {
    errors.password = passwordErrors;
  }

  return errors;
};
