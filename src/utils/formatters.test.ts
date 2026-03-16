import { describe, it, expect } from 'vitest';
import { formatCurrency } from './formatters';

describe('formatCurrency helper', () => {
  it('debería formatear CLP sin decimales', () => {
    const result = formatCurrency(5000, 'CLP');
    // Verificamos que contenga el signo $ y el punto de miles
    expect(result).toContain('$');
    expect(result).toContain('5.000');
  });

  it('debería formatear BTC con precisión de 8 decimales', () => {
    const result = formatCurrency(0.00012345, 'BTC');
    expect(result).toBe('₿0.00012345');
  });

  it('debería manejar montos en USD con comas y decimales', () => {
    const result = formatCurrency(1250.5, 'USD');
    expect(result).toContain('1,250.50');
  });
});