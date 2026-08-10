export interface ISessionLogger {
  /** Record that an intern attended the session */
  record(id: number): void;
  /** Check if a specific intern attended */
  isPresent(id: number): boolean;
  /** Get total number of attendees */
  count(): number;
  /** Get a snapshot array of all attendee IDs */
  getAttendeeIds(): number[];
}

export class SessionLogger implements ISessionLogger {
  // Private storage – can be swapped without affecting the public API
  #attendees = new Set<number>();

  record(id: number): void {
    this.#attendees.add(id);
  }

  isPresent(id: number): boolean {
    return this.#attendees.has(id);
  }

  count(): number {
    return this.#attendees.size;
  }

  getAttendeeIds(): number[] {
    // Return a shallow copy to prevent external mutation of the internal Set
    return Array.from(this.#attendees);
  }
}
