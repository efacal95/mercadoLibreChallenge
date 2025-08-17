import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProductDetail from '../product/ProductDetail';

// Mock del hook useProductDetail
const mockUseProductDetail = jest.fn();
jest.mock('../../hooks/useProductDetail', () => ({
  useProductDetail: () => mockUseProductDetail()
}));

// Mock de react-router-dom
const mockParams = { id: '123' };
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useParams: () => mockParams,
}));

// Mock de los componentes hijos
jest.mock('../product/ProductBreadcrumb', () => {
  return function MockProductBreadcrumb({ categories, productTitle }: any) {
    return (
      <div data-testid="product-breadcrumb">
        Breadcrumb: {categories?.join(' > ')} - {productTitle}
      </div>
    );
  };
});

jest.mock('../product/ProductImage', () => {
  return function MockProductImage({ src, alt }: any) {
    return (
      <div data-testid="product-image">
        <img src={src} alt={alt} />
      </div>
    );
  };
});

jest.mock('../product/ProductInfo', () => {
  return function MockProductInfo({ title, condition, soldQuantity, isFavorite, onFavoriteClick }: any) {
    return (
      <div data-testid="product-info">
        <h1>{title}</h1>
        <p>Condición: {condition}</p>
        <p>Vendidos: {soldQuantity}</p>
        <button 
          data-testid="favorite-button"
          onClick={onFavoriteClick}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
    );
  };
});

jest.mock('../product/ProductPricing', () => {
  return function MockProductPricing({ price, soldQuantity, sellerName }: any) {
    return (
      <div data-testid="product-pricing">
        <p>Precio: ${price?.amount}</p>
        <p>Vendidos: {soldQuantity}</p>
        <p>Vendedor: {sellerName}</p>
      </div>
    );
  };
});

jest.mock('../product/ProductDescription', () => {
  return function MockProductDescription({ description }: any) {
    return (
      <div data-testid="product-description">
        <h2>Descripción</h2>
        <p>{description}</p>
      </div>
    );
  };
});

describe('ProductDetail', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('muestra estado de carga', () => {
    mockUseProductDetail.mockReturnValue({
      product: null,
      loading: true,
      error: null,
      isFavorite: false,
      categories: [],
      formatPrice: jest.fn(),
      handleFavoriteClick: jest.fn()
    });

    render(
      <BrowserRouter>
        <ProductDetail />
      </BrowserRouter>
    );

    expect(screen.getByText('Cargando producto...')).toBeTruthy();
  });

  it('muestra mensaje de error', () => {
    mockUseProductDetail.mockReturnValue({
      product: null,
      loading: false,
      error: 'Error al cargar el producto',
      isFavorite: false,
      categories: [],
      formatPrice: jest.fn(),
      handleFavoriteClick: jest.fn()
    });

    render(
      <BrowserRouter>
        <ProductDetail />
      </BrowserRouter>
    );

    expect(screen.getByText('Error: Error al cargar el producto')).toBeTruthy();
    expect(screen.getByText('Volver al inicio')).toBeTruthy();
  });

  it('muestra mensaje cuando no se encuentra el producto', () => {
    mockUseProductDetail.mockReturnValue({
      product: null,
      loading: false,
      error: null,
      isFavorite: false,
      categories: [],
      formatPrice: jest.fn(),
      handleFavoriteClick: jest.fn()
    });

    render(
      <BrowserRouter>
        <ProductDetail />
      </BrowserRouter>
    );

    expect(screen.getByText('Producto no encontrado')).toBeTruthy();
    expect(screen.getByText('Volver al inicio')).toBeTruthy();
  });

  it('renderiza el producto correctamente cuando se carga exitosamente', () => {
    const mockProduct = {
      item: {
        id: '123',
        title: 'iPhone 13',
        condition: 'new',
        sold_quantity: 150,
        price: { currency: 'ARS', amount: 150000, decimals: 0 },
        picture: 'iphone13.jpg',
        description: 'Descripción del iPhone 13'
      },
      author: {
        name: 'Apple Store'
      }
    };

    const mockCategories = ['Electrónicos', 'Celulares', 'iPhone'];

    mockUseProductDetail.mockReturnValue({
      product: mockProduct,
      loading: false,
      error: null,
      isFavorite: false,
      categories: mockCategories,
      formatPrice: jest.fn(),
      handleFavoriteClick: jest.fn()
    });

    render(
      <BrowserRouter>
        <ProductDetail />
      </BrowserRouter>
    );

    // Verificar que se renderizan todos los componentes
    expect(screen.getByTestId('product-breadcrumb')).toBeTruthy();
    expect(screen.getByTestId('product-image')).toBeTruthy();
    expect(screen.getByTestId('product-info')).toBeTruthy();
    expect(screen.getByTestId('product-pricing')).toBeTruthy();
    expect(screen.getByTestId('product-description')).toBeTruthy();

    // Verificar contenido específico
    expect(screen.getByText('iPhone 13')).toBeTruthy();
    expect(screen.getByText('Condición: new')).toBeTruthy();
    expect(screen.getByText('Vendedor: Apple Store')).toBeTruthy();
    expect(screen.getByText('Descripción del iPhone 13')).toBeTruthy();
    
    // Verificar que ambos componentes muestran la información de ventas
    const productInfo = screen.getByTestId('product-info');
    const productPricing = screen.getByTestId('product-pricing');
    expect(productInfo.textContent).toContain('Vendidos: 150');
    expect(productPricing.textContent).toContain('Vendidos: 150');
  });
});
