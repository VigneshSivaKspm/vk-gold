import type { Locale } from "@/types";
import type { SiteDictionary } from "./types";

export type { SiteDictionary } from "./types";

const dictionaries: Partial<Record<Locale, SiteDictionary>> = {};

export function registerDictionary(locale: Locale, dictionary: SiteDictionary): void {
  dictionaries[locale] = dictionary;
}

export function hasDictionary(locale: Locale): boolean {
  return Boolean(dictionaries[locale]);
}

/** Each language is a separate chunk, so visitors only download the one they read. */
export async function loadDictionary(locale: Locale): Promise<void> {
  if (dictionaries[locale]) return;
  registerDictionary(
    locale,
    locale === "ta" ? (await import("./ta")).taDictionary : (await import("./en")).enDictionary,
  );
}

export function getDictionary(locale: Locale): SiteDictionary {
  const dictionary = dictionaries[locale];
  if (!dictionary) {
    throw new Error(`Dictionary "${locale}" has not been loaded`);
  }
  return dictionary;
}
