import { memo, useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { MENU_CATEGORIES, type MenuCategory, type MenuItem, type MenuResponse } from '@zava-brew/shared';
import { fetchMenu } from '../../api/menu';
import { CupMark } from '../../components/brand/CupMark';
import { CheckIcon, ColdGlyph, CoffeeGlyph, PlusIcon, TeaGlyph } from '../../components/icons';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Price } from '../../components/ui/Price';
import { CoffeeIllustration, illustrationFor } from '../../illustrations';
import './MenuGrid.css';

const CATEGORY_NAMES: Record<MenuCategory, string> = {
  coffee: 'Coffee',
  tea: 'Tea & more',
  cold: 'Iced drinks',
};

const CATEGORY_GLYPHS: Record<MenuCategory, typeof CoffeeGlyph> = {
  coffee: CoffeeGlyph,
  tea: TeaGlyph,
  cold: ColdGlyph,
};

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; menu: MenuResponse };

export interface MenuGridProps {
  onAdd?: (item: MenuItem) => void;
}

/** How long an Add button shows its "Added" confirmation. */
export const ADDED_FEEDBACK_MS = 1200;

/**
 * Add button that confirms briefly after a tap. Its accessible name never changes
 * (the cart's live region announces the result), so only the visible label swaps.
 */
function AddButton({ item, onAdd }: { item: MenuItem; onAdd?: (item: MenuItem) => void }) {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = () => {
    onAdd?.(item);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), ADDED_FEEDBACK_MS);
  };

  return (
    <Button
      variant="primary"
      size="sm"
      className="menu-card__add"
      data-added={added || undefined}
      icon={added ? <CheckIcon /> : <PlusIcon />}
      aria-label={`Add ${item.name}`}
      onClick={handleClick}
    >
      {added ? 'Added' : 'Add'}
    </Button>
  );
}

/** Memoised so cart changes in the page don't re-render every card; keep `onAdd` stable. */
export const MenuGrid = memo(function MenuGrid({ onAdd }: MenuGridProps) {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [active, setActive] = useState<MenuCategory | null>(null);
  const [query, setQuery] = useState('');
  const tabRefs = useRef<Partial<Record<MenuCategory, HTMLButtonElement | null>>>({});

  const request = useRef<AbortController | null>(null);

  // Each load (first or retry) cancels the one before it, and unmounting cancels the last.
  const load = useCallback(() => {
    request.current?.abort();
    const { signal } = (request.current = new AbortController());
    setState({ status: 'loading' });
    fetchMenu(signal).then(
      (menu) => setState({ status: 'ready', menu }),
      () => {
        if (!signal.aborted) setState({ status: 'error' });
      },
    );
  }, []);

  useEffect(() => {
    load();
    return () => request.current?.abort();
  }, [load]);

  if (state.status === 'loading') {
    return (
      <div className="menu-grid" aria-busy="true">
        <p className="visually-hidden" role="status">
          Getting the menu ready…
        </p>
        <ul className="menu-grid__items" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i} className="menu-skeleton">
              <span className="menu-skeleton__art" />
              <span className="menu-skeleton__line menu-skeleton__line--title" />
              <span className="menu-skeleton__line" />
              <span className="menu-skeleton__footer">
                <span className="menu-skeleton__line menu-skeleton__line--price" />
                <span className="menu-skeleton__pill" />
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="menu-grid__message" role="alert">
        <CupMark className="menu-grid__message-art" />
        <h2>Hmm, the menu’s not showing up</h2>
        <p>Give it another go, or come and order at the counter. We’re happy to help.</p>
        <Button variant="primary" onClick={load}>
          Try again
        </Button>
      </div>
    );
  }

  const categories = MENU_CATEGORIES.filter((c) => (state.menu[c]?.length ?? 0) > 0);
  if (categories.length === 0) {
    return (
      <div className="menu-grid__message">
        <CoffeeIllustration className="menu-grid__message-art" />
        <h2>The menu’s having a little break</h2>
        <p>Come and order at the counter for now. We’ll sort you out.</p>
      </div>
    );
  }

  const current = active && categories.includes(active) ? active : categories[0]!;
  const term = query.trim().toLocaleLowerCase('en-AU');
  const searching = term !== '';
  const items = searching
    ? categories
        .flatMap((c) => state.menu[c] ?? [])
        .filter((item) => item.name.toLocaleLowerCase('en-AU').includes(term))
    : (state.menu[current] ?? []);

  const onKeyDown = (event: KeyboardEvent) => {
    const index = categories.indexOf(current);
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = (index + 1) % categories.length;
        break;
      case 'ArrowLeft':
        next = (index - 1 + categories.length) % categories.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = categories.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const target = categories[next]!;
    setActive(target);
    tabRefs.current[target]?.focus();
  };

  return (
    <div className="menu-grid">
      <div className="menu-grid__search">
        <label htmlFor="menu-search" className="menu-grid__search-label">
          Search drinks
        </label>
        <input
          id="menu-search"
          type="search"
          className="menu-grid__search-input"
          placeholder="Search by name"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {!searching && (
      <div role="tablist" aria-label="Menu categories" className="menu-grid__tabs" onKeyDown={onKeyDown}>
        {categories.map((category) => {
          const Glyph = CATEGORY_GLYPHS[category];
          return (
            <button
              key={category}
              ref={(el) => {
                tabRefs.current[category] = el;
              }}
              role="tab"
              type="button"
              id={`tab-${category}`}
              aria-selected={category === current}
              aria-controls="menu-panel"
              tabIndex={category === current ? 0 : -1}
              className="menu-grid__tab"
              onClick={() => setActive(category)}
            >
              <Glyph className="menu-grid__tab-glyph" />
              {CATEGORY_NAMES[category]}
            </button>
          );
        })}
      </div>
      )}

      {searching && items.length === 0 ? (
        <div className="menu-grid__message" role="status">
          <CoffeeIllustration className="menu-grid__message-art" />
          <h2>No drinks match “{query.trim()}”</h2>
          <p>Check the spelling, or clear the search to see everything on the menu.</p>
          <Button variant="secondary" onClick={() => setQuery('')}>
            Clear search
          </Button>
        </div>
      ) : (
      <div
        {...(searching
          ? { role: 'region', 'aria-label': 'Search results' }
          : { role: 'tabpanel', id: 'menu-panel', 'aria-labelledby': `tab-${current}` })}
        tabIndex={0}
      >
        <ul className="menu-grid__items" key={searching ? 'search' : current}>
          {items.map((item, index) => {
            const Illustration = illustrationFor(item);
            return (
              <Card
                as="li"
                interactive
                key={item.id}
                className={`menu-card menu-card--${item.category}`}
                style={{ '--i': index } as CSSProperties}
              >
                <div className="menu-card__art">
                  <Illustration />
                </div>
                <h3 className="menu-card__name">{item.name}</h3>
                {item.description && <p className="menu-card__desc">{item.description}</p>}
                <footer className="menu-card__footer">
                  <Price cents={item.priceCents} className="menu-card__price" />
                  <AddButton item={item} onAdd={onAdd} />
                </footer>
              </Card>
            );
          })}
        </ul>
      </div>
      )}
    </div>
  );
});
