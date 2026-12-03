import { createContext, use, useId, useState } from 'react';

const TabsContext = createContext(null);

function useTabsContext() {
  const ctx = use(TabsContext);
  if (!ctx) {
    throw new Error('Tabs compound components must be used inside <Tabs>');
  }
  return ctx;
}

export function Tabs({
  defaultValue,
  value: controlledValue,
  onValueChange,
  children,
  className = '',
}) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const baseId = useId();
  const activeValue = controlledValue !== undefined ? controlledValue : uncontrolledValue;

  const setActiveValue = (next) => {
    if (controlledValue === undefined) {
      setUncontrolledValue(next);
    }
    onValueChange?.(next);
  };

  return (
    <TabsContext.Provider value={{ activeValue, setActiveValue, baseId }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
}

Tabs.List = function TabsList({ children, className = '', label = 'Tabs' }) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={[
        'inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 border border-slate-200/80',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
};

Tabs.Trigger = function TabsTrigger({ value, children, className = '', disabled = false }) {
  const { activeValue, setActiveValue, baseId } = useTabsContext();
  const isActive = activeValue === value;

  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={isActive}
      aria-controls={`${baseId}-panel-${value}`}
      disabled={disabled}
      onClick={() => setActiveValue(value)}
      className={[
        'min-h-[38px] px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        isActive
          ? 'bg-white text-navy-900 shadow-sm'
          : 'text-slate-600 hover:text-navy-900 hover:bg-white/60',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </button>
  );
};

Tabs.Panel = function TabsPanel({ value, children, className = '' }) {
  const { activeValue, baseId } = useTabsContext();
  const isActive = activeValue === value;

  if (!isActive) return null;

  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      tabIndex={0}
      className={`focus-visible:outline-none ${className}`}
    >
      {children}
    </div>
  );
};

export default Tabs;
