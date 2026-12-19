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
    // No item count beside the heading while the order is empty.
    expect(within(cart).getByRole('heading', { level: 2 }).textContent).not.toMatch(/\d/);

    await user.click(await screen.findByRole('button', { name: 'Add Flat white' }));
    await user.click(screen.getByRole('button', { name: 'Add Long black' }));
    await user.click(within(cart).getByRole('button', { name: 'Add one Flat white' }));

    expect(within(cart).getByRole('heading', { level: 2, name: /\b3\b/ })).toBeInTheDocument();

    expect(within(cart).getByText(/Flat white.*\b2\b.*3 items.*\$15\.50/)).toBeInTheDocument();
    expect(within(cart).getByText('$15.50')).toBeInTheDocument();

    await user.click(within(cart).getByRole('button', { name: 'Place order' }));

    expect(await screen.findByRole('heading', { name: /\b42\b/ })).toBeInTheDocument();
    expect(screen.getByText('$15.50')).toBeInTheDocument();
    const [, init] = fetchMock.mock.calls.at(-1) as unknown as [string, RequestInit];
    expect(JSON.parse(init.body as string)).toEqual({
      lines: [
        { itemId: 1, quantity: 2 },
        { itemId: 2, quantity: 1 },
      ],
    });

    await user.click(screen.getByRole('button', { name: 'Start a new order' }));
    const fresh = screen.getByRole('complementary', { name: 'Your order' });
    expect(within(fresh).queryByRole('list', { name: 'Items in your order' })).not.toBeInTheDocument();
    expect(within(fresh).getByText('$0.00')).toBeInTheDocument();
    expect(within(fresh).getByRole('button', { name: 'Place order' })).toBeDisabled();
  });

  it('removes a line when its quantity reaches zero', async () => {
    const user = userEvent.setup();
    mockFetch(() => new Response('{}'));
    render(<Kiosk />);
    await user.click(await screen.findByRole('button', { name: 'Add Flat white' }));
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
    await user.click(await screen.findByRole('button', { name: 'Add Flat white' }));
    await user.click(screen.getByRole('button', { name: 'Place order' }));

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    const lines = screen.getByRole('list', { name: 'Items in your order' });
    expect(within(lines).getByText('Flat white')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Place order' })).toBeEnabled();
  });
});

describe('Kiosk cart on narrow screens', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'matchMedia',
      (query: string) =>
        ({ matches: true, media: query, addEventListener: () => {}, removeEventListener: () => {} }) as unknown as MediaQueryList,
    );
    // jsdom may lack modal dialogs; emulate just the open/close state.
    if (!HTMLDialogElement.prototype.showModal) {
      HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
        this.setAttribute('open', '');
      };
    }
    if (!HTMLDialogElement.prototype.close) {
      HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
        this.removeAttribute('open');
        this.dispatchEvent(new Event('close'));
      };
    }
  });

  it('shows a summary bar and opens the order in a bottom sheet', async () => {
    const user = userEvent.setup();
    mockFetch(() => new Response('{}'));
    render(<Kiosk />);
    const cart = screen.getByRole('complementary', { name: 'Your order' });
    expect(within(cart).queryByText(/\d+ items?/)).not.toBeInTheDocument();

    await user.click(await screen.findByRole('button', { name: 'Add Flat white' }));
    // The summary bar (outside the sheet) shows the count.
    expect(within(cart).getAllByText('1 item').filter((el) => !el.closest('dialog'))).toHaveLength(1);

    await user.click(within(cart).getByRole('button', { name: 'View order' }));
    const sheet = screen.getByRole('dialog', { name: 'Your order' });
    expect(within(sheet).getByRole('button', { name: 'Place order' })).toBeEnabled();
    expect(within(sheet).getByText('Flat white')).toBeInTheDocument();

    await user.click(within(sheet).getByRole('button', { name: 'Back to menu' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
