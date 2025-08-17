import { render, screen } from '@testing-library/react';
import ProductImage from '../product/ProductImage';

describe('ProductImage', () => {
  const defaultProps = {
    src: 'https://example.com/image.jpg',
    alt: 'Product image'
  };

  it('renderiza la imagen con las props básicas', () => {
    render(<ProductImage {...defaultProps} />);
    
    const image = screen.getByRole('img');
    expect(image).toBeTruthy();
    expect(image.getAttribute('src')).toBe(defaultProps.src);
    expect(image.getAttribute('alt')).toBe(defaultProps.alt);
  });

  it('aplica la clase CSS por defecto', () => {
    render(<ProductImage {...defaultProps} />);
    
    const image = screen.getByRole('img');
    expect(image.className).toContain('product-detail-image');
  });

  it('permite personalizar la clase CSS', () => {
    const customClass = 'custom-image-class';
    render(<ProductImage {...defaultProps} className={customClass} />);
    
    const image = screen.getByRole('img');
    expect(image.className).toContain(customClass);
  });
});
