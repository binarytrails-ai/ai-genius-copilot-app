import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { MENU_CATEGORIES, type MenuCategory, type MenuItem, type MenuResponse } from '@zava-brew/shared';
import { fetchMenu } from '../../api/menu';
import { CoffeeIllustration, categoryIllustrations } from '../../illustrations';
import { PlusIcon } from '../icons';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Price } from '../ui/Price';
import './MenuGrid.css';

export interface MenuGridProps {
  onAdd: (item: MenuItem) => void;
}

type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; menu: MenuResponse };

const categoryNames: Record<MenuCategory, string> = {
  coffee: 'Coffee',
  tea: 'Tea',
  cold: 'Cold drinks',
  food: 'Food',
};

export function MenuGrid({ onAdd }: MenuGridProps) {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [selected, setSelected] = useState<MenuCategory | null>(null);
  const [attempt, setAttempt] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<Partial<Record<MenuCategory, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading' });
    fetchMenu(controller.signal).then(
      (menu) => setState({ status: 'ready', menu }),
      () => {
        if (!controller.signal.aborted) setState({ status: 'error' });
      },
    );
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  if (state.status === 'loading') {
    return (
      <div className="menu-grid" aria-busy="true">
        <p role="status" className="visually-hidden">
          Loading the menu…
        </p>
        <div className="menu-grid__tabs-skeleton" aria-hidden="true" />
        <ul className="menu-grid__list" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <li key={i} className="menu-grid__skeleton" />
          ))}
        </ul>
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="menu-grid__message" role="alert">
        <h2>We couldn't load the menu</h2>
        <p>Check the connection and try again.</p>
        <Button variant="primary" onClick={retry}>
          Try again
        </Button>
      </div>
    );
  }

  const categories = MENU_CATEGORIES.filter((c) => (state.menu[c]?.length ?? 0) > 0);
  if (categories.length === 0) {
    return (
      <div className="menu-grid__message">
        <CoffeeIllustration className="menu-grid__empty-art" />
        <h2>Nothing on the menu yet</h2>
        <p>Check back soon, the baristas are getting ready.</p>
      </div>
    );
  }

  const active = selected && categories.includes(selected) ? selected : categories[0]!;
  const items = state.menu[active] ?? [];
  const tabId = (c: MenuCategory) => `${baseId}-tab-${c}`;
  const panelId = `${baseId}-panel`;

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = categories.length - 1;
    const next =
      event.key === 'ArrowRight' ? (index === last ? 0 : index + 1)
      : event.key === 'ArrowLeft' ? (index === 0 ? last : index - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    const target = categories[next]!;
    setSelected(target);
    tabRefs.current[target]?.focus();
  };

  return (
    <div className="menu-grid">
      <div role="tablist" aria-label="Menu categories" className="menu-grid__tabs">
        {categories.map((c, index) => (
          <button
            key={c}
            ref={(el) => {
              tabRefs.current[c] = el;
            }}
            type="button"
            role="tab"
            id={tabId(c)}
            aria-selected={c === active}
            aria-controls={panelId}
            tabIndex={c === active ? 0 : -1}
            className="menu-grid__tab"
            onClick={() => setSelected(c)}
            onKeyDown={(e) => onKeyDown(e, index)}
          >
            {categoryNames[c]}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={panelId} aria-labelledby={tabId(active)} tabIndex={0} className="menu-grid__panel">
        <ul className="menu-grid__list" key={active}>
          {items.map((item, index) => {
            const Illustration = categoryIllustrations[item.category];
            return (
              <Card
                as="li"
                key={item.id}
                className={`menu-card menu-card--${item.category}`}
                style={{ '--i': index } as CSSProperties}
              >
                <div className="menu-card__art">
                  <Illustration className="menu-card__illustration" />
                </div>
                <h3 className="menu-card__name">{item.name}</h3>
                <p className="menu-card__description">{item.description}</p>
                <div className="menu-card__footer">
                  <Price cents={item.priceCents} />
                  <Button
                    variant="primary"
                    icon={<PlusIcon aria-hidden="true" />}
                    aria-label={`Add ${item.name}`}
                    onClick={() => onAdd(item)}
                  >
                    Add
                  </Button>
                </div>
              </Card>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
