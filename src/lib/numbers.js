/** Persian digits for counts, years and measurements shown in the UI. */
const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

export const faDigits = (value) => String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[digit]);

export const faNumber = (value) => Number(value).toLocaleString("fa-IR");
