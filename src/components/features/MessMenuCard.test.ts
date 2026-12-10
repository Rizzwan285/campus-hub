import { describe, it, expect } from 'vitest';
import { getCurrentMealIndex, parseTimePart } from './MessMenuCard';
import { weekdayTimings } from '@/data/messData';

describe('parseTimePart', () => {
  it('parses standard 12-hour times', () => {
    expect(parseTimePart('7:20 AM')).toEqual({ hours: 7, minutes: 20 });
    expect(parseTimePart('12:00 PM')).toEqual({ hours: 12, minutes: 0 });
    expect(parseTimePart('12:30 AM')).toEqual({ hours: 0, minutes: 30 });
    expect(parseTimePart('9:00 PM')).toEqual({ hours: 21, minutes: 0 });
  });

  it('returns null for missing or non-time values', () => {
    expect(parseTimePart(undefined)).toBeNull();
    expect(parseTimePart('')).toBeNull();
    expect(parseTimePart('Closed')).toBeNull();
  });
});

describe('getCurrentMealIndex', () => {
  const at = (hours: number, minutes: number) => new Date(2026, 11, 10, hours, minutes);

  it('picks active or upcoming meal for standard timings', () => {
    expect(getCurrentMealIndex(at(6, 0), weekdayTimings)).toBe(0);
    expect(getCurrentMealIndex(at(8, 0), weekdayTimings)).toBe(0);
    expect(getCurrentMealIndex(at(10, 30), weekdayTimings)).toBe(1);
    expect(getCurrentMealIndex(at(17, 0), weekdayTimings)).toBe(2);
    expect(getCurrentMealIndex(at(22, 0), weekdayTimings)).toBe(3);
  });

  it('handles en-dash, em-dash, and "to" separators without throwing', () => {
    const custom = {
      breakfast: '7:20 AM – 9:30 AM',
      lunch: '12:00 PM — 2:15 PM',
      snacks: '4:30 PM to 6:00 PM',
      dinner: '7:00 PM - 9:00 PM',
    };
    expect(getCurrentMealIndex(at(8, 0), custom)).toBe(0);
    expect(getCurrentMealIndex(at(13, 0), custom)).toBe(1);
    expect(getCurrentMealIndex(at(17, 0), custom)).toBe(2);
  });

  it('handles single-time, non-time, or partial timings without throwing', () => {
    expect(getCurrentMealIndex(at(8, 0), { breakfast: '7:20 AM', lunch: 'Closed' })).toBe(0);
    expect(getCurrentMealIndex(at(8, 0), { breakfast: 'Closed' })).toBe(3);
    expect(getCurrentMealIndex(at(8, 0), undefined)).toBe(0);
  });
});

