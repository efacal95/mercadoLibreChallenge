import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProductBreadcrumb from '../product/ProductBreadcrumb';

// Mock de react-router-dom para evitar problemas con el contexto
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  Link: ({ to, children, className }: { to: string; children: React.ReactNode; className?: string }) => (
    <a href={to} className={className} data-testid="breadcrumb-link">
      {children}
    </a>
  )
}));

describe('ProductBreadcrumb', () => {
  const renderWithRouter = (component: React.ReactElement) => {
    return render(
      <MemoryRouter>
        {component}
      </MemoryRouter>
    );
  };

  it('renderiza el enlace "Volver al listado"', () => {
    renderWithRouter(<ProductBreadcrumb categories={[]} />);
    
    const backLink = screen.getByText('Volver al listado');
    expect(backLink).toBeTruthy();
    expect(backLink.closest('a')?.getAttribute('href')).toBe('/');
  });

  it('aplica la clase CSS correcta al contenedor', () => {
    renderWithRouter(<ProductBreadcrumb categories={[]} />);
    
    const container = screen.getByText('Volver al listado').closest('div');
    expect(container?.className).toContain('breadcrumb');
  });

  it('no renderiza categorías cuando el array está vacío', () => {
    renderWithRouter(<ProductBreadcrumb categories={[]} />);
    
    const separators = screen.queryAllByText('›');
    expect(separators).toHaveLength(0);
  });

  it('renderiza una categoría correctamente', () => {
    const categories = ['Electrónicos'];
    renderWithRouter(<ProductBreadcrumb categories={categories} />);
    
    const categoryLink = screen.getByText('Electrónicos');
    expect(categoryLink).toBeTruthy();
    expect(categoryLink.closest('a')?.getAttribute('href')).toBe('/items?search=Electr%C3%B3nicos');
  });

  it('renderiza múltiples categorías con separadores', () => {
    const categories = ['Electrónicos', 'Celulares', 'iPhone'];
    renderWithRouter(<ProductBreadcrumb categories={categories} />);
    
    // Verificar que todas las categorías están presentes
    categories.forEach(category => {
      const categoryLink = screen.getByText(category);
      expect(categoryLink).toBeTruthy();
    });
    
    // Verificar separadores (debería haber 3 separadores para 3 categorías: "Volver al listado" + 3 categorías = 4 elementos, por lo tanto 3 separadores)
    const separators = screen.getAllByText('›');
    expect(separators).toHaveLength(3);
  });

  it('mantiene la estructura correcta del breadcrumb', () => {
    const categories = ['Electrónicos', 'Celulares'];
    renderWithRouter(<ProductBreadcrumb categories={categories} />);
    
    const container = screen.getByText('Volver al listado').closest('div');
    const links = container?.querySelectorAll('a');
    const separators = container?.querySelectorAll('.breadcrumb-separator');
    
    expect(links).toHaveLength(3); // "Volver al listado" + 2 categorías
    expect(separators).toHaveLength(2); // 2 separadores para 3 elementos (Volver al listado + 2 categorías)
  });
});
