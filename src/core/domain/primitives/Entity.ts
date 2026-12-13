/**
 * Abstract base class for an Entity in Domain-Driven Design (DDD).
 * Entities are defined by their identity and continuity over time.
 */
export abstract class Entity<T = number> {
  protected readonly _id: T;

  protected constructor(id: T) {
    this._id = id;
  }

  get id(): T {
    return this._id;
  }

  equals(other?: Entity<T>): boolean {
    if (other === null || other === undefined) {
      return false;
    }

    if (this === other) {
      return true;
    }

    return this._id === other._id;
  }
}
