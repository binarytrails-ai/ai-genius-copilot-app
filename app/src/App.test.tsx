import { render, screen, within } from '@testing-library/react';
import App from './App';

afterEach(() => {
  window.history.pushState({}, '', '/');
});

describe('App routing', () => {
  it('renders the kiosk shell at /', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'What can we make you?' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Zava Brew' })).toBeInTheDocument();

    const categories = screen.getByRole('list', { name: 'Menu categories' });
    expect(within(categories).getAllByRole('listitem')).toHaveLength(4);

    const cart = screen.getByRole('complementary', { name: 'Your order' });
    expect(within(cart).getByText('$0.00')).toBeInTheDocument();
    expect(within(cart).getByRole('button', { name: 'Place order' })).toBeDisabled();
  });

  it('renders the barista board at /board', () => {
    window.history.pushState({}, '', '/board');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Barista board' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Orders will appear here' })).toBeInTheDocument();
  });

  it('treats a trailing slash on /board/ as the board', () => {
    window.history.pushState({}, '', '/board/');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Barista board' })).toBeInTheDocument();
  });
});
