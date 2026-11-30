import type { CalculatorInput, CalculatorOutput } from "@/types";

export const DEFAULT_CALCULATOR_INPUT: CalculatorInput = {
  existingSettlementAmount: 80000,
  newEstimatedLoanAmount: 120000,
  currentAnnualInterestRate: 15,
  proposedAnnualInterestRate: 10.5,
  applicableCharges: 2000,
};

export const CALCULATOR_BOUNDS = {
  existingSettlementAmount: { min: 5000, max: 5000000, step: 1000 },
  newEstimatedLoanAmount: { min: 5000, max: 6000000, step: 1000 },
  currentAnnualInterestRate: { min: 1, max: 36, step: 0.25 },
  proposedAnnualInterestRate: { min: 1, max: 36, step: 0.25 },
  applicableCharges: { min: 0, max: 100000, step: 250 },
} as const;

function sanitizeFiniteNumber(value: number, fallback: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function roundToTwoDecimals(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function sanitizeCalculatorInput(raw: Partial<CalculatorInput>): CalculatorInput {
  return {
    existingSettlementAmount: Math.round(
      sanitizeFiniteNumber(
        raw.existingSettlementAmount ?? DEFAULT_CALCULATOR_INPUT.existingSettlementAmount,
        DEFAULT_CALCULATOR_INPUT.existingSettlementAmount,
        0,
        CALCULATOR_BOUNDS.existingSettlementAmount.max,
      ),
    ),
    newEstimatedLoanAmount: Math.round(
      sanitizeFiniteNumber(
        raw.newEstimatedLoanAmount ?? DEFAULT_CALCULATOR_INPUT.newEstimatedLoanAmount,
        DEFAULT_CALCULATOR_INPUT.newEstimatedLoanAmount,
        0,
        CALCULATOR_BOUNDS.newEstimatedLoanAmount.max,
      ),
    ),
    currentAnnualInterestRate: roundToTwoDecimals(
      sanitizeFiniteNumber(
        raw.currentAnnualInterestRate ?? DEFAULT_CALCULATOR_INPUT.currentAnnualInterestRate,
        DEFAULT_CALCULATOR_INPUT.currentAnnualInterestRate,
        0,
        CALCULATOR_BOUNDS.currentAnnualInterestRate.max,
      ),
    ),
    proposedAnnualInterestRate: roundToTwoDecimals(
      sanitizeFiniteNumber(
        raw.proposedAnnualInterestRate ?? DEFAULT_CALCULATOR_INPUT.proposedAnnualInterestRate,
        DEFAULT_CALCULATOR_INPUT.proposedAnnualInterestRate,
        0,
        CALCULATOR_BOUNDS.proposedAnnualInterestRate.max,
      ),
    ),
    applicableCharges: Math.round(
      sanitizeFiniteNumber(
        raw.applicableCharges ?? DEFAULT_CALCULATOR_INPUT.applicableCharges,
        DEFAULT_CALCULATOR_INPUT.applicableCharges,
        0,
        CALCULATOR_BOUNDS.applicableCharges.max,
      ),
    ),
  };
}

/**
 * Computes illustrative gold loan redemption and re-pledging benefit figures.
 *
 * Formulas:
 * - Net Additional Cash = New Estimated Eligible Loan - Existing Settlement - Applicable Charges
 *   (Negative values represent a settlement shortfall rather than positive cash.)
 * - Annual simple interest comparison is calculated on the SAME comparable principal
 *   (existingSettlementAmount) so rate differences are isolated accurately.
 * - Full new principal annual simple interest is also computed to prevent misleading users
 *   when the borrowed principal increases.
 */
export function calculateGoldLoanBenefits(rawInput: Partial<CalculatorInput>): CalculatorOutput {
  const input = sanitizeCalculatorInput(rawInput);

  const grossLoanDifference = input.newEstimatedLoanAmount - input.existingSettlementAmount;
  const netAdditionalCash =
    input.newEstimatedLoanAmount - input.existingSettlementAmount - input.applicableCharges;
  const isShortfall = netAdditionalCash < 0;
  const shortfallAmount = isShortfall ? Math.abs(netAdditionalCash) : 0;
  const positiveNetCash = isShortfall ? 0 : netAdditionalCash;

  const currentAnnualInterestOnExisting = Math.round(
    (input.existingSettlementAmount * input.currentAnnualInterestRate) / 100,
  );
  const proposedAnnualInterestOnComparable = Math.round(
    (input.existingSettlementAmount * input.proposedAnnualInterestRate) / 100,
  );
  const annualInterestDifferenceOnComparable =
    currentAnnualInterestOnExisting - proposedAnnualInterestOnComparable;

  const proposedAnnualInterestOnNewLoan = Math.round(
    (input.newEstimatedLoanAmount * input.proposedAnnualInterestRate) / 100,
  );
  const totalAnnualInterestDeltaOnFullNewLoan =
    currentAnnualInterestOnExisting - proposedAnnualInterestOnNewLoan;

  const principalIncreased = input.newEstimatedLoanAmount > input.existingSettlementAmount;
  const higherTotalInterestDespiteLowerRate =
    principalIncreased &&
    input.proposedAnnualInterestRate < input.currentAnnualInterestRate &&
    proposedAnnualInterestOnNewLoan > currentAnnualInterestOnExisting;

  return {
    ...input,
    grossLoanDifference,
    netAdditionalCash,
    isShortfall,
    shortfallAmount,
    positiveNetCash,
    currentAnnualInterestOnExisting,
    proposedAnnualInterestOnComparable,
    annualInterestDifferenceOnComparable,
    proposedAnnualInterestOnNewLoan,
    totalAnnualInterestDeltaOnFullNewLoan,
    principalIncreased,
    higherTotalInterestDespiteLowerRate,
  };
}

export function formatINR(amount: number, options?: { maximumFractionDigits?: number }): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: options?.maximumFractionDigits ?? 0,
  }).format(safeAmount);
}

export function formatINRNumber(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(safeAmount);
}
