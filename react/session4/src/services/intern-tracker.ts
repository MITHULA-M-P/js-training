import type { Intern } from '../types/intern';

export class InternTracker {
  // Private fields
  #interns: Intern[] = [];
  #apiUrl: string = '/api/interns';
  #lastFetchedAt: Date = new Date(0);
  #localCache: Map<number, Intern> = new Map();

  /** Load all interns from the API */
  async loadAll(): Promise<void> {
    const res = await fetch(this.#apiUrl);
    const data: Intern[] = await res.json();
    this.#interns = data;
    this.#lastFetchedAt = new Date();
    // Populate cache for fast look‑ups
    for (const intern of data) {
      this.#updateCache(intern);
    }
  }

  /** Return a readonly snapshot of the interns array */
  getAll(): readonly Intern[] {
    // Return a shallow copy so external mutation cannot affect internal state
    return [...this.#interns] as readonly Intern[];
  }

  /** Find an intern by id */
  getById(id: number): Intern | undefined {
    return this.#localCache.get(id) ?? this.#interns.find(i => i.id === id);
  }

  /** Update an intern's score with validation */
  updateScore(internId: number, score: number): void {
    if (Number.isNaN(score) || score < 0 || score > 100) {
      throw new RangeError('Score must be between 0 and 100');
    }
    const intern = this.getById(internId);
    if (!intern) {
      throw new Error('Intern not found');
    }
    intern.score = Math.round(score);
    this.#updateCache(intern);
  }

  // Private helper – builds URL for a given intern id
  #buildUrl(id: number): string {
    return `${this.#apiUrl}/${id}`;
  }

  // Private helper – updates the internal cache
  #updateCache(intern: Intern): void {
    this.#localCache.set(intern.id, intern);
  }
}
