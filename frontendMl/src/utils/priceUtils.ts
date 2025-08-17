import type { Price } from '../types/product';

/**
 * Formatea un precio según la configuración regional argentina
 * @param price - Objeto con currency, amount y decimals
 * @returns Precio formateado como string
 */
export const formatPrice = (price: Price): string => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: price.currency,
    minimumFractionDigits: price.decimals,
    maximumFractionDigits: price.decimals,
  }).format(price.amount);
};
