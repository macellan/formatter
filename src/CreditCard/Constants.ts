import { CardIssuer } from './Types'

const Issuers: CardIssuer[] = [
    {
        name: 'amex',
        title: 'American Express',
        pattern: /^3[47]\d{13}$/,
        simplePattern: /^3[47]\d*$/,
        groupPattern: /(\d{1,4})(\d{1,6})?(\d{1,5})?/,
        digits: 15,
        maxLength: 17,
        cvcLength: 4,
    },
    {
        name: 'visa',
        title: 'Visa',
        pattern: /^4\d{12}(\d{3}|\d{6})?$/,
        simplePattern: /^4/,
        groupPattern: /(\d{1,4})(\d{1,4})?(\d{1,4})?(\d{1,4})?(\d{1,3})?/,
        digits: 16,
        maxLength: 19,
        cvcLength: 3,
    },
    {
        name: 'mastercard',
        title: 'Mastercard',
        pattern: /^(5[1-5]\d{14}|222[1-9]\d{12}|22[3-9]\d{13}|2[3-6]\d{14}|27[01]\d{13}|2720\d{12})$/,
        simplePattern: /^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)\d*$/,
        groupPattern: /(\d{1,4})(\d{1,4})?(\d{1,4})?(\d{1,4})?/,
        digits: 16,
        maxLength: 19,
        cvcLength: 3,
    },
    {
        name: 'discover',
        title: 'Discover',
        pattern: /^(6011|65\d{2}|64[4-9]\d)\d{12,15}$/,
        simplePattern: /^(6011|64[4-9]|65)/,
        groupPattern: /(\d{1,4})(\d{1,4})?(\d{1,4})?(\d{1,4})?(\d{1,3})?/,
        digits: 16,
        maxLength: 19,
        cvcLength: 3,
    },
    {
        name: 'troy',
        title: 'Troy',
        pattern: /^(9792|2205)\d{12}$/,
        simplePattern: /^(9792|2205)/,
        groupPattern: /(\d{1,4})(\d{1,4})?(\d{1,4})?(\d{1,4})?/,
        digits: 16,
        maxLength: 19,
        cvcLength: 3,
    },
]

export default {
    Issuers: Issuers,
}
