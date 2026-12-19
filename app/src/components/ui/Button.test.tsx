import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  it('renders a button with its accessible name and defaults to type="button"', () => {
    render(<Button>Add to order</Button>);
    const button = screen.getByRole('button', { name: 'Add to order' });
    expect(button).toHaveAttribute('type', 'button');
  });

  it('calls onClick when activated by keyboard', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Place order</Button>);

    await user.tab();
    expect(screen.getByRole('button', { name: 'Place order' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not fire onClick when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Place order
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Place order' });
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('keeps an icon out of the accessible name', () => {
    render(<Button icon={<svg aria-hidden="true" />}>Add</Button>);
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
  });
});
