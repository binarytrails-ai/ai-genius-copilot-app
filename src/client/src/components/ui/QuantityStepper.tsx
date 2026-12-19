import { MAX_LINE_QUANTITY } from '@zava-brew/shared';
import { MinusIcon, PlusIcon } from '../icons';
import './QuantityStepper.css';

export interface QuantityStepperProps {
  /** Item name used in the button labels and the announcement, e.g. "Flat white". */
  itemName: string;
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
}

export function QuantityStepper({ itemName, value, onChange, min = 0, max = MAX_LINE_QUANTITY }: QuantityStepperProps) {
  const canDecrease = value > min;
  const canIncrease = value < max;

  return (
    <div className="zb-stepper" role="group" aria-label={`${itemName} quantity`}>
      <button
        type="button"
        className="zb-stepper__button"
        aria-label={`Remove one ${itemName}`}
        disabled={!canDecrease}
        onClick={() => onChange(value - 1)}
      >
        <MinusIcon />
      </button>
      <output className="zb-stepper__count" aria-live="polite" aria-atomic="true">
        <span className="visually-hidden">{itemName} quantity: </span>
        {value}
      </output>
      <button
        type="button"
        className="zb-stepper__button"
        aria-label={`Add one ${itemName}`}
        disabled={!canIncrease}
        onClick={() => onChange(value + 1)}
      >
        <PlusIcon />
      </button>
    </div>
  );
}
