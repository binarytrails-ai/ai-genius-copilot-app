import { render, screen, within } from '@testing-library/react';
import App from './App';

afterEach(() => {
  vi.unstubAllGlobals();
  window.history.pushState({}, '', '/');
});

describe('App routing', () => {
  it('renders the kiosk shell at /', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ coffee: [{ id: 1, name: 'Flat white', category: 'coffee', description: 'Silky', priceCents: 450, available: true }] }))));
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'What are you after today?' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Zava Brew' })).toBeInTheDocument();

    expect(await screen.findByRole('tab', { name: 'Coffee' })).toBeInTheDocument();

    const cart = screen.getByRole('complementary', { name: 'Your order' });
    expect(within(cart).getByText('$0.00')).toBeInTheDocument();
    expect(within(cart).getByRole('button', { name: 'Place order' })).toBeDisabled();
  });

  it('renders the barista board at /board', () => {
    window.history.pushState({}, '', '/board');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Barista board' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'All quiet for now' })).toBeInTheDocument();
  });

  it('treats a trailing slash on /board/ as the board', () => {
    window.history.pushState({}, '', '/board/');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Barista board' })).toBeInTheDocument();
  });
});
