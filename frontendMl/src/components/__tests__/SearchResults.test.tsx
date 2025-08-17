import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import SearchResults from '../search/SearchResults';

// Mock de react-router-dom
const mockSearchParams = new URLSearchParams();
const mockSetSearchParams = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useSearchParams: () => [mockSearchParams, mockSetSearchParams],
}));

// Mock del componente ProductList
jest.mock('../search/ProductList', () => {
  return function MockProductList({ products, formatPrice, categories }: any) {
    return (
      <div data-testid="product-list">
        <div data-testid="products-count">{products?.length || 0} productos</div>
        <div data-testid="categories-count">{categories?.length || 0} categorías</div>
        {products?.map((product: any, index: number) => (
          <div key={product.id || index} data-testid={`product-${index}`}>
            {product.title} - {formatPrice ? formatPrice(product.price) : 'Precio no disponible'}
          </div>
        ))}
      </div>
    );
  };
});

describe('SearchResults', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // limpiar todos los parámetros de búsqueda
    mockSearchParams.delete('search');
    // limpiar localStorage para evitar interferencia del cache
    localStorage.clear();
  });

  afterEach(() => {
    // limpiar mocks después de cada test
    jest.restoreAllMocks();
  });

  it('renderiza el componente SearchResults sin búsqueda', () => {
    render(
      <BrowserRouter>
        <SearchResults />
      </BrowserRouter>
    );

    // Sin búsqueda, el componente no debe mostrar nada
    expect(screen.queryByText('No se encontraron resultados')).toBeNull();
  });

  it('muestra estado de carga cuando hay búsqueda', async () => {
    mockSearchParams.set('search', 'iphone');
    
    // Mock de fetch que tarda en responder
    global.fetch = jest.fn().mockImplementation(() => 
      new Promise(resolve => setTimeout(() => resolve({
        ok: true,
        json: async () => ({ data: { items: [], categories: [] } })
      }), 100))
    );
    
    render(
      <BrowserRouter>
        <SearchResults />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Buscando productos...')).toBeTruthy();
    });
  });

  it('muestra mensaje cuando no hay resultados', async () => {
    mockSearchParams.set('search', 'xyz123');
    
    // Mock de fetch que retorna resultados vacíos
    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { items: [], categories: [] } })
    });

    render(
      <BrowserRouter>
        <SearchResults />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('No se encontraron resultados')).toBeTruthy();
    });

    expect(screen.getByText('Intenta con otros términos de búsqueda')).toBeTruthy();
  });

});
