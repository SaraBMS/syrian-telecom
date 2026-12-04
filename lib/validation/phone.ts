/**
 * Phone helpers shared by the browser (form validation) and the server
 * (Server Action re-validation). Pure: no React, no Node APIs.
 */

/** Arabic-Indic (٠–٩) and Eastern Arabic-Indic (۰–۹) digits → ASCII, everything else dropped. */
export function normalisePhone(raw: string) {
  return raw
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[^\d]/g, '');
}

/**
 * Syrian landline incl. area code, e.g. 011 1234567 → a leading 0 and 8–9 more digits.
 * ASSUMPTION: confirm the exact formats the billing system accepts (docs/INTEGRATIONS.md).
 */
export function isValidLandline(raw: string) {
  return /^0\d{8,9}$/.test(normalisePhone(raw));
}
