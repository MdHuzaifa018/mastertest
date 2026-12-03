import { createContext, use, useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const AccordionContext = createContext(null);
const ItemContext = createContext(null);

export function Accordion({
  type = 'single',
  defaultOpen = [],
  className = '',
  children,
}) {
  const [openItems, setOpenItems] = useState(() =>
    Array.isArray(defaultOpen) ? defaultOpen : defaultOpen ? [defaultOpen] : []
  );
  const baseId = useId();

  const toggleItem = (value) => {
    setOpenItems((prev) => {
      const isOpen = prev.includes(value);
      if (type === 'multiple') {
        return isOpen ? prev.filter((item) => item !== value) : [...prev, value];
      }
      return isOpen ? [] : [value];
    });
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem, baseId }}>
      <div className={`divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white ${className}`}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

Accordion.Item = function AccordionItem({ value, className = '', children }) {
  const ctx = use(AccordionContext);
  if (!ctx) throw new Error('Accordion.Item must be used inside <Accordion>');
  const isOpen = ctx.openItems.includes(value);

  return (
    <ItemContext.Provider value={{ value, isOpen }}>
      <div className={className}>{children}</div>
    </ItemContext.Provider>
  );
};

Accordion.Trigger = function AccordionTrigger({ className = '', children }) {
  const acc = use(AccordionContext);
  const item = use(ItemContext);
  if (!acc || !item) throw new Error('Accordion.Trigger must be inside <Accordion.Item>');

  return (
    <button
      type="button"
      id={`${acc.baseId}-trigger-${item.value}`}
      aria-expanded={item.isOpen}
      aria-controls={`${acc.baseId}-content-${item.value}`}
      onClick={() => acc.toggleItem(item.value)}
      className={[
        'w-full min-h-[52px] flex items-center justify-between gap-4 px-5 py-4 text-left',
        'text-sm sm:text-base font-semibold text-navy-900 hover:bg-slate-50/70 transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cobalt-600',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span>{children}</span>
      <ChevronDown
        className={[
          'h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200',
          item.isOpen ? 'rotate-180 text-cobalt-600' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-hidden="true"
      />
    </button>
  );
};

Accordion.Content = function AccordionContent({ className = '', children }) {
  const acc = use(AccordionContext);
  const item = use(ItemContext);
  if (!acc || !item) throw new Error('Accordion.Content must be inside <Accordion.Item>');

  if (!item.isOpen) return null;

  return (
    <div
      id={`${acc.baseId}-content-${item.value}`}
      role="region"
      aria-labelledby={`${acc.baseId}-trigger-${item.value}`}
      className={`px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed ${className}`}
    >
      {children}
    </div>
  );
};

export default Accordion;
