// Email validation
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Password validation (min 8 chars, at least one letter and one number)
export function isValidPassword(password: string): boolean {
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
  return passwordRegex.test(password);
}

// URL validation
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// Phone number validation (basic)
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Name validation (letters, spaces, hyphens, apostrophes)
export function isValidName(name: string): boolean {
  const nameRegex = /^[a-zA-Z\s\-']+$/;
  return nameRegex.test(name) && name.trim().length >= 2;
}

// Team name validation
export function isValidTeamName(name: string): boolean {
  return name.trim().length >= 3 && name.trim().length <= 50;
}

// Rating validation (1-5)
export function isValidRating(rating: number): boolean {
  return Number.isInteger(rating) && rating >= 1 && rating <= 5;
}

// Date validation (ISO format)
export function isValidDate(dateString: string): boolean {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
}

// Future date validation
export function isFutureDate(dateString: string): boolean {
  if (!isValidDate(dateString)) return false;
  const date = new Date(dateString);
  const now = new Date();
  return date > now;
}

// Past date validation
export function isPastDate(dateString: string): boolean {
  if (!isValidDate(dateString)) return false;
  const date = new Date(dateString);
  const now = new Date();
  return date < now;
}

// Duration validation (positive number)
export function isValidDuration(duration: number): boolean {
  return Number.isFinite(duration) && duration > 0 && duration <= 480; // max 8 hours
}

// Team size validation
export function isValidTeamSize(size: number): boolean {
  return Number.isInteger(size) && size >= 1 && size <= 1000;
}

// Required field validation
export function isRequired(value: any): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

// Min length validation
export function minLength(value: string, min: number): boolean {
  return value.trim().length >= min;
}

// Max length validation
export function maxLength(value: string, max: number): boolean {
  return value.trim().length <= max;
}

// Numeric range validation
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

// File size validation (in bytes)
export function isValidFileSize(size: number, maxSizeMB: number = 5): boolean {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return size <= maxSizeBytes;
}

// File type validation
export function isValidFileType(filename: string, allowedTypes: string[]): boolean {
  const extension = filename.split('.').pop()?.toLowerCase();
  return extension ? allowedTypes.includes(extension) : false;
}

// CSV validation
export function isValidCSV(content: string): boolean {
  try {
    const lines = content.split('\n').filter((line) => line.trim());
    if (lines.length < 2) return false; // Need at least header + 1 row

    const headerColumns = lines[0].split(',').length;
    return lines.every((line) => line.split(',').length === headerColumns);
  } catch {
    return false;
  }
}

// Credit card validation (Luhn algorithm)
export function isValidCreditCard(cardNumber: string): boolean {
  const number = cardNumber.replace(/\s/g, '');
  if (!/^\d{13,19}$/.test(number)) return false;

  let sum = 0;
  let isEven = false;

  for (let i = number.length - 1; i >= 0; i--) {
    let digit = parseInt(number[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

// Validation error messages
export const VALIDATION_ERRORS = {
  EMAIL: 'Please enter a valid email address',
  PASSWORD: 'Password must be at least 8 characters with letters and numbers',
  URL: 'Please enter a valid URL',
  PHONE: 'Please enter a valid phone number',
  NAME: 'Please enter a valid name (at least 2 characters)',
  TEAM_NAME: 'Team name must be between 3 and 50 characters',
  RATING: 'Rating must be between 1 and 5',
  DATE: 'Please enter a valid date',
  FUTURE_DATE: 'Date must be in the future',
  PAST_DATE: 'Date must be in the past',
  DURATION: 'Duration must be a positive number up to 480 minutes',
  TEAM_SIZE: 'Team size must be between 1 and 1000',
  REQUIRED: 'This field is required',
  MIN_LENGTH: (min: number) => `Must be at least ${min} characters`,
  MAX_LENGTH: (max: number) => `Must be at most ${max} characters`,
  RANGE: (min: number, max: number) => `Must be between ${min} and ${max}`,
  FILE_SIZE: (max: number) => `File size must be less than ${max}MB`,
  FILE_TYPE: (types: string[]) => `File type must be one of: ${types.join(', ')}`,
  CSV: 'Invalid CSV format',
  CREDIT_CARD: 'Please enter a valid credit card number',
};

// Comprehensive form validation
export interface ValidationRule {
  validate: (value: any) => boolean;
  message: string;
}

export function validateField(value: any, rules: ValidationRule[]): string | null {
  for (const rule of rules) {
    if (!rule.validate(value)) {
      return rule.message;
    }
  }
  return null;
}

// Common validation rule sets
export const RULES = {
  required: (message: string = VALIDATION_ERRORS.REQUIRED): ValidationRule => ({
    validate: isRequired,
    message,
  }),
  email: (): ValidationRule => ({
    validate: isValidEmail,
    message: VALIDATION_ERRORS.EMAIL,
  }),
  password: (): ValidationRule => ({
    validate: isValidPassword,
    message: VALIDATION_ERRORS.PASSWORD,
  }),
  minLength: (min: number): ValidationRule => ({
    validate: (value: string) => minLength(value, min),
    message: VALIDATION_ERRORS.MIN_LENGTH(min),
  }),
  maxLength: (max: number): ValidationRule => ({
    validate: (value: string) => maxLength(value, max),
    message: VALIDATION_ERRORS.MAX_LENGTH(max),
  }),
  range: (min: number, max: number): ValidationRule => ({
    validate: (value: number) => isInRange(value, min, max),
    message: VALIDATION_ERRORS.RANGE(min, max),
  }),
};
