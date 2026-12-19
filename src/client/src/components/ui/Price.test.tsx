import { render, screen } from '@testing-library/react';
import { Price } from './Price';

describe('Price', () => {
  it('formats integer cents as Australian dollars', () => {
    render(
      <p>
        Flat white <Price cents={550} />
      </p>,
    );
    expect(screen.getByText('$5.50')).toBeInTheDocument();
  });

  it('formats thousands with a separator', () => {
    render(<Price cents={123456} />);
    expect(screen.getByText('$1,234.56')).toBeInTheDocument();
  });

  it('rejects non-integer cents', () => {
    expect(() => render(<Price cents={5.5} />)).toThrow(TypeError);
  });
});
