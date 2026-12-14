"use client";

import { useOptions } from "../model/useOptions.js";
import type { AsyncSelectProps } from "./types.js";

/**
 * Searches while the selection is empty and enabled.
 * Selecting a result replaces the search input with a button that clears it.
 *
 * @example
 * <AsyncSelect id="city" name="cityId" value={city} onChange={setCity} load={loadCities} />
 */
export function AsyncSelect({
  load,
  delay = 250,
  value,
  onChange,
  disabled,
  required,
  id,
  name,
  ...aria
}: AsyncSelectProps) {
  const { query, setQuery, items, status, loadMore, retry } = useOptions(
    load,
    delay,
    !disabled && !value,
  );

  function clearSelection() {
    setQuery("");
    onChange(null);
  }

  function getStatusMessage() {
    if (disabled) return "";
    if (status === "busy") return "Загрузка…";
    if (status === "failed") return "Ошибка загрузки";

    return items.length === 0 ? "Ничего не найдено" : "";
  }

  if (value) {
    return (
      <div>
        <input type="hidden" name={name} value={value.value} />
        <button
          {...aria}
          id={id}
          type="button"
          disabled={disabled}
          onClick={clearSelection}
        >
          {value.label} · Очистить
        </button>
      </div>
    );
  }

  return (
    <div>
      <input
        {...aria}
        id={id}
        type="search"
        autoComplete="off"
        disabled={disabled}
        required={required}
        value={query}
        placeholder="Поиск"
        onChange={(e) => setQuery(e.target.value)}
      />

      <div role="status">{getStatusMessage()}</div>

      {items.map((item) => (
        <button
          type="button"
          key={item.value}
          disabled={disabled}
          onClick={() => onChange(item)}
        >
          {item.label}
        </button>
      ))}

      {status === "more" && (
        <button type="button" disabled={disabled} onClick={loadMore}>
          Ещё
        </button>
      )}

      {status === "failed" && (
        <button type="button" disabled={disabled} onClick={retry}>
          Повторить
        </button>
      )}
    </div>
  );
}
