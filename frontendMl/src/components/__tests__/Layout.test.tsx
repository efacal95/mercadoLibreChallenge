

import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Layout from '../layout/Layout';

// Mock de react-router-dom
const mockNavigate = jest.fn();
const mockUseLocation = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  useLocation: () => mockUseLocation(),
}));

// Mock del ícono Search de lucide-react
jest.mock('lucide-react', () => ({
  Search: ({ size, style }: { size: number; style: any }) => (
    <div data-testid="search-icon" data-size={size} style={style}>
      🔍
    </div>
  ),
}));

describe('Layout', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseLocation.mockReturnValue({
      pathname: '/',
      search: '',
      hash: '',
      state: null,
    });
  });

  it('renderiza el layout con children correctamente', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div data-testid="test-children">Contenido de prueba</div>
        </Layout>
      </BrowserRouter>
    );

    expect(screen.getByTestId('test-children')).toBeTruthy();
    expect(screen.getByText('Contenido de prueba')).toBeTruthy();
  });

  it('renderiza el logo con la imagen correcta', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Test content</div>
        </Layout>
      </BrowserRouter>
    );

    const logo = screen.getByAltText('MercadoLibre Challenge');
    expect(logo).toBeTruthy();
    expect(logo.getAttribute('src')).toBe('/images/mlLogo.webp');
  });

  it('renderiza el campo de búsqueda con placeholder correcto', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Test content</div>
        </Layout>
      </BrowserRouter>
    );

    const searchInput = screen.getByPlaceholderText('Buscar productos, marcas y más...');
    expect(searchInput).toBeTruthy();
    expect(searchInput.getAttribute('type')).toBe('text');
  });

  it('navega a la página de búsqueda al enviar el formulario con término válido', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Test content</div>
        </Layout>
      </BrowserRouter>
    );

    const searchInput = screen.getByPlaceholderText('Buscar productos, marcas y más...');
    const searchForm = screen.getByTestId('search-form');

    fireEvent.change(searchInput, { target: { value: 'iphone 13' } });
    fireEvent.submit(searchForm);

    expect(mockNavigate).toHaveBeenCalledWith('/items?search=iphone%2013');
  });

  it('navega al home al hacer clic en el logo', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Test content</div>
        </Layout>
      </BrowserRouter>
    );

    const logo = screen.getByAltText('MercadoLibre Challenge');
    fireEvent.click(logo);

    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
});
