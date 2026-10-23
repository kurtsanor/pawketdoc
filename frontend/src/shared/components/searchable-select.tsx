import { useEffect, useId, useRef, useState, type RefCallback } from "react";
import { IconCheck, IconChevronDown, IconRosetteDiscountCheckFilled } from "@tabler/icons-react";

type Option = { value: string; label: string; isVerified?: boolean; searchText?: string };

type SearchableSelectProps = {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  onBlur?: () => void;
  inputRef?: RefCallback<HTMLInputElement>;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
};

export function SearchableSelect({
  label, value, options, onChange, onBlur, inputRef,
  placeholder = "Search or select", disabled = false, invalid = false,
}: SearchableSelectProps) {
  const id = useId();
  const input = useRef<HTMLInputElement | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const expanded = open && !disabled;
  const selectedOption = options.find((option) => option.value === value);
  const search = query.trim().toLocaleLowerCase();
  const matches = options
    .map((option) => {
      const searchableText = [
        option.label,
        option.searchText,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase();

      const score =
        searchableText === search
          ? 0
          : searchableText.startsWith(search)
            ? 1
            : searchableText.includes(search)
              ? 2
              : 3;

      return { option, score, searchableText };
    })
    .filter(
      ({ score, searchableText }) =>
        !search ||
        score < 3 ||
        search
          .split(/\s+/)
          .every((word) => searchableText.includes(word)),
    )
    .sort((a, b) => a.score - b.score)
    .map(({ option }) => option);
  const activeIndex = Math.min(active, Math.max(0, matches.length - 1));

  useEffect(() => {
    if (expanded) list.current?.children[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, expanded, query]);

  const show = () => { setQuery(""); setActive(0); setOpen(true); };
  const select = (option: Option) => {
    onChange(option.value);
    setOpen(false);
    onBlur?.();
  };

  return (
    <div className="relative min-w-0" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) {
        setOpen(false);
        onBlur?.();
      }
    }}>
      <div className="relative">
        <input
          ref={(element) => {
            input.current = element;
            inputRef?.(element);
          }}
          role="combobox"
          aria-label={label}
          aria-expanded={expanded}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-invalid={invalid}
          aria-activedescendant={expanded && matches.length ? `${id}-${activeIndex}` : undefined}
          autoComplete="off"
          disabled={disabled}
          value={expanded ? query : selectedOption?.label ?? value}
          placeholder={placeholder}
          className={`w-full rounded-md border border-neutral-300 bg-white py-2 pl-4 ${!expanded && selectedOption?.isVerified ? "pr-16" : "pr-10"} text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-zinc-400`}
          onFocus={show}
          onClick={() => { if (!expanded) show(); }}
          onChange={(event) => {
            setQuery(event.target.value); setActive(0); setOpen(true);
            if (value) onChange("");
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              if (!expanded) show();
              else setActive(Math.max(0, Math.min(matches.length - 1, activeIndex + (event.key === "ArrowDown" ? 1 : -1))));
            } else if (event.key === "Enter" && expanded) {
              event.preventDefault();
              if (matches[activeIndex]) select(matches[activeIndex]);
            } else if (event.key === "Escape" && expanded) {
              event.preventDefault(); event.stopPropagation(); setOpen(false);
            }
          }}
        />
        {!expanded && selectedOption?.isVerified && (
          <span role="img" aria-label="Verified" title="Verified" className="pointer-events-none absolute inset-y-0 right-10 flex items-center text-accent">
            <IconRosetteDiscountCheckFilled size={16} aria-hidden="true" />
          </span>
        )}
        <button type="button" disabled={disabled} tabIndex={-1}
          aria-label={`Toggle ${label.toLowerCase()} options`}
          className="absolute inset-y-0 right-0 px-3 text-zinc-500 disabled:opacity-50"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            if (expanded) setOpen(false);
            else { input.current?.focus(); show(); }
          }}>
          <IconChevronDown size={16} className={expanded ? "rotate-180" : ""} />
        </button>
      </div>
      {expanded && (
        <ul ref={list} id={`${id}-list`} role="listbox" aria-label={label}
          className="absolute z-30 mt-2 max-h-50 w-full overflow-y-auto overscroll-contain rounded-md border border-neutral-300 bg-white shadow-lg">
          {matches.map((option, index) => (
            <li key={option.value} id={`${id}-${index}`} role="option" aria-selected={option.value === value}
              title={option.label}
              className={`flex h-10 cursor-pointer items-center gap-2 px-4 text-sm ${index === activeIndex ? "bg-zinc-100 text-accent" : "text-zinc-700 hover:bg-zinc-100"}`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => select(option)}>
              <span className="truncate">{option.label}</span>
              {option.isVerified && (
                <span role="img" aria-label="Verified" title="Verified" className="shrink-0 text-accent">
                  <IconRosetteDiscountCheckFilled size={16} aria-hidden="true" />
                </span>
              )}
              {option.value === value && <IconCheck size={16} className="ml-auto shrink-0 text-accent" />}
            </li>
          ))}
          {!matches.length && <li role="presentation" className="px-4 py-3 text-sm text-zinc-500">No matching options found.</li>}
        </ul>
      )}
    </div>
  );
}
