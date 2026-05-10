/** Epochen-Reihenfolge für Navigation und „Weiter“. */
export const ERA_ORDER = [
  "vorgeschichte",
  "gruendung-frueh",
  "mosella-triersche-sg",
  "vereinslandschaft-1920-1930",
  "fusionen-heute",
  "personen-tiefen",
  "orte-exkurse",
  "stammbaum-kontext",
  "nachkrieg-1945-1972",
  "exkurs-marx",
  "forschung",
  "anhang",
] as const;

export const ERA_LABELS: Record<string, string> = {
  vorgeschichte: "Vorgeschichte",
  "gruendung-frueh": "Gründung & frühe Jahre",
  "mosella-triersche-sg": "Mosella & Triersche SG",
  "vereinslandschaft-1920-1930": "Vereinslandschaft 1920er–1930er",
  "fusionen-heute": "Fusionen bis heute",
  "personen-tiefen": "Personen",
  "orte-exkurse": "Orte & Exkurse",
  "stammbaum-kontext": "Stammbaum & Kontext RLP",
  "nachkrieg-1945-1972": "Nachkrieg 1945–1972",
  "exkurs-marx": "Exkurs: Marx & Schach",
  forschung: "Forschung",
  anhang: "Anhang",
};

export function eraLabel(id: string): string {
  return ERA_LABELS[id] ?? id;
}
