import { CreditCardFormatter } from '../src'

describe('test getIssuer method', () => {
    it('should detect each issuer from the start of the number', () => {
        expect(CreditCardFormatter.getIssuer('378282246310005')?.name).toBe(
            'amex'
        )
        expect(CreditCardFormatter.getIssuer('4111111111111111')?.name).toBe(
            'visa'
        )
        expect(CreditCardFormatter.getIssuer('5571135512345675')?.name).toBe(
            'mastercard'
        )
        expect(CreditCardFormatter.getIssuer('6011000990139424')?.name).toBe(
            'discover'
        )
        expect(CreditCardFormatter.getIssuer('9792030000000000')?.name).toBe(
            'troy'
        )
    })

    it('should detect Mastercard 2-series numbers', () => {
        expect(CreditCardFormatter.getIssuer('2221000000000009')?.name).toBe(
            'mastercard'
        )
        expect(CreditCardFormatter.getIssuer('2230000000000000')?.name).toBe(
            'mastercard'
        )
        expect(CreditCardFormatter.getIssuer('2500000000000001')?.name).toBe(
            'mastercard'
        )
        expect(CreditCardFormatter.getIssuer('2719000000000000')?.name).toBe(
            'mastercard'
        )
        expect(CreditCardFormatter.getIssuer('2720990000000000')?.name).toBe(
            'mastercard'
        )
    })

    it('should not detect numbers outside the Mastercard 2-series range', () => {
        expect(
            CreditCardFormatter.getIssuer('2220990000000000')
        ).toBeUndefined()
        expect(
            CreditCardFormatter.getIssuer('2721000000000000')
        ).toBeUndefined()
    })

    it('should detect Troy 2205 numbers', () => {
        expect(CreditCardFormatter.getIssuer('2205000000000000')?.name).toBe(
            'troy'
        )
        expect(CreditCardFormatter.getIssuer('220500******1234')?.name).toBe(
            'troy'
        )
    })

    it('should detect Troy co-badged 65 numbers as Troy', () => {
        expect(CreditCardFormatter.getIssuer('6504576578126549')?.name).toBe(
            'troy'
        )
        expect(CreditCardFormatter.getIssuer('6587619825149656')?.name).toBe(
            'troy'
        )
        expect(CreditCardFormatter.getIssuer('650457******6549')?.name).toBe(
            'troy'
        )
    })

    it('should still detect the other Discover ranges', () => {
        expect(CreditCardFormatter.getIssuer('6440000000000000')?.name).toBe(
            'discover'
        )
        expect(CreditCardFormatter.getIssuer('6490000000000000')?.name).toBe(
            'discover'
        )
    })

    it('should not detect numbers next to the Troy 2205 range', () => {
        expect(
            CreditCardFormatter.getIssuer('2204000000000000')
        ).toBeUndefined()
        expect(
            CreditCardFormatter.getIssuer('2206000000000000')
        ).toBeUndefined()
    })

    it('should detect the issuer of a masked number', () => {
        expect(CreditCardFormatter.getIssuer('55711355******75')?.name).toBe(
            'mastercard'
        )
        expect(CreditCardFormatter.getIssuer('4543 60** **** 1234')?.name).toBe(
            'visa'
        )
        expect(CreditCardFormatter.getIssuer('979203******1234')?.name).toBe(
            'troy'
        )
    })

    it('should detect the issuer of a number written with dashes', () => {
        expect(CreditCardFormatter.getIssuer('5571-1355-1234-5675')?.name).toBe(
            'mastercard'
        )
        expect(CreditCardFormatter.getIssuer('3782-822463-10005')?.name).toBe(
            'amex'
        )
        expect(CreditCardFormatter.getIssuer('4111-1111-1111-1111')?.name).toBe(
            'visa'
        )
    })

    it('should give no issuer for an unknown or empty number', () => {
        expect(
            CreditCardFormatter.getIssuer('1234567890123456')
        ).toBeUndefined()
        expect(CreditCardFormatter.getIssuer('')).toBeUndefined()
    })
})

describe('test format method', () => {
    it('should group a Mastercard 2-series number in fours', () => {
        expect(CreditCardFormatter.format('2221000000000009')).toBe(
            '2221 0000 0000 0009'
        )
    })

    it('should group an American Express number as 4-6-5', () => {
        expect(CreditCardFormatter.format('378282246310005')).toBe(
            '3782 822463 10005'
        )
    })

    it('should keep every digit of a 19-digit Visa or Discover number', () => {
        expect(CreditCardFormatter.format('4000000000000000006')).toBe(
            '4000 0000 0000 0000 006'
        )
        expect(CreditCardFormatter.format('6011000000000000004')).toBe(
            '6011 0000 0000 0000 004'
        )
    })
})

describe('test validate method', () => {
    it('should accept a full Mastercard 2-series number', () => {
        expect(CreditCardFormatter.validate('2221 0000 0000 0009')).toBe(true)
    })

    it('should accept a full Mastercard number at each end of its ranges', () => {
        expect(CreditCardFormatter.validate('5100 0000 0000 0008')).toBe(true)
        expect(CreditCardFormatter.validate('5599 9999 9999 9999')).toBe(true)
        expect(CreditCardFormatter.validate('2720 9999 9999 9999')).toBe(true)
    })

    it('should reject a Mastercard number that is not 16 digits', () => {
        expect(CreditCardFormatter.validate('5100 0000 0008')).toBe(false)
        expect(CreditCardFormatter.validate('2221 0000 0009')).toBe(false)
        expect(CreditCardFormatter.validate('5100 0000 0000 0000 8')).toBe(
            false
        )
        expect(CreditCardFormatter.validate('2720 9999 9999 9999 9')).toBe(
            false
        )
    })

    it('should accept a full Troy number', () => {
        expect(CreditCardFormatter.validate('9792 0300 0000 0000')).toBe(true)
        expect(CreditCardFormatter.validate('2205 0000 0000 0000')).toBe(true)
        expect(CreditCardFormatter.validate('6504 5765 7812 6549')).toBe(true)
    })

    it('should reject a Troy number that is not 16 digits', () => {
        expect(CreditCardFormatter.validate('2205 0000 0000')).toBe(false)
        expect(CreditCardFormatter.validate('6504 5765 7812 6549 0')).toBe(
            false
        )
        expect(CreditCardFormatter.validate('9792 0300 0000 0000 0')).toBe(
            false
        )
    })
})
