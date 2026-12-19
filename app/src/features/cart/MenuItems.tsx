import { useEffect, useState } from 'react';
import type { MenuItem, MenuResponse } from '@zava-brew/shared';
import { Button } from '../../components/ui/Button';
import { Price } from '../../components/ui/Price';
import './MenuItems.css';

export interface MenuItemsProps {
  onAdd: (item: MenuItem) => void;
}

/** Minimal add-to-order list until the full menu browser lands. */
export function MenuItems({ onAdd }: MenuItemsProps) {
  const [items, setItems] = useState<MenuItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    setFailed(false);
    fetch('/api/menu')
      .then((res) => (res.ok ? (res.json() as Promise<MenuResponse>) : Promise.reject(new Error('menu'))))
      .then((menu) => live && setItems(Object.values(menu).flat()))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [attempt]);

  if (failed) {
    return (
      <div className="menu-items__status">
        <p>We couldn&rsquo;t load the menu.</p>
        <Button variant="secondary" onClick={() => setAttempt((n) => n + 1)}>
          Retry
        </Button>
      </div>
    );
  }
  if (!items) {
    return <p className="menu-items__status">Loading the menu…</p>;
  }

  return (
    <ul className="menu-items" aria-label="Menu items">
      {items.map((item) => (
        <li key={item.id} className="menu-items__row">
          <span className="menu-items__name">{item.name}</span>
          <Price cents={item.priceCents} />
          <Button variant="primary" onClick={() => onAdd(item)} aria-label={`Add ${item.name} to order`}>
            Add
          </Button>
        </li>
      ))}
    </ul>
  );
}
