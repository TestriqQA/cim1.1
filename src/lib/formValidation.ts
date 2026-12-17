import { isValidPhoneNumber, isPossiblePhoneNumber, parsePhoneNumber, getCountryCallingCode } from 'react-phone-number-input';
import type { Country } from 'react-phone-number-input';

// The form routes accept names up to this length.
export const NAME_MAX = 100;

// Letters of every language with their accents and vowel signs, plus spaces, dots,
// commas, hyphens and both apostrophes (phones type the curly one). U+200C and
// U+200D are invisible joiners that Hindi, Persian and other scripts need.
const NAME_PATTERN = /^[\p{L}\p{M}\s.,'\u2019\-\u200C\u200D]+$/u;

/**
 * Validates a full name
 * - Must be 2-100 characters
 * - Only letters (any language), spaces, and common name characters allowed
 */
export function validateFullName(name: string): string | null {
    if (!name || !name.trim()) {
        return 'Full name is required.';
    }

    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
        return 'Name must be at least 2 characters.';
    }

    if (trimmedName.length > NAME_MAX) {
        return `Name must be ${NAME_MAX} characters or less.`;
    }

    // The second check refuses input that is only dots or dashes
    if (!NAME_PATTERN.test(trimmedName) || !/\p{L}/u.test(trimmedName)) {
        return 'Name should only contain letters.';
    }

    return null;
}

// The form routes check with zod's z.string().email().max(150). This is zod's own
// pattern, so the page never accepts an address that the server then refuses.
const EMAIL_PATTERN = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
const EMAIL_MAX = 150;

/**
 * Validates an email address
 */
export function validateEmail(email: string): string | null {
    if (!email || !email.trim()) {
        return 'Email address is required.';
    }

    const trimmedEmail = email.trim();

    if (trimmedEmail.length > EMAIL_MAX || !EMAIL_PATTERN.test(trimmedEmail)) {
        return 'Please enter a valid email address.';
    }

    return null;
}

/**
 * Checks if a phone number has repetitive or fake patterns
 * - All same digits (1111111111, 9999999999)
 * - Sequential digits (1234567890, 0987654321)
 * - Common fake patterns (1234512345)
 */
function hasRepetitivePattern(phone: string): boolean {
    // Extract only digits from the phone number
    const digits = phone.replace(/\D/g, '');

    // Need at least 6 digits to check patterns
    if (digits.length < 6) return false;

    // Get the last 10 digits (national number without country code)
    const nationalNumber = digits.slice(-10);

    // Check for all same digits (e.g., 1111111111, 9999999999)
    if (/^(\d)\1{5,}$/.test(nationalNumber)) {
        return true;
    }

    // Check for repeating pairs (e.g., 1212121212, 123123123)
    if (/^(\d{2,3})\1{2,}$/.test(nationalNumber)) {
        return true;
    }

    // Check for sequential ascending digits (1234567890)
    const ascending = '0123456789';
    const descending = '9876543210';
    for (let i = 0; i <= nationalNumber.length - 6; i++) {
        const chunk = nationalNumber.substring(i, i + 6);
        if (ascending.includes(chunk) || descending.includes(chunk)) {
            return true;
        }
    }

    return false;
}

/**
 * True when the value is nothing but a country's dialling code, e.g. "+299".
 * react-phone-number-input emits exactly this the moment a country is picked from
 * the dropdown, before the user has typed a single digit. It is a country
 * selection, not a wrong-length phone number, so it must not raise a length error.
 *
 * parsePhoneNumber() returns undefined for these, so it cannot distinguish them
 * from junk on its own - hence the explicit comparison against the dialling code.
 */
function isDiallingCodeOnly(phone: string, country?: Country): boolean {
    if (country) {
        try {
            return phone === `+${getCountryCallingCode(country)}`;
        } catch {
            // Unrecognised country - fall through to the generic check below.
        }
    }

    // Without a country to compare against: a '+' followed by at most four digits
    // that libphonenumber cannot parse is a bare dialling code, not a real number.
    if (!/^\+\d{1,4}$/.test(phone)) {
        return false;
    }

    try {
        return !parsePhoneNumber(phone);
    } catch {
        return true;
    }
}

/**
 * Validates an international phone number using libphonenumber
 * - Checks if phone number length is valid for the country
 * - Checks if phone number format is valid
 * - Rejects repetitive/fake patterns
 */
export function validatePhone(phone: string | undefined, country?: Country): string | null {
    if (!phone) {
        return 'Phone number is required.';
    }

    // A country was picked but no number typed - that is an empty field, not a
    // wrong-length one, so say so plainly.
    if (isDiallingCodeOnly(phone, country)) {
        return 'Phone number is required.';
    }

    // isPossiblePhoneNumber checks if length is valid for the country
    if (!isPossiblePhoneNumber(phone)) {
        return 'Phone number has incorrect length for the selected country.';
    }

    // isValidPhoneNumber checks if format is valid
    if (!isValidPhoneNumber(phone)) {
        return 'Please enter a valid phone number.';
    }

    // Check for repetitive/fake patterns
    if (hasRepetitivePattern(phone)) {
        return 'Please enter a valid phone number without repetitive digits.';
    }

    return null;
}

/**
 * Validates a phone number (optional field)
 * - Same validations as validatePhone but allows empty values
 */
export function validatePhoneOptional(phone: string | undefined, country?: Country): string | null {
    if (!phone || phone.trim() === '') {
        return null; // Optional field, empty is valid
    }

    // A country was picked but no number typed - the field is still empty, and
    // this field is optional.
    if (isDiallingCodeOnly(phone, country)) {
        return null;
    }

    // isPossiblePhoneNumber checks if length is valid for the country
    if (!isPossiblePhoneNumber(phone)) {
        return 'Phone number has incorrect length for the selected country.';
    }

    if (!isValidPhoneNumber(phone)) {
        return 'Please enter a valid phone number.';
    }

    // Check for repetitive/fake patterns
    if (hasRepetitivePattern(phone)) {
        return 'Please enter a valid phone number without repetitive digits.';
    }

    return null;
}

/**
 * Validates a message field
 */
export function validateMessage(message: string, minLength: number = 20, maxLength: number = Infinity): string | null {
    if (!message || !message.trim()) {
        return 'Message is required.';
    }

    if (message.trim().length < minLength) {
        return `Message must be at least ${minLength} characters.`;
    }

    const length = message.trim().length;
    if (length > maxLength) {
        return `Please shorten this to ${maxLength.toLocaleString('en-IN')} characters. It has ${length.toLocaleString('en-IN')} now.`;
    }

    return null;
}

/**
 * Validates a required select/dropdown field
 */
export function validateRequired(value: string, fieldName: string = 'This field'): string | null {
    if (!value || value.trim() === '') {
        return `${fieldName} is required.`;
    }
    return null;
}
