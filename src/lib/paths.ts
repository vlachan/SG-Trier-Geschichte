/**
 * Wandelt einen pfadbezogenen Link in die volle URL inkl. `base` um
 * (Unterverzeichnis-Deploy, z. B. `/ohrmannneu/geschichte/`).
 *
 * Liegt `base` bereits unter `…/geschichte/` und der Pfad beginnt mit `/geschichte/…`,
 * wird das doppelte `geschichte`-Segment vermieden (FTP-Deploy unter einem Ordner „geschichte“).
 */
export function withBase(path: string): string {
  let base = import.meta.env.BASE_URL;
  if (!base.endsWith("/")) base += "/";
  if (path === "/" || path === "") return base;
  const hashIdx = path.indexOf("#");
  const pathPart = hashIdx === -1 ? path : path.slice(0, hashIdx);
  const hash = hashIdx === -1 ? "" : path.slice(hashIdx);
  let clean = pathPart.startsWith("/") ? pathPart.slice(1) : pathPart;
  const baseRoot = base.replace(/\/+$/, "");
  if (baseRoot.endsWith("/geschichte") && clean.startsWith("geschichte/")) {
    clean = clean.slice("geschichte/".length);
  }
  return base + clean + hash;
}
