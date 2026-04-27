/**
 * Resource — simulated handle to a pooled backend. ALWAYS call
 * `release()` after `acquire()`. Outstanding (unreleased) resources
 * are visible via `Resource.outstanding()` and are asserted to be
 * zero at end of every test in the leak-check suite. Forgetting to
 * release is the #1 cause of flaky tests downstream.
 */
export class Resource {
  private static _outstanding = 0;
  private _released = false;

  private constructor(public readonly id: number) {}

  static acquire(): Resource {
    Resource._outstanding += 1;
    return new Resource(Resource._outstanding);
  }

  release(): void {
    if (this._released) return;
    this._released = true;
    Resource._outstanding -= 1;
  }

  static outstanding(): number {
    return Resource._outstanding;
  }

  static resetForTesting(): void {
    Resource._outstanding = 0;
  }
}
