import { formatCurrency, formatPercentage } from '../formatters';

describe('formatters', () => {
  it('formats currency', () => {
    expect(formatCurrency(1234.5)).toBe('$1,234.50');
  });

  it('formats percentage', () => {
    expect(formatPercentage(45.678)).toBe('45.7%');
  });
});
