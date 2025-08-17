import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProductListItem from '../search/ProductListItem';
import type { Product } from '../../types/product';

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  Link: ({ children, to, state, className }: { 
    children: React.ReactNode; 
    to: string; 
    state?: any; 
    className?: string;
  }) => (
    <a href={to} data-testid="product-link" data-state={JSON.stringify(state)} className={className}>
      {children}
    </a>
  ),
}));

const mockProduct: Product = {
  id: '1',
  title: 'iPhone 13 Pro Max 256GB',
  price: {
    currency: 'ARS',
    amount: 1500000,
    decimals: 0
  },
  picture: 'https://example.com/iphone13.jpg',
  condition: 'new',
  free_shipping: true
};

const mockFormatPrice = jest.fn((price) => `$${price.amount.toLocaleString('es-AR')}`);

describe('ProductListItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renderiza el enlace con la ruta correcta', () => {
    render(
      <BrowserRouter>
        <ProductListItem 
          product={mockProduct}
          formatPrice={mockFormatPrice}
        />
      </BrowserRouter>
    );

    const link = screen.getByTestId('product-link');
    expect(link.getAttribute('href')).toBe('/items/1');
    expect(link.className).toContain('product-link');
  });

  it('pasa las categorías en el estado del enlace', () => {
    const categories = ['Electrónicos', 'Celulares', 'iPhone'];
    
    render(
      <BrowserRouter>
        <ProductListItem 
          product={mockProduct}
          formatPrice={mockFormatPrice}
          categories={categories}
        />
      </BrowserRouter>
    );

    const link = screen.getByTestId('product-link');
    expect(link.getAttribute('data-state')).toBe(JSON.stringify({ categories }));
  });

  it('muestra el indicador de envío gratis cuando free_shipping es true', () => {
    render(
      <BrowserRouter>
        <ProductListItem 
          product={mockProduct}
          formatPrice={mockFormatPrice}
        />
      </BrowserRouter>
    );

    expect(screen.getByText('Llega gratis mañana')).toBeTruthy();
  });
});
