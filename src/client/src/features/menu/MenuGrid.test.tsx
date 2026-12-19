import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { MenuResponse } from '@zava-brew/shared';
import { MenuGrid } from './MenuGrid';

const menu: MenuResponse = {
  coffee: [
    { id: 1, name: 'Flat white', category: 'coffee', description: 'Silky milk', priceCents: 450, available: true },
  ],
  tea: [{ id: 2, name: 'Chai', category: 'tea', description: 'Spiced', priceCents: 480, available: true }],
};

function mockFetch(...responses: Array<Response | Promise<Response>>) {
  const fn = vi.fn();
  responses.forEach((r) => fn.mockResolvedValueOnce(r));
  vi.stubGlobal('fetch', fn);
  return fn;
}

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

afterEach(() => vi.unstubAllGlobals());

describe('MenuGrid', () => {
  it('shows a loading state, then the first category', async () => {
    mockFetch(json(menu));
    render(<MenuGrid />);
    expect(screen.getByRole('status')).toHaveTextContent('Getting the menu ready');
    expect(await screen.findByText('Flat white')).toBeInTheDocument();
    expect(screen.getByText('$4.50')).toBeInTheDocument();
  });

  it('shows an error and retries', async () => {
    const fetchMock = mockFetch(json({ error: { code: 'X', message: 'nope' } }, 500), json(menu));
    render(<MenuGrid />);
    expect(await screen.findByRole('alert')).toHaveTextContent('the menu’s not showing up');
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Flat white')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('shows an empty state', async () => {
    mockFetch(json({}));
    render(<MenuGrid />);
    expect(await screen.findByText('The menu’s having a little break')).toBeInTheDocument();
  });

  it('switches tabs by click and keyboard, and reports Add', async () => {
    mockFetch(json(menu));
    const onAdd = vi.fn();
    render(<MenuGrid onAdd={onAdd} />);
    await screen.findByText('Flat white');

    const coffee = screen.getByRole('tab', { name: 'Coffee' });
    const tea = screen.getByRole('tab', { name: 'Tea & hot choc' });
    expect(coffee).toHaveAttribute('aria-selected', 'true');

    await userEvent.click(tea);
    expect(await screen.findByText('Chai')).toBeInTheDocument();
    expect(screen.queryByText('Flat white')).not.toBeInTheDocument();

    tea.focus();
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(coffee).toHaveAttribute('aria-selected', 'true'));
    expect(coffee).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(tea).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Home}');
    expect(coffee).toHaveAttribute('aria-selected', 'true');

    await userEvent.click(screen.getByRole('button', { name: 'Add Flat white' }));
    expect(onAdd).toHaveBeenCalledWith(menu.coffee![0]);
  });
});
