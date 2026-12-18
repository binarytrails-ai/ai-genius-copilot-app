import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('adds, completes and deletes a task', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('New task'), 'Water the plants{Enter}');
    const checkbox = screen.getByRole('checkbox', { name: 'Water the plants' });
    expect(screen.getByText('1 task left')).toBeInTheDocument();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(screen.getByText('0 tasks left')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Delete Water the plants' }));
    expect(screen.queryByText('Water the plants')).not.toBeInTheDocument();
  });

  it('filters active and done tasks', async () => {
    const user = userEvent.setup();
    render(<App />);
    const input = screen.getByLabelText('New task');
    await user.type(input, 'First{Enter}');
    await user.type(input, 'Second{Enter}');
    await user.click(screen.getByRole('checkbox', { name: 'First' }));

    await user.click(screen.getByRole('button', { name: 'Active' }));
    expect(screen.queryByText('First')).not.toBeInTheDocument();
    expect(screen.getByText('Second')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Done' }));
    expect(screen.getByText('First')).toBeInTheDocument();
    expect(screen.queryByText('Second')).not.toBeInTheDocument();
  });

  it('keeps tasks after a reload', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await user.type(screen.getByLabelText('New task'), 'Persist me{Enter}');
    unmount();

    render(<App />);
    expect(screen.getByText('Persist me')).toBeInTheDocument();
  });

  it('turns natural language into a task with chips', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('New task'), 'Call mum tomorrow 6pm #family !high');
    expect(screen.getByText('Will add:')).toBeInTheDocument();

    await user.keyboard('{Enter}');
    const item = screen.getByRole('checkbox', { name: 'Call mum' }).closest('li')!;
    expect(item).toHaveTextContent('Tomorrow 18:00');
    expect(item).toHaveTextContent('#family');
    expect(item).toHaveTextContent('high');
  });
});