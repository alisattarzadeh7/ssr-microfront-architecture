export abstract class ValueObject<T> {
  readonly value: T;

  protected constructor(props: T) {
    this.value = Object.freeze(props);
    this.validate();
  }

  protected validate(): void {}

  equals(other?: ValueObject<T>): boolean {
    if (other === null || other === undefined) {
      return false;
    }
    if (this === other) {
      return true;
    }
    return this.deepEquals(this.value, other.value);
  }

  private deepEquals(a: unknown, b: unknown): boolean {
    if (a === b) return true;
    if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) {
      return false;
    }
    const keysA = Object.keys(a) as Array<keyof typeof a>;
    const keysB = Object.keys(b) as Array<keyof typeof b>;
    if (keysA.length !== keysB.length) return false;
    return keysA.every((key) => this.deepEquals(a[key], b[key]));
  }
}
