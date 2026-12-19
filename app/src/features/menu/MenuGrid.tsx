import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { MENU_CATEGORIES, type MenuCategory, type MenuItem, type MenuResponse } from '@zava-brew/shared';
import { fetchMenu } from '../../api/menu';
import { Button } from '../../components/ui/Button';
import { Price } from '../../components/ui/Price';
import { categoryIllustrations } from '../../illustrations';
import './MenuGrid.css';

const CATEGORY_NAMES: Record<MenuCategory, string> = {
  coffee: 'Coffee',
  tea: 'Tea',
  cold: 'Cold drinks',
  food: 'Food',
};

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; menu: MenuResponse };

export interface MenuGridProps {
  onAdd?: (item: MenuItem) => void;
}

export function MenuGrid({ onAdd }: MenuGridProps) {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [active, setActive] = useState<MenuCategory | null>(null);
  const tabRefs = useRef<Partial<Record<MenuCategory, HTMLButtonElement | null>>>({});

  const load = useCallback((signal?: AbortSignal) => {
    setState({ status: 'loading' });
    fetchMenu(signal).then(
      (menu) => setState({ status: 'ready', menu }),
      () => {
        if (!signal?.aborted) setState({ status: 'error' });
      },
    );
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  if (state.status === 'loading') {
    return (
      <div className="menu-grid" aria-busy="true">
        <p className="menu-grid__sr" role="status">
          Loading the menu…
        </p>
        <ul className="menu-grid__items" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i} className="menu-card menu-card--skeleton" />
          ))}
        </ul>
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="menu-grid__message" role="alert">
        <h2>We couldn’t load the menu</h2>
        <p>Check your connection and give it another go.</p>
        <Button variant="primary" onClick={() => load()}>
          Try again
        </Button>
      </div>
    );
  }

  const categories = MENU_CATEGORIES.filter((c) => (state.menu[c]?.length ?? 0) > 0);
  if (categories.length === 0) {
    return (
      <div className="menu-grid__message">
        <h2>Nothing on the menu yet</h2>
        <p>Please check back soon.</p>
      </div>
    );
  }

  const current = active && categories.includes(active) ? active : categories[0]!;
  const items = state.menu[current] ?? [];
  const Illustration = categoryIllustrations[current];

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
      <div role="tablist" aria-label="Menu categories" className="menu-grid__tabs" onKeyDown={onKeyDown}>
        {categories.map((category) => (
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
            {CATEGORY_NAMES[category]}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="menu-panel" aria-labelledby={`tab-${current}`} tabIndex={0}>
        <ul className="menu-grid__items" key={current}>
          {items.map((item, index) => (
            <li
              key={item.id}
              className={`menu-card menu-card--${item.category}`}
              style={{ '--i': index } as CSSProperties}
            >
              <div className="menu-card__art">
                <Illustration />
              </div>
              <h3 className="menu-card__name">{item.name}</h3>
              <p className="menu-card__desc">{item.description}</p>
              <div className="menu-card__footer">
                <Price cents={item.priceCents} />
                <Button variant="primary" aria-label={`Add ${item.name}`} onClick={() => onAdd?.(item)}>
                  Add
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
