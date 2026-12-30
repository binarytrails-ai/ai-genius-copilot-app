import { useId, useRef } from 'react';
import { CloseIcon, SearchIcon } from '../../components/icons';

export interface MenuSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function MenuSearch({ value, onChange }: MenuSearchProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);

  return (
    <search className="menu-search">
      <label className="menu-search__label" htmlFor={id}>
        Find a drink
      </label>
      <div className="menu-search__field">
        <SearchIcon className="menu-search__icon" />
        <input
          ref={input}
          id={id}
          className="menu-search__input"
          type="search"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== 'Escape') return;
            event.preventDefault();
            onChange('');
          }}
        />
        {value && (
          <button
            type="button"
            className="menu-search__clear"
            aria-label="Clear search"
            onClick={() => {
              onChange('');
              input.current?.focus();
            }}
          >
            <CloseIcon />
          </button>
        )}
      </div>
    </search>
  );
}
