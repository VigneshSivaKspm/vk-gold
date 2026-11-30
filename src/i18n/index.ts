import type { Locale } from "@/types";
import { enDictionary } from "./en";
import type { SiteDictionary } from "./types";

export type { SiteDictionary } from "./types";

export function getDictionary(_locale: Locale = "en"): SiteDictionary {
  void _locale;
  return enDictionary;
}
