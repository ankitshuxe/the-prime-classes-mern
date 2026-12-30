import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Accordion({ items = [], defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);
  const baseId = useId();

  return (
    <div className="accordion-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const triggerId = `${baseId}-trigger-${idx}`;
        return (
          <div key={item.question || idx} className={`accordion-item ${isOpen ? 'open' : ''}`}>
            <button
              id={triggerId}
              type="button"
              className="accordion-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span>{item.question}</span>
              <ChevronDown
                size={19}
                aria-hidden="true"
                style={{
                  flexShrink: 0,
                  transform: isOpen ? 'rotate(180deg)' : 'none',
                  transition: 'transform 180ms ease',
                  color: 'var(--teal-600)',
                }}
              />
            </button>
            {isOpen && (
              <div id={panelId} role="region" aria-labelledby={triggerId} className="accordion-panel">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
