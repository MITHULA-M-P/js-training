import { describe, expect, test, beforeEach } from 'vitest';
import { SessionLogger } from '../session-logger';

describe('SessionLogger', () => {
  let logger: SessionLogger;

  beforeEach(() => {
    logger = new SessionLogger();
  });

  test('returns false for an intern who has not been recorded', () => {
    expect(logger.isPresent(1)).toBe(false);
  });

  test('returns true after an intern is recorded', () => {
    logger.record(1);
    expect(logger.isPresent(1)).toBe(true);
  });

  test('counts attendees correctly', () => {
    logger.record(1);
    logger.record(2);
    logger.record(3);
    expect(logger.count()).toBe(3);
  });

  test('recording the same intern twice does not change the count', () => {
    logger.record(1);
    logger.record(1);
    expect(logger.count()).toBe(1);
  });

  test('returns all attendee IDs without exposing the internal collection', () => {
    logger.record(1);
    logger.record(2);
    logger.record(3);
    const ids = logger.getAttendeeIds();
    // Mutate the returned array
    ids.push(999);
    // The internal set should remain unchanged
    expect(logger.count()).toBe(3);
    expect(logger.getAttendeeIds()).not.toContain(999);
  });
});
