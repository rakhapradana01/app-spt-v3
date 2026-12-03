export interface TabOption<T extends string = string> {
  value: T;
  label: string;
  count?: number;
}

interface TabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
}

export function Tabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = 'Navigasi tab',
}: TabsProps<T>) {
  return (
    <div className="espt-segmented" role="tablist" aria-label={ariaLabel}>
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={`espt-segmented__btn ${
              isActive ? 'espt-segmented__btn--active' : ''
            }`}
          >
            <span>{option.label}</span>
            {typeof option.count === 'number' && (
              <span className="espt-segmented__count">{option.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
