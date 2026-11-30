import { describe, expect, it } from "vitest";
import {
  calculateGoldLoanBenefits,
  DEFAULT_CALCULATOR_INPUT,
  formatINR,
} from "@/lib/calculator";

describe("Gold Loan Benefit Calculator Logic", () => {
  it("computes illustrative net additional cash accurately", () => {
    const result = calculateGoldLoanBenefits(DEFAULT_CALCULATOR_INPUT);

    expect(result.existingSettlementAmount).toBe(80000);
    expect(result.newEstimatedLoanAmount).toBe(120000);
    expect(result.applicableCharges).toBe(2000);
    expect(result.grossLoanDifference).toBe(40000);
    expect(result.netAdditionalCash).toBe(38000);
    expect(result.isShortfall).toBe(false);
    expect(result.positiveNetCash).toBe(38000);
    expect(result.shortfallAmount).toBe(0);
  });

  it("identifies settlement shortfall cleanly when new loan is below settlement plus charges", () => {
    const result = calculateGoldLoanBenefits({
      existingSettlementAmount: 100000,
      newEstimatedLoanAmount: 90000,
      applicableCharges: 5000,
      currentAnnualInterestRate: 14,
      proposedAnnualInterestRate: 11,
    });

    expect(result.netAdditionalCash).toBe(-15000);
    expect(result.isShortfall).toBe(true);
    expect(result.shortfallAmount).toBe(15000);
    expect(result.positiveNetCash).toBe(0);
  });

  it("compares simple interest on the same comparable principal and warns when larger loan raises total interest", () => {
    const result = calculateGoldLoanBenefits({
      existingSettlementAmount: 80000,
      newEstimatedLoanAmount: 160000,
      currentAnnualInterestRate: 15,
      proposedAnnualInterestRate: 12,
      applicableCharges: 2000,
    });

    // Comparable principal (80,000): 15% = 12,000 vs 12% = 9,600 => 2,400 difference
    expect(result.currentAnnualInterestOnExisting).toBe(12000);
    expect(result.proposedAnnualInterestOnComparable).toBe(9600);
    expect(result.annualInterestDifferenceOnComparable).toBe(2400);

    // Full new loan (1,60,000 @ 12%) = 19,200 > 12,000 => warning must trigger
    expect(result.proposedAnnualInterestOnNewLoan).toBe(19200);
    expect(result.higherTotalInterestDespiteLowerRate).toBe(true);
  });

  it("handles NaN or negative inputs defensively", () => {
    const result = calculateGoldLoanBenefits({
      existingSettlementAmount: Number.NaN,
      newEstimatedLoanAmount: -5000,
      applicableCharges: -100,
    });

    expect(result.existingSettlementAmount).toBe(
      DEFAULT_CALCULATOR_INPUT.existingSettlementAmount,
    );
    expect(result.newEstimatedLoanAmount).toBe(0);
    expect(result.applicableCharges).toBe(0);
    expect(result.isShortfall).toBe(true);
  });

  it("formats Indian Rupees using the Indian numbering system", () => {
    expect(formatINR(120000)).toContain("1,20,000");
    expect(formatINR(40000)).toContain("40,000");
  });
});
