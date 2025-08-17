import { render, screen } from '@testing-library/react';
import Button from '../common/Button';

describe('Button', () => {
  it('renderiza el botón con el texto correcto', () => {
    render(<Button theme="primary" text="Haz clic aquí" />);
    
    expect(screen.getByRole('button', { name: 'Haz clic aquí' })).toBeTruthy();
  });

  it('aplica las clases CSS correctas según el tema', () => {
    const { rerender } = render(<Button theme="primary" text="Botón Primario" />);
    
    let button = screen.getByRole('button');
    expect(button.className).toContain('button');
    expect(button.className).toContain('button--primary');

    rerender(<Button theme="secondary" text="Botón Secundario" />);
    button = screen.getByRole('button');
    expect(button.className).toContain('button');
    expect(button.className).toContain('button--secondary');
  });
});
