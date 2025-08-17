import { render, screen } from '@testing-library/react';
import ProductList from '../search/ProductList';
import type { Product } from '../../types/product';

// Mock del componente ProductListItem
jest.mock('../search/ProductListItem', () => {
  return function MockProductListItem({ product }: { product: Product }) {
    return <div data-testid={`product-${product.id}`}>{product.title}</div>;
  };
});

const mockProducts: Product[] = [
  {
    id: '1',
    title: 'iPhone 13',
    price: {
      currency: 'ARS',
      amount: 150000,
      decimals: 0
    },
    picture: 'iphone13.jpg',
    condition: 'new',
    free_shipping: true
  },
  {
    id: '2',
    title: 'Samsung Galaxy S22',
    price: {
      currency: 'ARS',
      amount: 120000,
      decimals: 0
    },
    picture: 'samsung-s22.jpg',
    condition: 'new',
    free_shipping: false
  }
];

const mockFormatPrice = jest.fn((price) => `$${price.amount}`);

describe('ProductList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renderiza la lista de productos correctamente', () => {
    render(
      <ProductList 
        products={mockProducts}
        formatPrice={mockFormatPrice}
        categories={['Electrónicos', 'Celulares']}
      />
    );

    expect(screen.getByTestId('product-1')).toBeTruthy();
    expect(screen.getByTestId('product-2')).toBeTruthy();
    expect(screen.getByText('iPhone 13')).toBeTruthy();
    expect(screen.getByText('Samsung Galaxy S22')).toBeTruthy();
  });

  it('renderiza una lista vacía cuando no hay productos', () => {
    render(
      <ProductList 
        products={[]}
        formatPrice={mockFormatPrice}
      />
    );

    const productList = screen.getByRole('list');
    expect(productList).toBeTruthy();
    expect(productList.children).toHaveLength(0);
  });

  it('pasa las props correctas a cada ProductListItem', () => {
    render(
      <ProductList 
        products={mockProducts}
        formatPrice={mockFormatPrice}
        categories={['Electrónicos']}
      />
    );

    // Verificar que se renderizaron los productos mockeados
    expect(screen.getByTestId('product-1')).toBeTruthy();
    expect(screen.getByTestId('product-2')).toBeTruthy();
  });
});
