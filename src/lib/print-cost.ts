/**
 * Print pricing modelled on the Sias3d Print Price Calculator (https://sias3d.in/calculator).
 *
 * The rates are that calculator's starting numbers, which it describes as examples.
 * Replace them with your own printer's figures; every card kit price follows from here.
 */
export const PRINT_RATES = {
  /** Filament price for PLA (INR per kg) */
  filamentPerKg: 1000,
  /** Printer price (INR) and lifespan (hours), giving wear per hour */
  printerPrice: 25000,
  printerLifespanHours: 5000,
  printerWatts: 100,
  /** Electricity (INR per unit, i.e. per kWh) */
  electricityPerUnit: 8,
  /** Extra added to plastic, electricity and wear to cover failed prints */
  failureBuffer: 0.1,
  /** Your time (INR per hour) and finishing per piece (minutes) */
  labourPerHour: 200,
  finishingMinutes: 5,
  /** Packaging per piece (INR) */
  packaging: 20,
  /** Retail price as a multiple of the real cost */
  retailMultiplier: 3,
};

/** Real cost of printing one piece (INR, unrounded). */
export function printCost(grams: number, hours: number): number {
  const r = PRINT_RATES;
  const plastic = (grams / 1000) * r.filamentPerKg;
  const electricity = (r.printerWatts / 1000) * hours * r.electricityPerUnit;
  const wear = (r.printerPrice / r.printerLifespanHours) * hours;
  const finishing = (r.finishingMinutes / 60) * r.labourPerHour;
  return (plastic + electricity + wear) * (1 + r.failureBuffer) + finishing + r.packaging;
}

/** Retail price in INR: real cost × the retail multiplier, to the nearest price ending in 9. */
export function retailPrice(grams: number, hours: number): number {
  const raw = printCost(grams, hours) * PRINT_RATES.retailMultiplier;
  return Math.round((raw + 1) / 10) * 10 - 1;
}
