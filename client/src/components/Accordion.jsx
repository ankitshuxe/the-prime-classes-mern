import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Accordion({ items = [], defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  return (
    <div className="accordion-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question || idx} className={`accordion-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="accordion-trigger"
              aria-expanded={isOpen}
              aria-controls={`acc-panel-${idx}`}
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
              <div id={`acc-panel-${idx}`} className="accordion-panel">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
