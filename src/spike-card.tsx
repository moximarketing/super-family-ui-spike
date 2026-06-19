/**
 * SpikeCard — throwaway proof component. Server component (no hooks), shipped as SOURCE TSX
 * for the consumer to transpile (transpilePackages).
 *
 * Tests three things at once, all from a component living in node_modules:
 *  1. bg-brand-purple / text-brand-red / border-brand-red — PER-SITE color utilities. These
 *     only generate if the site's Tailwind scans this package file (@source). The token VALUES
 *     come from the SITE's color @theme (token split: colors stay per-site).
 *  2. rounded-[var(--spike-radius)] — an arbitrary class referencing a token DEFINED ONLY in
 *     the package's theme.css. Renders rounded only if (a) @source generated the class AND
 *     (b) the package theme.css was imported so the var resolves (shared layout token).
 *  3. plain utilities (p-8, text-2xl, font-bold) — basic generation from a node_modules file.
 */
export function SpikeCard() {
  return (
    <div
      data-spike="card"
      className="bg-brand-purple text-brand-red border-4 border-brand-red rounded-[var(--spike-radius)] p-8 m-8 text-2xl font-bold"
    >
      SpikeCard: purple bg + red text/border (site color tokens) · corner radius from the
      package&apos;s --spike-radius token.
    </div>
  );
}
