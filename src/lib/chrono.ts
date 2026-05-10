/**
 * Feste Lesereihenfolge durch die Geschichte (Erzählstrang).
 * Jeder Artikel hat genau eine Position; fehlende IDs fallen zurück auf Epochen-Nachbarn.
 */
export const CHRONO_READ_ORDER = [
  "vorgeschichte",
  "gruendung-1877",
  "mosella",
  "personen-portraits",
  "varain",
  "marx-exkurs",
  "blesius-garten",
  "vereinslandschaft-1920er",
  "fusionen-heute",
  "nachkrieg-1945",
  "stammbaum-rlp",
  "forschung",
  "anhang-coblenzer-zeitung",
] as const;
