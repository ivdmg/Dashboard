import { useState, useEffect } from "react";

export const useDebounce = <Value>(
  nextValue: Value,
  delayMilliseconds = 300,
): Value => {
  const [debouncedValue, setDebouncedValue] = useState(nextValue);

  useEffect(() => {
    const debounceTimerId = setTimeout(
      () => setDebouncedValue(nextValue),
      delayMilliseconds,
    );
    return () => clearTimeout(debounceTimerId);
  }, [nextValue, delayMilliseconds]);

  return debouncedValue;
};
