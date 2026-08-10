import { describe, expect, test, vi, beforeEach } from 'vitest';
import { InternTracker } from '../services';

// Mock data returned by fetch
const mockInterns = [
  { id: 1, name: 'Alice', score: 70, isPresent: true, role: 'Frontend' },
  { id: 2, name: 'Bob', score: 85, isPresent: false, role: 'Backend' },
];

describe('InternTracker.updateScore', () => {
  let tracker: InternTracker;

  beforeEach(async () => {
    // Mock global fetch
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      json: async () => mockInterns,
    } as any));
    tracker = new InternTracker();
    await tracker.loadAll();
  });

  test('throws RangeError if score is out of 0–100 range', () => {
    expect(() => tracker.updateScore(1, -5)).toThrow(RangeError);
    expect(() => tracker.updateScore(1, 150)).toThrow(RangeError);
  });

  test('throws if the intern does not exist', () => {
    expect(() => tracker.updateScore(999, 50)).toThrow('Intern not found');
  });

  test('updates the score without exposing internal state', () => {
    tracker.updateScore(1, 90);
    const intern = tracker.getById(1);
    expect(intern).toBeDefined();
    expect(intern?.score).toBe(90);
    // Ensure the array reference is still readonly
    const all = tracker.getAll();
    // @ts-expect-error – should be readonly
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (all as any).push({ id: 3, name: 'C', score: 60, isPresent: true, role: 'Dev' });
    expect(tracker.getAll()).toHaveLength(2);
  });
});
