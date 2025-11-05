/**
 * A simple Calculator class that performs basic arithmetic operations.
 */
export class Calculator {
  private history: string[] = [];

  constructor(private initialValue: number = 0) {
    this.history.push(`Initialized with value: ${initialValue}`);
  }

  /**
   * Gets the current value of the calculator
   */
  getValue(): number {
    return this.initialValue;
  }

  /**
   * Adds a number to the current value
   */
  add(value: number): number {
    this.initialValue += value;
    this.history.push(`Added ${value}, result: ${this.initialValue}`);
    return this.initialValue;
  }

  /**
   * Subtracts a number from the current value
   */
  subtract(value: number): number {
    this.initialValue -= value;
    this.history.push(`Subtracted ${value}, result: ${this.initialValue}`);
    return this.initialValue;
  }

  /**
   * Multiplies the current value by a number
   */
  multiply(value: number): number {
    this.initialValue *= value;
    this.history.push(`Multiplied by ${value}, result: ${this.initialValue}`);
    return this.initialValue;
  }

  /**
   * Divides the current value by a number
   * @throws {Error} if attempting to divide by zero
   */
  divide(value: number): number {
    if (value === 0) {
      throw new Error('Cannot divide by zero');
    }
    this.initialValue /= value;
    this.history.push(`Divided by ${value}, result: ${this.initialValue}`);
    return this.initialValue;
  }

  /**
   * Resets the calculator to a new value
   */
  reset(value: number = 0): void {
    this.initialValue = value;
    this.history.push(`Reset to ${value}`);
  }

  /**
   * Gets the operation history
   */
  getHistory(): string[] {
    return [...this.history];
  }

  /**
   * Clears the operation history
   */
  clearHistory(): void {
    this.history = [];
  }
}
