import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Kiosk } from './Kiosk';

const menu = {
  coffee: [
    { id: 1, name: 'Flat white', category: 'coffee', description: '', priceCents: 550, available: true },
    { id: 2, name: 'Long black', category: 'coffee', description: '', priceCents: 450, available: true },
  ],
};

function mockFetch(orderResponse: () => Response) {
  const fetchMock = vi.fn(async (url: string) =>
    url === '/api/menu' ? new Response(JSON.stringify(menu)) : orderResponse(),
  );
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => vi.unstubAllGlobals());

describe('Kiosk cart and ordering', () => {
  it('adds, changes quantity, places the order, confirms and resets', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetch(
      () => new Response(JSON.stringify({ id: 9, number: 42, totalCents: 1550 }), { status: 201 }),
    );
    render(<Kiosk />);
    const cart = screen.getByRole('complementary', { name: 'Your order' });
    expect(within(cart).getByRole('button', { name: 'Place order' })).toBeDisabled();

    await user.click(await screen.findByRole('button', { name: 'Add Flat white to order' }));
    await user.click(screen.getByRole('button', { name: 'Add Long black to order' }));
    await user.click(within(cart).getByRole('button', { name: 'Add one Flat white' }));

    expect(within(cart).getByText('Flat white quantity 2. 3 items in your order, $15.50.')).toBeInTheDocument();
    expect(within(cart).getByText('$15.50')).toBeInTheDocument();

    await user.click(within(cart).getByRole('button', { name: 'Place order' }));

    expect(await screen.findByRole('heading', { name: /Order #42 — we’re on it/ })).toBeInTheDocument();
    expect(screen.getByText('$15.50')).toBeInTheDocument();
    const [, init] = fetchMock.mock.calls.at(-1) as unknown as [string, RequestInit];
    expect(JSON.parse(init.body as string)).toEqual({
      lines: [
        { itemId: 1, quantity: 2 },
        { itemId: 2, quantity: 1 },
      ],
    });

    await user.click(screen.getByRole('button', { name: 'Start new order' }));
    const fresh = screen.getByRole('complementary', { name: 'Your order' });
    expect(within(fresh).getByText('Nothing here yet. Add a drink to get started.')).toBeInTheDocument();
    expect(within(fresh).getByRole('button', { name: 'Place order' })).toBeDisabled();
  });

  it('removes a line when its quantity reaches zero', async () => {
    const user = userEvent.setup();
    mockFetch(() => new Response('{}'));
    render(<Kiosk />);
    await user.click(await screen.findByRole('button', { name: 'Add Flat white to order' }));
    await user.click(screen.getByRole('button', { name: 'Remove one Flat white' }));
    expect(screen.queryByRole('list', { name: 'Items in your order' })).not.toBeInTheDocument();
  });

  it('shows an inline error and keeps the cart when the API fails', async () => {
    const user = userEvent.setup();
    mockFetch(
      () =>
        new Response(JSON.stringify({ error: { code: 'ITEM_NOT_FOUND', message: 'Menu item 1 does not exist.' } }), {
          status: 404,
        }),
    );
    render(<Kiosk />);
    await user.click(await screen.findByRole('button', { name: 'Add Flat white to order' }));
    await user.click(screen.getByRole('button', { name: 'Place order' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Menu item 1 does not exist.');
    const lines = screen.getByRole('list', { name: 'Items in your order' });
    expect(within(lines).getByText('Flat white')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Place order' })).toBeEnabled();
  });
});
