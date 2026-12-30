import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { MenuResponse } from '@zava-brew/shared';
import { ADDED_FEEDBACK_MS, MenuGrid } from './MenuGrid';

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
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(await screen.findByText('Flat white')).toBeInTheDocument();
    expect(screen.getByText('$4.50')).toBeInTheDocument();
  });

  it('shows an error and retries', async () => {
    const fetchMock = mockFetch(json({ error: { code: 'X', message: 'nope' } }, 500), json(menu));
    render(<MenuGrid />);
    const alert = await screen.findByRole('alert');
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
    await userEvent.click(within(alert).getByRole('button', { name: /try again/i }));
    expect(await screen.findByText('Flat white')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('shows an empty state', async () => {
    mockFetch(json({}));
    render(<MenuGrid />);
    expect(await screen.findByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('switches tabs by click and keyboard, and reports Add', async () => {
    mockFetch(json(menu));
    const onAdd = vi.fn();
    render(<MenuGrid onAdd={onAdd} />);
    await screen.findByText('Flat white');

    const coffee = screen.getByRole('tab', { name: 'Coffee' });
    const tea = screen.getByRole('tab', { name: 'Tea & more' });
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

  it('searches every category by name and restores the chosen tab when cleared', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetch(json(menu));
    render(<MenuGrid />);
    await screen.findByText('Flat white');
    await user.click(screen.getByRole('tab', { name: 'Tea & more' }));

    const search = screen.getByRole('searchbox');
    const addNames = () =>
      screen.queryAllByRole('button', { name: /^Add / }).map((button) => button.getAttribute('aria-label'));

    await user.type(search, 'FLAT');
    expect(addNames()).toEqual(['Add Flat white']);
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/\b1\b/);

    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(search).toHaveValue('');
    expect(search).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Tea & more' })).toHaveAttribute('aria-selected', 'true');
    expect(addNames()).toEqual(['Add Chai']);

    await user.type(search, 'zzz');
    expect(addNames()).toEqual([]);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/\b0\b/);

    await user.keyboard('{Escape}');
    expect(search).toHaveValue('');
    expect(screen.getByRole('tab', { name: 'Tea & more' })).toHaveAttribute('aria-selected', 'true');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('confirms an Add briefly without changing the button name', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      mockFetch(json(menu));
      const onAdd = vi.fn();
      render(<MenuGrid onAdd={onAdd} />);

      const add = await screen.findByRole('button', { name: 'Add Flat white' });
      expect(add).not.toHaveAttribute('data-added');

      await user.click(add);
      expect(onAdd).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('button', { name: 'Add Flat white' })).toHaveAttribute('data-added');

      // A second tap still adds, and restarts the confirmation.
      await user.click(add);
      expect(onAdd).toHaveBeenCalledTimes(2);

      act(() => vi.advanceTimersByTime(ADDED_FEEDBACK_MS));
      expect(screen.getByRole('button', { name: 'Add Flat white' })).not.toHaveAttribute('data-added');
    } finally {
      vi.useRealTimers();
    }
  });
});
