import { render, screen, fireEvent } from '@testing-library/react';
import ProductActions from '../product/ProductActions';

// Mock del componente Button
jest.mock('../common/Button', () => {
  return function MockButton({ text, onClick, theme }: { text: string; onClick: () => void; theme: string }) {
    return (
      <button 
        onClick={onClick} 
        className={`button-${theme}`}
        data-testid={`button-${text.toLowerCase().replace(/\s+/g, '-')}`}
      >
        {text}
      </button>
    );
  };
});

describe('ProductActions', () => {
  const defaultProps = {
    sellerName: 'Vendedor Ejemplo'
  };

  beforeEach(() => {
    // Mock de alert para verificar que se ejecuta
    jest.spyOn(window, 'alert').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renderiza el botón "Comprar ahora"', () => {
    render(<ProductActions {...defaultProps} />);
    
    const buyButton = screen.getByTestId('button-comprar-ahora');
    expect(buyButton).toBeTruthy();
    expect(buyButton.textContent).toBe('Comprar ahora');
    expect(buyButton.className).toContain('button-primary');
  });

  it('renderiza el botón "Agregar al carrito"', () => {
    render(<ProductActions {...defaultProps} />);
    
    const cartButton = screen.getByTestId('button-agregar-al-carrito');
    expect(cartButton).toBeTruthy();
    expect(cartButton.textContent).toBe('Agregar al carrito');
    expect(cartButton.className).toContain('button-secondary');
  });

  it('ejecuta alert al hacer clic en "Comprar ahora"', () => {
    render(<ProductActions {...defaultProps} />);
    
    const buyButton = screen.getByTestId('button-comprar-ahora');
    fireEvent.click(buyButton);
    
    expect(window.alert).toHaveBeenCalledWith('Comprar ahora');
  });

  it('ejecuta alert al hacer clic en "Agregar al carrito"', () => {
    render(<ProductActions {...defaultProps} />);
    
    const cartButton = screen.getByTestId('button-agregar-al-carrito');
    fireEvent.click(cartButton);
    
    expect(window.alert).toHaveBeenCalledWith('Agregar al carrito');
  });
});
