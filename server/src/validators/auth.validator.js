import { fail, isEmail, isNonEmptyString, pass } from "./helpers.js";

export const registerSchema = (body = {}) => {
  if (!isNonEmptyString(body.name)) {
    return fail("Name is required");
  }
  if (!isEmail(body.email)) {
    return fail("A valid email is required");
  }
  if (!isNonEmptyString(body.password) || body.password.length < 6) {
    return fail("Password must be at least 6 characters");
  }

  return pass({
    name: body.name.trim(),
    email: body.email.trim().toLowerCase(),
    password: body.password,
  });
};

export const loginSchema = (body = {}) => {
  if (!isEmail(body.email)) {
    return fail("A valid email is required");
  }
  if (!isNonEmptyString(body.password)) {
    return fail("Password is required");
  }

  return pass({
    email: body.email.trim().toLowerCase(),
    password: body.password,
  });
};

export const changePasswordSchema = (body = {}) => {
  if (!isNonEmptyString(body.currentPassword)) {
    return fail("Current password is required");
  }
  if (!isNonEmptyString(body.newPassword) || body.newPassword.length < 6) {
    return fail("New password must be at least 6 characters");
  }

  return pass({
    currentPassword: body.currentPassword,
    newPassword: body.newPassword,
  });
};
