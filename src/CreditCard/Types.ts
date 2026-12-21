export type CardIssuerName =
    | 'amex'
    | 'visa'
    | 'mastercard'
    | 'discover'
    | 'troy'

export interface CardIssuer {
    name: CardIssuerName
    title: string
    pattern: RegExp
    simplePattern: RegExp
    groupPattern: RegExp
    digits: number
    maxLength: number
    cvcLength: number
}
