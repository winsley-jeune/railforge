import { railingConfigSchema,type RailingConfig } from "./config";
import { CABLE_RATE_USD_PER_FT,POST_RATE_USD,FITTING_RATE_USD,FASCIA_BRACKET_USD,CABLE_LINES_PER_RUN,TAX_RATE } from "./rates";

export interface BomLine{
    label: string;
    qty:number;
    unitPriceUsd: number;
    lineTotalUsd: number;
}


export interface Bom {
    lines:readonly BomLine[];
    subTotalUsd: number;
    taxUsd: number;
    totalUsd: number;
}

//Round 2 decimal places (cents)
function round2(n:number): number{
    return Math.round(n*100)/100
}

function line(label: string, qty:number,unitPriceUsd:number):BomLine{
    return {
        label,qty,unitPriceUsd,lineTotalUsd:round2(qty*unitPriceUsd)
    }
}

export function computeBom(input: RailingConfig): Bom {
  // Boundary guard: parse once. After this line the data is valid + fully typed,
  // so the rest of the function does pure math with zero defensive checks.
  const config = railingConfigSchema.parse(input);
  const { lengthFt, posts, cableDiameter, mount, fittingKind } = config;

  // Start empty, then push one line per category. Nothing is in the BOM
  // until it's pushed here.
  const lines: BomLine[] = [];

  // Cable — qty is footage (run length × horizontal lines), unit is the
  // per-foot rate LOOKED UP from the Record by this run's diameter.
  const cableFt = lengthFt * CABLE_LINES_PER_RUN;
  lines.push(line(`Cable (${cableDiameter}")`, cableFt, CABLE_RATE_USD_PER_FT[cableDiameter]));

  // Posts — qty is how many, unit is the per-post rate for this mount.
  lines.push(line(`Posts (${mount} mount)`, posts, POST_RATE_USD[mount]));

  // End fittings — two per cable line (both ends), priced by fitting style.
  lines.push(line(`End fittings (${fittingKind})`, CABLE_LINES_PER_RUN * 2, FITTING_RATE_USD[fittingKind]));

  // Fascia brackets — ONLY fascia-mounted runs need them, so this push is guarded.
  if (mount === "fascia") {
    lines.push(line("Fascia brackets", posts, FASCIA_BRACKET_USD));
  }

  // Totals LAST — only now that every line is in the array. Computing these
  // earlier would sum an empty list and give 0.
  const subTotalUsd = round2(lines.reduce((sum, l) => sum + l.lineTotalUsd, 0));
  const taxUsd = round2(subTotalUsd * TAX_RATE);
  const totalUsd = round2(subTotalUsd + taxUsd);

  return { lines, subTotalUsd, taxUsd, totalUsd };
}