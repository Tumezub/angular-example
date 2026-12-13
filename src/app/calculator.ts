
export class Calculator {

    add(a: number, b: number): number {
        return a + b;
    }

    subtract(a: number, b: number): number {
        return a - b;
    }

    multiply(a: number, b: number): number {
        return a * b;
    }

    divide(a: number, b: number): number {
        if (b === 0) {
            throw new Error('Nollalla ei voi jakaa');
        }
        return a / b;
    }

    absolute(value: number): number {
        return Math.abs(value);
    }
}
