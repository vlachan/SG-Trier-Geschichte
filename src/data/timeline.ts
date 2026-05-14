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
    year: "1921",
    title: "Luxemburg · Nonne · Rückkampf Trier",
    href: "/geschichte/vereinslandschaft-1920er#1921-luxemburg-trier",
  },
  {
    year: "1925",
    title: "Arbeiterschach · Volkswacht",
    href: "/geschichte/vereinslandschaft-1920er#1925-arbeitersport",
  },
  {
    year: "1926",
    title: "ASK 1926 · Winterturnier · KJVM",
    href: "/geschichte/vereinslandschaft-1920er#1926-trier-schachklub",
  },
  {
    year: "1928",
    title: "Erste Stadtmeisterschaft",
    href: "/geschichte/vereinslandschaft-1920er#stadtmeisterschaft-1928",
  },
  {
    year: "1927–32",
    title: "Süd · West · Pallien",
    href: "/geschichte/vereinslandschaft-1920er",
  },
  {
    year: "1931",
    title: "UV Mosel · MM · Glasner",
    href: "/geschichte/vereinslandschaft-1920er#uv-mosel-1931",
  },
  {
    year: "1932",
    title: "Werbeturnier · Bogoljubow",
    href: "/geschichte/vereinslandschaft-1920er#mosel-sv-1932",
  },
  {
    year: "1934",
    title: "Treviris · Konz–Esch · Simon",
    href: "/geschichte/vereinslandschaft-1920er#mosel-1934-konz-escher",
  },
  {
    year: "1935",
    title: "StadtM · TNBl. · T-West",
    href: "/geschichte/vereinslandschaft-1920er#trier-1935-schachspalte",
  },
  {
    year: "1936",
    title: "Bezirk-EM · Blitz · Engels",
    href: "/geschichte/vereinslandschaft-1920er#mosel-1936-bezirk-em",
  },
  {
    year: "1937",
    title: "60 Jahre SK 1877 · Städtekampf",
    href: "/geschichte/vereinslandschaft-1920er#trier-1937-bohn-342",
  },
  {
    year: "1938",
    title: "StadtM neu · Rogmann · Mohr",
    href: "/geschichte/vereinslandschaft-1920er#trier-1938-bohn-349",
  },
  {
    year: "1939",
    title: "Trier–Saarbrücken · MM · Mohr",
    href: "/geschichte/vereinslandschaft-1920er#trier-1939-bohn-353",
  },
  {
    year: "1944",
    title: "Sämisch · Denunziation · Trier",
    href: "/geschichte/vereinslandschaft-1920er#trier-1944-saemisch-bohn-357",
  },
  {
    year: "1948",
    title: "Mosel-MM · Lissi · Caissa",
    href: "/geschichte/vereinslandschaft-1920er#trier-1948-bohn-364",
  },
  {
    year: "1950",
    title: "Ehrang · Pallien · T-Nord · Mosel-MM",
    href: "/geschichte/vereinslandschaft-1920er#trier-1950-bohn-373",
  },
  {
    year: "1954",
    title: "Fusion 1877/27 · Pallien OL · Bascharage",
    href: "/geschichte/fusionen-heute#fusion-1954-sv-1877-1927",
  },
  {
    year: "1955/56",
    title: "Oberliga-Krise · Abstieg II. Liga",
    href: "/geschichte/vereinslandschaft-1920er#trier-1955-56-oberliga-krise",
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
