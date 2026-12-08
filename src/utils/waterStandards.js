export const DEFAULT_WATER_STANDARDS = {
  standardName: "IS 10500:2012 / WHO Reference Limits",
  phMin: 6.5,
  phMax: 8.5,
  tdsAcceptable: 500,
  tdsPermissible: 1000,
  turbidityAcceptable: 1.0,
  turbidityPermissible: 5.0,
  hardnessAcceptable: 200,
  hardnessPermissible: 600,
};

export const BACTERIAL_OPTIONS = [
  "Absent (Negative)",
  "Pending / Not Tested",
  "Coliform Detected",
  "E. coli Detected",
];

/**
 * Evaluates a water sample against configurable reference limits.
 * Never certifies water as "Safe" solely from pH, TDS, and turbidity;
 * incorporates Total Hardness and Bacterial Test Result, and uses
 * three explicit inspection statuses:
 * - "Within Selected Limits"
 * - "Requires Further Testing"
 * - "Failed Test"
 */
export function evaluateWaterSample(sample, standards = DEFAULT_WATER_STANDARDS) {
  const ph = Number(sample.ph);
  const tds = Number(sample.tds);
  const turbidity = Number(sample.turbidity);
  const hardness = Number(sample.hardness);
  const bacterial = sample.bacterialResult || "Pending / Not Tested";

  const failures = [];
  const warnings = [];

  if (bacterial === "Coliform Detected" || bacterial === "E. coli Detected") {
    failures.push(`Microbiological hazard: ${bacterial}`);
  } else if (bacterial === "Pending / Not Tested") {
    warnings.push("Bacterial analysis pending — physical/chemical checks alone cannot confirm safety");
  }

  if (!Number.isNaN(ph)) {
    if (ph < standards.phMin || ph > standards.phMax) {
      failures.push(`pH (${ph}) outside ${standards.phMin}–${standards.phMax} range`);
    }
  }

  if (!Number.isNaN(tds)) {
    if (tds > standards.tdsPermissible) {
      failures.push(`TDS (${tds} mg/L) exceeds max permissible ${standards.tdsPermissible} mg/L`);
    } else if (tds > standards.tdsAcceptable) {
      warnings.push(`TDS (${tds} mg/L) above desirable ${standards.tdsAcceptable} mg/L limit`);
    }
  }

  if (!Number.isNaN(turbidity)) {
    if (turbidity > standards.turbidityPermissible) {
      failures.push(`Turbidity (${turbidity} NTU) exceeds max permissible ${standards.turbidityPermissible} NTU`);
    } else if (turbidity > standards.turbidityAcceptable) {
      warnings.push(`Turbidity (${turbidity} NTU) above desirable ${standards.turbidityAcceptable} NTU limit`);
    }
  }

  if (!Number.isNaN(hardness)) {
    if (hardness > standards.hardnessPermissible) {
      failures.push(`Total Hardness (${hardness} mg/L) exceeds max permissible ${standards.hardnessPermissible} mg/L`);
    } else if (hardness > standards.hardnessAcceptable) {
      warnings.push(`Total Hardness (${hardness} mg/L) above desirable ${standards.hardnessAcceptable} mg/L limit`);
    }
  } else {
    warnings.push("Total Hardness not recorded");
  }

  if (failures.length > 0) {
    return {
      status: "Failed Test",
      reasons: [...failures, ...warnings],
    };
  }

  if (warnings.length > 0) {
    return {
      status: "Requires Further Testing",
      reasons: warnings,
    };
  }

  return {
    status: "Within Selected Limits",
    reasons: [
      `All tested parameters (pH, TDS, turbidity, hardness, and bacterial screening) meet ${standards.standardName}.`,
    ],
  };
}
