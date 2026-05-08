import { useCallback } from 'react';
import { usePlacesAutocomplete } from '../hooks/usePlacesAutocomplete';

export default function LocationInput({ label, placeholder, value, onPlaceSelected, icon }) {
  const handleSelect = useCallback(
    (place) => onPlaceSelected(place),
    [onPlaceSelected]
  );

  const inputRef = usePlacesAutocomplete(handleSelect);

  return (
    <div className="relative flex flex-col gap-1">
      <label className="text-xs font-medium tracking-widest uppercase text-[var(--muted)]">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)] text-lg">
          {icon}
        </span>
        <input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          defaultValue={value?.name || ''}
          className="
            w-full bg-[var(--surface)] border border-[var(--border)]
            rounded-xl pl-11 pr-4 py-3.5
            text-[var(--text)] text-sm placeholder:text-[var(--muted)]
            focus:outline-none focus:border-[var(--pickme)]
            transition-colors duration-200
          "
        />
      </div>
    </div>
  );
}
