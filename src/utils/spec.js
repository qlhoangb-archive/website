import { useMemo } from 'react';
import uiSpec from '../ui-spec';

export const palette = uiSpec.palette;

// Recursively resolves string tokens (e.g. 'titleColor') to palette values.
function applyTokens(value) {
  if (Array.isArray(value)) return value.map(applyTokens);

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, applyTokens(v)])
    );
  }

  if (typeof value === 'string') {
    // Exact key match first (e.g. value === 'windowBg')
    if (palette[value] !== undefined) return palette[value];
    // Inline token within a string (e.g. '2px solid titleColor')
    return value.replace(/\b([a-zA-Z]\w*)\b/g, (m) =>
      palette[m] !== undefined ? palette[m] : m
    );
  }

  return value;
}

// Drop-in replacement for useThemedSpec(sectionKey).
// With a single static palette the result never changes, but useMemo
// keeps the reference stable so component renders stay cheap.
export function useSpec(sectionKey) {
  return useMemo(() => {
    const section = sectionKey ? uiSpec[sectionKey] : uiSpec;
    return applyTokens(section);
  }, [sectionKey]);
}
