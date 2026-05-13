/**
 * Kuratierte Querverweise (slug → slug) mit kurzer Begründung.
 * Ergänzt tag-basierte „Verwandte Artikel“ ohne sie zu ersetzen.
 */
export type CrossLinkDef = { slug: string; why: string };

export const CROSS_LINKS: Record<string, CrossLinkDef[]> = {
  "tassilo-von-der-lasa": [
    { slug: "vorgeschichte", why: "Trier vor dem Verein: Szene und Turnierpläne" },
    { slug: "gruendung-1877", why: "Erster nachweisbarer Klub mit Hunger (1877)" },
    { slug: "personen-portraits", why: "Hunger, Varain, Marx im Überblick" },
    { slug: "marx-exkurs", why: "Marx und Schach in Trier" },
  ],
  vorgeschichte: [
    { slug: "tassilo-von-der-lasa", why: "Porträt: Diplomat, Plejaden, Triersche Turnierpläne" },
    { slug: "gruendung-1877", why: "Von der Szene zum ersten Verein" },
    { slug: "personen-portraits", why: "Porträts Hintergrund und Figuren" },
    { slug: "marx-exkurs", why: "Marx’ Jugend in Trier — anderer Faden als der Verein" },
  ],
  "gruendung-1877": [
    { slug: "personen-portraits", why: "Otto Josef Hunger — Kurzporträt, Familie, Amtszeiten" },
    { slug: "tassilo-von-der-lasa", why: "Von der Lasa in Trier vor dem Hunger-Klub" },
    { slug: "mosella", why: "Was später aus Misstrauen gegen die „Hunger-Linie“ folgte" },
    { slug: "vorgeschichte", why: "Schach vor dem Klub" },
    { slug: "offene-forschungsfragen", why: "Offene Punkte zu Gründungsdatum und Biographie Hunger" },
  ],
  mosella: [
    { slug: "varain", why: "Varain im Detail" },
    { slug: "personen-portraits", why: "Otto Josef Hunger, Varain, Marx kompakt" },
    { slug: "blesius-garten", why: "Ausflug der Mosella nach Olewig" },
    { slug: "gruendung-1877", why: "Der ältere SK 1877 parallel" },
  ],
  "personen-portraits": [
    { slug: "tassilo-von-der-lasa", why: "Baron von der Lasa: Diplomat und Schach vor 1877" },
    { slug: "gruendung-1877", why: "Otto Josef Hunger als Gründer — Café Rhenania, Präsidentenämter" },
    { slug: "vereinslandschaft-1920er", why: "Hungers Tod 1927 und der SK 1877 danach" },
    { slug: "stammbaum-rlp", why: "SK 1877 / Hunger in der tabellarischen Traditionslinie" },
    { slug: "offene-forschungsfragen", why: "Biographie Hunger — was noch offen ist (Archive)" },
    { slug: "forschungswege", why: "Konkrete Archive und Recherchepfade" },
    { slug: "varain", why: "Leben und Schrifttum Varains" },
    { slug: "marx-exkurs", why: "Marx, Schach, Legenden" },
  ],
  varain: [
    { slug: "mosella", why: "Mosella und Triersche SG" },
    { slug: "personen-portraits", why: "Kurzporträt neben Otto Josef Hunger und Marx" },
    { slug: "blesius-garten", why: "Varains Chronik vom Ausflug" },
  ],
  "marx-exkurs": [
    { slug: "personen-portraits", why: "Marx neben Otto Josef Hunger und Varain" },
    { slug: "gruendung-1877", why: "Institutionelle Tradition beginnt 1877 mit Hunger" },
    { slug: "vorgeschichte", why: "Schachkultur vor dem Verein" },
    { slug: "tassilo-von-der-lasa", why: "Zeitgenössischer Schachkontext am Mittelrhein" },
  ],
  "blesius-garten": [
    { slug: "mosella", why: "Zeit und Vereinskontext" },
    { slug: "varain", why: "Berichterstattung in der Schachzeitung" },
  ],
  "vereinslandschaft-1920er": [
    { slug: "personen-portraits", why: "Otto Josef Hunger — Gründer und langjähriger Präsident" },
    { slug: "gruendung-1877", why: "Vom Hunger-Klub zur Vereinsführung unter Hunger" },
    { slug: "fusionen-heute", why: "Fusionen bis zur heutigen SG" },
    { slug: "mosella", why: "Vorangegangene Trierer Vereine" },
    { slug: "stammbaum-rlp", why: "Tabellarischer Stammbaum" },
  ],
  "fusionen-heute": [
    { slug: "vereinslandschaft-1920er", why: "Vorläufervereine im Überblick" },
    { slug: "stammbaum-rlp", why: "Fusionen und Kontext Rheinland-Pfalz" },
    { slug: "nachkrieg-1945", why: "Nach dem Krieg bis zu späteren Fusionen" },
  ],
  "nachkrieg-1945": [
    { slug: "fusionen-heute", why: "Spätere Zusammenschlüsse" },
    { slug: "offene-forschungsfragen", why: "Offene Fragen zur Nachkriegszeit" },
  ],
  "stammbaum-rlp": [
    { slug: "gruendung-1877", why: "Gründung SK 1877 durch Otto Josef Hunger (Detail)" },
    { slug: "personen-portraits", why: "Porträt des Gründers" },
    { slug: "fusionen-heute", why: "Jüngste Vereinsform" },
    { slug: "vereinslandschaft-1920er", why: "Viele Vereine vor den Fusionen" },
    { slug: "offene-forschungsfragen", why: "Einzeldatierungen und Recherche" },
  ],
  "offene-forschungsfragen": [
    { slug: "forschungswege", why: "Konkrete Archive und Recherchewege (XV)" },
    { slug: "personen-portraits", why: "Gesicherter Stand zu Otto Josef Hunger vor Archivtiefen" },
    { slug: "gruendung-1877", why: "Offene Punkte um 1877 und Hunger" },
    { slug: "nachkrieg-1945", why: "Lücken 1945–1972" },
    { slug: "anhang-coblenzer-zeitung", why: "Beispiel Primärquelle Presse" },
  ],
  forschungswege: [
    { slug: "offene-forschungsfragen", why: "Liste der offenen Forschungsfragen (XIV)" },
    { slug: "personen-portraits", why: "Biographische Ausgangspunkte" },
    { slug: "gruendung-1877", why: "Gründungskontext und Quellen" },
    { slug: "anhang-coblenzer-zeitung", why: "Beispiel Primärquelle Presse" },
  ],
  "anhang-coblenzer-zeitung": [
    { slug: "nachkrieg-1945", why: "Schachleben am Mittelrhein (Kontext 1921)" },
    { slug: "forschungswege", why: "Archivpfade und nächste Schritte" },
  ],
};
