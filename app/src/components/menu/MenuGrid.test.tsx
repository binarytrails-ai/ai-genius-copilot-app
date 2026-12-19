import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { MenuItem, MenuResponse } from '@zava-brew/shared';
import { MenuGrid } from './MenuGrid';

const item = (id: number, name: string, category: MenuItem['category'], priceCents: number): MenuItem => ({
  id,
  name,
  category,
  description: `${name} description`,
  priceCents,
  available: true,
});

const menu: MenuResponse = {
  coffee: [item(1, 'Flat white', 'coffee', 480), item(2, 'Latte', 'coffee', 500)],
  tea: [item(3, 'Chai', 'tea', 520)],
  food: [item(4, 'Croissant', 'food', 650)],
};

const ok = (body: unknown) => new Response(JSON.stringify(body));

afterEach(() => vi.unstubAllGlobals());

describe('MenuGrid', () => {
  it('shows a loading state, then the first category', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ok(menu)));
    render(<MenuGrid onAdd={() => {}} />);

    expect(screen.getByRole('status')).toHaveTextContent('Loading the menu');
    expect(await screen.findByRole('tab', { name: 'Coffee', selected: true })).toBeInTheDocument();
    expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(['Coffee', 'Tea', 'Food']);
    expect(screen.getByText('Flat white')).toBeInTheDocument();
    expect(screen.getByText('$4.80')).toBeInTheDocument();
  });

  it('switches category by click and by keyboard', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ok(menu)));
    const user = userEvent.setup();
    render(<MenuGrid onAdd={() => {}} />);

    await user.click(await screen.findByRole('tab', { name: 'Tea' }));
    expect(screen.getByText('Chai')).toBeInTheDocument();
    expect(screen.queryByText('Flat white')).not.toBeInTheDocument();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Food', selected: true })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Coffee', selected: true })).toHaveFocus();
    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Food' })).toHaveFocus();
    await user.keyboard('{Home}');
    expect(screen.getByRole('tab', { name: 'Coffee' })).toHaveFocus();
  });

  it('calls onAdd with the item', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ok(menu)));
    const onAdd = vi.fn();
    const user = userEvent.setup();
    render(<MenuGrid onAdd={onAdd} />);

    await user.click(await screen.findByRole('button', { name: 'Add Latte' }));
    expect(onAdd).toHaveBeenCalledWith(menu.coffee![1]);
  });

  it('shows an error and recovers on retry', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('{}', { status: 500 }))
      .mockResolvedValueOnce(ok(menu));
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(<MenuGrid onAdd={() => {}} />);

    expect(await screen.findByRole('alert')).toHaveTextContent("couldn't load the menu");
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('tab', { name: 'Coffee' })).toBeInTheDocument();
  });

  it('shows an empty state when there are no items', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ok({})));
    render(<MenuGrid onAdd={() => {}} />);

    expect(await screen.findByRole('heading', { name: 'Nothing on the menu yet' })).toBeInTheDocument();
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
  });
});
