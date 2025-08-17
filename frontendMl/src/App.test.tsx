import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// Mock de los componentes hijos para evitar dependencias complejas
jest.mock('./components/layout/Layout', () => {
  return function MockLayout({ children }: { children: React.ReactNode }) {
    return (
      <div data-testid="layout">
        <header data-testid="header">Header</header>
        <main data-testid="main">{children}</main>
      </div>
    );
  };
});

jest.mock('./components/search/SearchResults', () => {
  return function MockSearchResults() {
    return <div data-testid="search-results">Search Results Component</div>;
  };
});

jest.mock('./components/product/ProductDetail', () => {
  return function MockProductDetail() {
    return <div data-testid="product-detail">Product Detail Component</div>;
  };
});

// Mock de react-router-dom para evitar conflictos con el Router interno
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  BrowserRouter: ({ children }: { children: React.ReactNode }) => <div data-testid="browser-router">{children}</div>,
  Routes: ({ children }: { children: React.ReactNode }) => <div data-testid="routes">{children}</div>,
  Route: ({ element }: { element: React.ReactNode }) => <div data-testid="route">{element}</div>,
}));

describe('App', () => {
  it('renderiza el componente App correctamente', () => {
    render(<App />);

    expect(screen.getByTestId('browser-router')).toBeTruthy();
    expect(screen.getByTestId('layout')).toBeTruthy();
    expect(screen.getByTestId('routes')).toBeTruthy();
  });

  it('renderiza la página de inicio por defecto', () => {
    render(<App />);

    expect(screen.getByText('Bienvenido a Mercado Libre')).toBeTruthy();
    expect(screen.getByText('Encuentra lo que buscas')).toBeTruthy();
  });

  it('pasa correctamente los children al Layout', () => {
    render(<App />);

    const main = screen.getByTestId('main');
    expect(main).toBeTruthy();

    // Verificar que el contenido está dentro del main
    expect(main.textContent).toContain('Bienvenido a Mercado Libre');
  });
});
