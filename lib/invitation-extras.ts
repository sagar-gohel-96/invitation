const GUJARATI_DIGITS = '૦૧૨૩૪૫૬૭૮૯'

export const toGujaratiDigits = (value: number | string) =>
  String(value).replace(/\d/g, (d) => GUJARATI_DIGITS[Number(d)])

/** UI strings and machine-readable data that complement `content.ts`. */
export const extras = {
  hero: {
    scrollHint: 'સ્ક્રોલ કરો',
  },
  countdown: {
    title: 'શુભ ઘડી ની રાહ',
    target: '2027-02-15T07:30:00+05:30',
    units: ['દિવસ', 'કલાક', 'મિનિટ', 'સેકન્ડ'],
  },
  nimantrak: {
    rsvp: 'અમે આવીશું',
    downloadPdf: 'કંકોત્રી PDF ડાઉનલોડ કરો',
    closing: 'આપ સૌની રાહ જોઈ રહ્યા છીએ',
  },
} as const
