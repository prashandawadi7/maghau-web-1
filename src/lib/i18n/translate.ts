import type { TranslationDictionary } from "./config";

/**
 * Recursively builds a union of dot-separated key paths from a nested
 * object type, e.g. { nav: { home: string } } -> "nav.home". This is
 * what makes t("nav.home") type-check and t("nav.typo") fail to
 * compile, instead of both silently returning undefined at runtime.
 */
type NestedKeyOf<T> = {
  [K in keyof T & string]: T[K] extends string
    ? K
    : T[K] extends Record<string, unknown>
      ? `${K}.${NestedKeyOf<T[K]>}`
      : never;
}[keyof T & string];

export type TranslationKey = NestedKeyOf<TranslationDictionary>;

/** Resolves a dot-path key against a dictionary at runtime. Falls back to the key itself (visibly broken, not silently blank) if a path is missing — e.g. from an incomplete non-English translation file. */
export function resolveTranslation(dict: TranslationDictionary, key: TranslationKey): string {
  const parts = key.split(".");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- traversing a dynamically-nested object by dot-path
  let value: any = dict;
  for (const part of parts) {
    value = value?.[part];
    if (value === undefined) return key;
  }
  return typeof value === "string" ? value : key;
}
