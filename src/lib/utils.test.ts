import {
  cn,
  formatDate,
  formatDuration,
  generateId,
  calculateProgress,
  truncateText,
} from './utils';

describe('cn (className merge)', () => {
  it('combines class names', () => {
    expect(cn('px-4', 'py-2')).toBe('px-4 py-2');
  });

  it('merges conflicting Tailwind classes', () => {
    expect(cn('px-4', 'px-8')).toBe('px-8');
  });

  it('handles conditional classes', () => {
    expect(cn('base', true && 'active', false && 'inactive')).toBe('base active');
  });

  it('handles arrays', () => {
    expect(cn(['px-4', 'py-2'])).toBe('px-4 py-2');
  });
});

describe('formatDate', () => {
  it('formats date string correctly', () => {
    // Use a date that won't shift days due to timezone
    const result = formatDate('2024-01-15T12:00:00');
    expect(result).toContain('15');
    expect(result).toContain('2024');
  });

  it('formats Date object correctly', () => {
    // Create date with noon time to avoid timezone day shifts
    const date = new Date(2024, 5, 20, 12, 0, 0); // June 20, 2024 at noon
    const result = formatDate(date);
    expect(result).toContain('20');
    expect(result).toContain('2024');
  });
});

describe('formatDuration', () => {
  it('formats minutes under 60', () => {
    expect(formatDuration(30)).toBe('30 min');
    expect(formatDuration(45)).toBe('45 min');
  });

  it('formats exactly 60 minutes', () => {
    expect(formatDuration(60)).toBe('1h');
  });

  it('formats hours and minutes', () => {
    expect(formatDuration(90)).toBe('1h 30min');
    expect(formatDuration(125)).toBe('2h 5min');
  });

  it('formats exact hours', () => {
    expect(formatDuration(120)).toBe('2h');
    expect(formatDuration(180)).toBe('3h');
  });
});

describe('generateId', () => {
  it('generates unique IDs', () => {
    const id1 = generateId();
    const id2 = generateId();
    expect(id1).not.toBe(id2);
  });

  it('returns a string', () => {
    expect(typeof generateId()).toBe('string');
  });

  it('contains timestamp-like prefix', () => {
    const id = generateId();
    expect(id).toMatch(/^\d+-/);
  });
});

describe('calculateProgress', () => {
  it('calculates correct percentage', () => {
    expect(calculateProgress(5, 10)).toBe(50);
    expect(calculateProgress(3, 4)).toBe(75);
    expect(calculateProgress(1, 3)).toBe(33);
  });

  it('returns 0 when total is 0', () => {
    expect(calculateProgress(0, 0)).toBe(0);
  });

  it('returns 100 when completed equals total', () => {
    expect(calculateProgress(10, 10)).toBe(100);
  });

  it('rounds to nearest integer', () => {
    expect(calculateProgress(1, 3)).toBe(33);
    expect(calculateProgress(2, 3)).toBe(67);
  });
});

describe('truncateText', () => {
  it('returns original text if shorter than maxLength', () => {
    expect(truncateText('short', 10)).toBe('short');
  });

  it('truncates and adds ellipsis', () => {
    expect(truncateText('This is a long text', 10)).toBe('This is...');
  });

  it('handles exact length', () => {
    expect(truncateText('exactly', 7)).toBe('exactly');
  });
});
