import { describe, expect, it, beforeEach } from 'vitest';
import { Calculator } from './Calculator';

describe('Calculator', () => {
  describe('constructor', () => {
    it('should initialize with default value of 0', () => {
      const calculator = new Calculator();
      expect(calculator.getValue()).toBe(0);
    });

    it('should initialize with a custom value', () => {
      const calculator = new Calculator(10);
      expect(calculator.getValue()).toBe(10);
    });

    it('should initialize with negative value', () => {
      const calculator = new Calculator(-5);
      expect(calculator.getValue()).toBe(-5);
    });

    it('should record initialization in history', () => {
      const calculator = new Calculator(42);
      const history = calculator.getHistory();
      expect(history).toHaveLength(1);
      expect(history[0]).toBe('Initialized with value: 42');
    });
  });

  describe('add', () => {
    let calculator: Calculator;

    beforeEach(() => {
      calculator = new Calculator(10);
    });

    it('should add positive numbers', () => {
      const result = calculator.add(5);
      expect(result).toBe(15);
      expect(calculator.getValue()).toBe(15);
    });

    it('should add negative numbers', () => {
      const result = calculator.add(-3);
      expect(result).toBe(7);
      expect(calculator.getValue()).toBe(7);
    });

    it('should add zero', () => {
      const result = calculator.add(0);
      expect(result).toBe(10);
      expect(calculator.getValue()).toBe(10);
    });

    it('should record addition in history', () => {
      calculator.add(5);
      const history = calculator.getHistory();
      expect(history).toContain('Added 5, result: 15');
    });
  });

  describe('subtract', () => {
    let calculator: Calculator;

    beforeEach(() => {
      calculator = new Calculator(10);
    });

    it('should subtract positive numbers', () => {
      const result = calculator.subtract(3);
      expect(result).toBe(7);
      expect(calculator.getValue()).toBe(7);
    });

    it('should subtract negative numbers', () => {
      const result = calculator.subtract(-5);
      expect(result).toBe(15);
      expect(calculator.getValue()).toBe(15);
    });

    it('should subtract zero', () => {
      const result = calculator.subtract(0);
      expect(result).toBe(10);
      expect(calculator.getValue()).toBe(10);
    });

    it('should record subtraction in history', () => {
      calculator.subtract(3);
      const history = calculator.getHistory();
      expect(history).toContain('Subtracted 3, result: 7');
    });
  });

  describe('multiply', () => {
    let calculator: Calculator;

    beforeEach(() => {
      calculator = new Calculator(5);
    });

    it('should multiply by positive numbers', () => {
      const result = calculator.multiply(3);
      expect(result).toBe(15);
      expect(calculator.getValue()).toBe(15);
    });

    it('should multiply by negative numbers', () => {
      const result = calculator.multiply(-2);
      expect(result).toBe(-10);
      expect(calculator.getValue()).toBe(-10);
    });

    it('should multiply by zero', () => {
      const result = calculator.multiply(0);
      expect(result).toBe(0);
      expect(calculator.getValue()).toBe(0);
    });

    it('should multiply by one', () => {
      const result = calculator.multiply(1);
      expect(result).toBe(5);
      expect(calculator.getValue()).toBe(5);
    });

    it('should record multiplication in history', () => {
      calculator.multiply(3);
      const history = calculator.getHistory();
      expect(history).toContain('Multiplied by 3, result: 15');
    });
  });

  describe('divide', () => {
    let calculator: Calculator;

    beforeEach(() => {
      calculator = new Calculator(10);
    });

    it('should divide by positive numbers', () => {
      const result = calculator.divide(2);
      expect(result).toBe(5);
      expect(calculator.getValue()).toBe(5);
    });

    it('should divide by negative numbers', () => {
      const result = calculator.divide(-2);
      expect(result).toBe(-5);
      expect(calculator.getValue()).toBe(-5);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => calculator.divide(0)).toThrow('Cannot divide by zero');
    });

    it('should not change value when division by zero fails', () => {
      try {
        calculator.divide(0);
      } catch (error) {
        // Expected error
      }
      expect(calculator.getValue()).toBe(10);
    });

    it('should record division in history', () => {
      calculator.divide(2);
      const history = calculator.getHistory();
      expect(history).toContain('Divided by 2, result: 5');
    });

    it('should not record failed division in history', () => {
      const initialHistoryLength = calculator.getHistory().length;
      try {
        calculator.divide(0);
      } catch (error) {
        // Expected error
      }
      expect(calculator.getHistory()).toHaveLength(initialHistoryLength);
    });
  });

  describe('reset', () => {
    let calculator: Calculator;

    beforeEach(() => {
      calculator = new Calculator(10);
      calculator.add(5);
      calculator.multiply(2);
    });

    it('should reset to default value of 0', () => {
      calculator.reset();
      expect(calculator.getValue()).toBe(0);
    });

    it('should reset to a custom value', () => {
      calculator.reset(100);
      expect(calculator.getValue()).toBe(100);
    });

    it('should record reset in history', () => {
      calculator.reset(50);
      const history = calculator.getHistory();
      expect(history).toContain('Reset to 50');
    });
  });

  describe('history management', () => {
    let calculator: Calculator;

    beforeEach(() => {
      calculator = new Calculator(0);
    });

    it('should track all operations in history', () => {
      calculator.add(5);
      calculator.subtract(2);
      calculator.multiply(3);
      calculator.divide(3);

      const history = calculator.getHistory();
      expect(history).toHaveLength(5); // initialization + 4 operations
      expect(history[0]).toBe('Initialized with value: 0');
      expect(history[1]).toBe('Added 5, result: 5');
      expect(history[2]).toBe('Subtracted 2, result: 3');
      expect(history[3]).toBe('Multiplied by 3, result: 9');
      expect(history[4]).toBe('Divided by 3, result: 3');
    });

    it('should return a copy of history array', () => {
      calculator.add(5);
      const history1 = calculator.getHistory();
      const history2 = calculator.getHistory();

      expect(history1).toEqual(history2);
      expect(history1).not.toBe(history2); // Different array instances
    });

    it('should clear history', () => {
      calculator.add(5);
      calculator.subtract(2);
      expect(calculator.getHistory()).toHaveLength(3);

      calculator.clearHistory();
      expect(calculator.getHistory()).toHaveLength(0);
    });

    it('should not affect value when clearing history', () => {
      calculator.add(10);
      calculator.clearHistory();
      expect(calculator.getValue()).toBe(10);
    });
  });

  describe('complex operations', () => {
    it('should handle chained operations correctly', () => {
      const calculator = new Calculator(10);
      calculator.add(5);      // 15
      calculator.multiply(2); // 30
      calculator.subtract(10); // 20
      calculator.divide(4);   // 5

      expect(calculator.getValue()).toBe(5);
    });

    it('should handle floating point operations', () => {
      const calculator = new Calculator(10.5);
      calculator.add(2.3);
      expect(calculator.getValue()).toBeCloseTo(12.8, 10);
    });

    it('should handle very large numbers', () => {
      const calculator = new Calculator(1e10);
      calculator.multiply(2);
      expect(calculator.getValue()).toBe(2e10);
    });

    it('should handle very small numbers', () => {
      const calculator = new Calculator(0.0001);
      calculator.multiply(2);
      expect(calculator.getValue()).toBeCloseTo(0.0002, 10);
    });
  });
});
