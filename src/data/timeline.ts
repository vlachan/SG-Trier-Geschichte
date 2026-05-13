/** Hauptlinie der Vereinsgeschichte — jeder Punkt verlinkt direkt einen MDX-Artikel. */
export type TimelineEvent = {
  year: string;
  title: string;
  /** Pfad zu `/geschichte/…` */
  href: string;
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "vor 1877",
    title: "Szene vor dem Verein",
    href: "/geschichte/vorgeschichte",
  },
  {
    year: "1877",
    title: "Gründung SK · Hunger",
    href: "/geschichte/gruendung-1877",
  },
  {
    year: "1879",
    title: "Erste DSB-Mitglieder",
    href: "/geschichte/gruendung-1877#erste-dsb-mitglieder",
  },
  {
    year: "1905–15",
    title: "Mosella · Triersche SG",
    href: "/geschichte/mosella",
  },
  {
    year: "1927–32",
    title: "Süd · West · Pallien",
    href: "/geschichte/vereinslandschaft-1920er",
  },
  {
    year: "1972",
    title: "Fusion mit Turm",
    href: "/geschichte/fusionen-heute#fusion-1972",
  },
  {
    year: "2008",
    title: "SG Trier 1877 heute",
    href: "/geschichte/fusionen-heute#sg-trier-2008",
  },
];
