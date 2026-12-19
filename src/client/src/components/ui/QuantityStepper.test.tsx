import { useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QuantityStepper } from './QuantityStepper';

function Harness({ initial = 1, min, max }: { initial?: number; min?: number; max?: number }) {
  const [value, setValue] = useState(initial);
  return <QuantityStepper itemName="Flat white" value={value} onChange={setValue} min={min} max={max} />;
}

describe('QuantityStepper', () => {
  it('groups the controls under the item name', () => {
    render(<Harness />);
    const group = screen.getByRole('group', { name: 'Flat white quantity' });
    expect(within(group).getByRole('button', { name: 'Remove one Flat white' })).toBeInTheDocument();
    expect(within(group).getByRole('button', { name: 'Add one Flat white' })).toBeInTheDocument();
  });

  it('announces the count through a polite live region', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('aria-live', 'polite');
    expect(status).toHaveTextContent('Flat white quantity: 1');

    await user.click(screen.getByRole('button', { name: 'Add one Flat white' }));
    expect(status).toHaveTextContent('Flat white quantity: 2');

    await user.click(screen.getByRole('button', { name: 'Remove one Flat white' }));
    await user.click(screen.getByRole('button', { name: 'Remove one Flat white' }));
    expect(status).toHaveTextContent('Flat white quantity: 0');
  });

  it('disables decrease at the minimum and increase at the maximum', async () => {
    const user = userEvent.setup();
    render(<Harness initial={1} min={1} max={2} />);

    expect(screen.getByRole('button', { name: 'Remove one Flat white' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Add one Flat white' }));
    expect(screen.getByRole('button', { name: 'Add one Flat white' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Remove one Flat white' })).toBeEnabled();
  });
});
