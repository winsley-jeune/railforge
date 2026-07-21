import type {CableDiameter,FittingKind, Mount} from "./config"

export const CABLE_RATE_USD_PER_FT: Record<CableDiameter, number> = {
  "1/8": 0.85,
  "3/16": 1.25,
  "1/4": 1.95,
};

export const POST_RATE_USD: Record<Mount, number>={
surface:42,
fascia: 58
}

export const FITTING_RATE_USD :Record<FittingKind, number>={
    swage:9.5,
    swageless:14.75,
    turnbuckle:22
}

//Extra bracket pero post when Facia is munted

export const FASCIA_BRACKET_USD= 7.25


// Horizontal cable lines in standard 36" residenctial at 3 spacing
//cableLines ≈ floor(railHeightInches / cableSpacingInches) - 1
export const CABLE_LINES_PER_RUN =11

//Flat tax applied to the subtotal

export const TAX_RATE= 0.07