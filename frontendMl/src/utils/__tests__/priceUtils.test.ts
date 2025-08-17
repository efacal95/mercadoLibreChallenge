import { formatPrice } from '../priceUtils';

describe('formatPrice', () => {

  it('formatea precio en pesos argentinos sin decimales', () => {
    const price = {
      currency: 'ARS',
      amount: 150000,
      decimals: 0
    };

    const result = formatPrice(price);
    expect(result).toMatch(/^\$.*150\.000$/);
  });

  it('formatea precio en pesos argentinos con decimales', () => {
    const price = {
      currency: 'ARS',
      amount: 150000,
      decimals: 2
    };

    const result = formatPrice(price);
    expect(result).toMatch(/^\$.*150\.000,00$/);
  });

  it('formatea precio en dólares', () => {
    const price = {
      currency: 'USD',
      amount: 100,
      decimals: 2
    };

    const result = formatPrice(price);
    expect(result).toMatch(/^US\$.*100,00$/);
  });

  it('formatea precio con cero decimales', () => {
    const price = {
      currency: 'ARS',
      amount: 0,
      decimals: 0
    };

    const result = formatPrice(price);
    expect(result).toMatch(/^\$.*0$/);
  });

  it('formatea precio con valores grandes', () => {
    const price = {
      currency: 'ARS',
      amount: 999999999,
      decimals: 0
    };

    const result = formatPrice(price);
    expect(result).toMatch(/^\$.*999\.999\.999$/);
  });
});
