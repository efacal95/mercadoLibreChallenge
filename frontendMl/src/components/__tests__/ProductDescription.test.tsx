import { render, screen } from '@testing-library/react';
import ProductDescription from '../product/ProductDescription';

describe('ProductDescription', () => {
  const defaultProps = {
    description: 'Esta es una descripción de prueba del producto'
  };

  it('renderiza la descripción del producto', () => {
    render(<ProductDescription {...defaultProps} />);
    
    const description = screen.getByText(defaultProps.description);
    expect(description).toBeTruthy();
  });

});
