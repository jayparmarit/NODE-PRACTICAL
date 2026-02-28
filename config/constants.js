/**
 * Application Constants
 */

// Pagination
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 5;
export const LIMIT_OPTIONS = [5, 10, 15];

// Validation
export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 100;
export const MAX_EMAIL_LENGTH = 100;
export const PHONE_REGEX = /^[0-9]{10}$/;
export const PHONE_LENGTH = 10;

// User Status
export const USER_STATUS = {
  ACTIVE: true,
  INACTIVE: false
};

// Messages
export const MESSAGES = {
  // Success
  USER_CREATED: "User created successfully",
  USER_UPDATED: "User updated successfully",
  USER_DELETED: "User deleted successfully",
  USERS_DELETED: "Users deleted successfully",

  // Errors
  USER_NOT_FOUND: "User not found",
  EMAIL_EXISTS: "Email already exists",
  INVALID_EMAIL: "Invalid email address",
  INVALID_PHONE: "Phone must be exactly 10 digits",
  INVALID_NAME: `Name must be between ${MIN_NAME_LENGTH} and ${MAX_NAME_LENGTH} characters`,
  SERVER_ERROR: "Internal server error"
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500
};

// Sort Options
export const SORT_OPTIONS = {
  NEWEST: { created_date: -1 },
  OLDEST: { created_date: 1 },
  NAME_ASC: { name: 1 },
  NAME_DESC: { name: -1 }
};

export default {
  DEFAULT_PAGE,
  DEFAULT_LIMIT,
  LIMIT_OPTIONS,
  MIN_NAME_LENGTH,
  MAX_NAME_LENGTH,
  PHONE_REGEX,
  PHONE_LENGTH,
  USER_STATUS,
  MESSAGES,
  HTTP_STATUS,
  SORT_OPTIONS
};
