import type { T } from '@/i18n/config';

/**
 * Central registry of validation messages (blueprint §9 "glossary" pattern).
 * zod schemas use these KEYS as their message, so the same schema validates on
 * the client (translated here) and again on the server (where only the field matters).
 */
export const validationMessages = {
  landline: { ar: 'أدخل رقم الهاتف الثابت مع رمز المحافظة، مثل 011 1234567.', en: 'Enter your landline number with the area code, e.g. 011 1234567.' },
  governorate: { ar: 'اختر المحافظة.', en: 'Choose a governorate.' },
  area: { ar: 'اكتب اسم المنطقة أو الحي.', en: 'Enter your area or neighbourhood.' },
  service: { ar: 'اختر الخدمة المعنية.', en: 'Choose the service this is about.' },
  name: { ar: 'اكتب اسمك.', en: 'Enter your name.' },
  contact: { ar: 'أضف رقماً نتواصل معك عليه.', en: 'Add a number we can reach you on.' },
  details: { ar: 'صف المشكلة في جملة على الأقل.', en: 'Describe the problem in at least a sentence.' },
  reference: { ar: 'أدخل الرقم المرجعي كما وصلك.', en: 'Enter the reference number exactly as you received it.' },
  username: { ar: 'أدخل اسم المستخدم.', en: 'Enter your username.' },
  password: { ar: 'أدخل كلمة المرور.', en: 'Enter your password.' },
} satisfies Record<string, T>;

export type MessageKey = keyof typeof validationMessages;

export function messageFor(key: string | undefined): T | undefined {
  return key && key in validationMessages ? validationMessages[key as MessageKey] : undefined;
}
