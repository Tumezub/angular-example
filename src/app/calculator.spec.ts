
import { Calculator } from './calculator';

describe('Calculator', () => {
    let calculator: Calculator;

    beforeEach(() => {
        calculator = new Calculator();
    });

    it('1. should add two positive numbers', () => {
        expect(calculator.add(5, 3)).toBe(8);
    });

    it('2. should add zero to a number', () => {
        expect(calculator.add(5, 0)).toBe(5);
    });

    it('3. should subtract negative numbers', () => {
        expect(calculator.subtract(5, 8)).toBe(-3);
    });

    it('4. should multiply by zero', () => {
        expect(calculator.multiply(10, 0)).toBe(0);
    });

    it('5. should multiply negative numbers', () => {
        expect(calculator.multiply(-4, 3)).toBe(-12);
    });

    it('6. should divide two numbers', () => {
        expect(calculator.divide(10, 2)).toBe(5);
    });

    it('7. should throw an error when dividing by zero', () => {
        expect(() => calculator.divide(10, 0))
            .toThrowError('Nollalla ei voi jakaa');
    });

    it('8. should return absolute value of a negative number', () => {
        expect(calculator.absolute(-7)).toBe(7);
    });
});
