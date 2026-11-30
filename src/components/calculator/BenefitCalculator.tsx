import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  RotateCcw,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { getDictionary } from "@/i18n";
import {
  CALCULATOR_BOUNDS,
  calculateGoldLoanBenefits,
  DEFAULT_CALCULATOR_INPUT,
  formatINR,
} from "@/lib/calculator";
import { useConsultationModal } from "@/components/providers/AppProviders";
import { AnimatedNumber } from "@/components/motion/ScrollAndNumber";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { CalculatorInput, Locale } from "@/types";

interface SliderControlProps {
  id: string;
  label: string;
  helper: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: "currency" | "percent";
  onChange: (next: number) => void;
}

function SliderNumericControl({
  id,
  label,
  helper,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: SliderControlProps) {
  const formattedBadge =
    unit === "currency" ? formatINR(value) : `${value.toFixed(2).replace(/\.00$/, "")}%`;

  const progressPct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  return (
    <div className="rounded-2xl border border-[#C49A45]/30 bg-[#FFFCF5] p-4 transition-colors hover:border-[#C49A45]/60">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-[#420F1D]">
          {label}
        </label>
        <span className="rounded-full border border-[#C49A45]/40 bg-[#F8F2E7] px-3 py-0.5 text-xs font-bold tabular-nums text-[#420F1D]">
          {formattedBadge}
        </span>
      </div>

      <p className="mt-1 text-xs leading-relaxed text-[#5E5751]">{helper}</p>

      <div className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <input
            type="range"
            aria-label={`${label} slider`}
            min={min}
            max={max}
            step={step}
            value={Math.min(max, Math.max(min, value))}
            onChange={(e) => onChange(Number(e.target.value))}
            className="vk-slider"
            style={{
              background: `linear-gradient(90deg, #420F1D 0%, #C49A45 ${progressPct}%, #E7D1A2 ${progressPct}%)`,
            }}
          />
          <div className="mt-1 flex justify-between text-[11px] tabular-nums text-[#716A64]">
            <span>{unit === "currency" ? formatINR(min) : `${min}%`}</span>
            <span>{unit === "currency" ? formatINR(max) : `${max}%`}</span>
          </div>
        </div>

        <div className="w-full sm:w-36">
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 text-xs font-semibold text-[#855E13]"
            >
              {unit === "currency" ? "₹" : "%"}
            </span>
            <input
              id={id}
              type="number"
              min={0}
              max={max}
              step={step}
              value={Number.isFinite(value) ? value : 0}
              onChange={(e) => {
                const raw = e.target.value;
                onChange(raw === "" ? 0 : Number(raw));
              }}
              className="w-full rounded-xl border border-[#C49A45]/45 bg-[#F8F2E7]/65 py-2 pl-7 pr-3 text-right text-sm font-semibold tabular-nums text-[#201C1A] focus:border-[#420F1D] focus:bg-[#FFFCF5] focus:outline-none focus:ring-2 focus:ring-[#C49A45]/30"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function BenefitCalculator({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.calculator;
  const { openModal } = useConsultationModal();

  const [inputs, setInputs] = useState<CalculatorInput>(DEFAULT_CALCULATOR_INPUT);

  const output = useMemo(() => calculateGoldLoanBenefits(inputs), [inputs]);

  const updateField = (key: keyof CalculatorInput, nextVal: number) => {
    setInputs((prev) => ({
      ...prev,
      [key]: Number.isFinite(nextVal) ? Math.max(0, nextVal) : 0,
    }));
  };

  const resetInputs = () => {
    setInputs(DEFAULT_CALCULATOR_INPUT);
  };

  // Visual chart proportions based on larger total baseline
  const chartBase = Math.max(
    output.newEstimatedLoanAmount,
    output.existingSettlementAmount + output.applicableCharges,
    1,
  );
  const settlementPct = Math.round((output.existingSettlementAmount / chartBase) * 1000) / 10;
  const chargesPct = Math.round((output.applicableCharges / chartBase) * 1000) / 10;
  const netCashPct = output.isShortfall
    ? 0
    : Math.max(0, Math.round((output.positiveNetCash / chartBase) * 1000) / 10);
  const shortfallPct = output.isShortfall
    ? Math.max(0, Math.round((output.shortfallAmount / chartBase) * 1000) / 10)
    : 0;

  const comparableSaved = output.annualInterestDifferenceOnComparable >= 0;

  const handleConsultWithEstimate = () => {
    const summaryText =
      locale === "ta"
        ? `கணக்கீட்டாளர் மதிப்பீடு: பழைய தீர்வு ${formatINR(output.existingSettlementAmount)}, மதிப்பிடப்பட்ட புதிய கடன் ${formatINR(output.newEstimatedLoanAmount)}, கட்டணங்கள் ${formatINR(output.applicableCharges)}.`
        : `Estimator context: Existing settlement ${formatINR(output.existingSettlementAmount)}, estimated new loan ${formatINR(output.newEstimatedLoanAmount)}, charges ${formatINR(output.applicableCharges)}.`;

    openModal({
      preselectedService: "re_pledging",
      prefilledNotes: summaryText,
    });
  };

  return (
    <div className="rounded-3xl border border-[#C49A45]/40 bg-gradient-to-br from-[#FFFCF5] via-[#FFFDF8] to-[#F8F2E7] p-5 shadow-[0_24px_60px_-24px_rgba(66,15,29,0.16)] sm:p-8 lg:p-10">
      {/* Top Illustrative Warning Banner */}
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#C49A45]/40 bg-[#F8F2E7] p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#855E13]" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-[#420F1D]">
              {t.illustrativeNoticeTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#5E5751]">
              {t.illustrativeNoticeBody}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={resetInputs}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border border-[#C49A45]/50 bg-[#FFFCF5] px-3.5 py-2 text-xs font-semibold text-[#420F1D] transition-colors hover:bg-[#E7D1A2]/35 sm:self-center"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.actions.reset}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Input Controls Column */}
        <div className="space-y-4 lg:col-span-6">
          <SliderNumericControl
            id="calc-existing-settlement"
            label={t.inputs.existingSettlement.label}
            helper={t.inputs.existingSettlement.helper}
            value={inputs.existingSettlementAmount}
            min={CALCULATOR_BOUNDS.existingSettlementAmount.min}
            max={CALCULATOR_BOUNDS.existingSettlementAmount.max}
            step={CALCULATOR_BOUNDS.existingSettlementAmount.step}
            unit="currency"
            onChange={(val) => updateField("existingSettlementAmount", val)}
          />

          <SliderNumericControl
            id="calc-new-loan"
            label={t.inputs.newEstimatedLoan.label}
            helper={t.inputs.newEstimatedLoan.helper}
            value={inputs.newEstimatedLoanAmount}
            min={CALCULATOR_BOUNDS.newEstimatedLoanAmount.min}
            max={CALCULATOR_BOUNDS.newEstimatedLoanAmount.max}
            step={CALCULATOR_BOUNDS.newEstimatedLoanAmount.step}
            unit="currency"
            onChange={(val) => updateField("newEstimatedLoanAmount", val)}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SliderNumericControl
              id="calc-current-rate"
              label={t.inputs.currentInterestRate.label}
              helper={t.inputs.currentInterestRate.helper}
              value={inputs.currentAnnualInterestRate}
              min={CALCULATOR_BOUNDS.currentAnnualInterestRate.min}
              max={CALCULATOR_BOUNDS.currentAnnualInterestRate.max}
              step={CALCULATOR_BOUNDS.currentAnnualInterestRate.step}
              unit="percent"
              onChange={(val) => updateField("currentAnnualInterestRate", val)}
            />

            <SliderNumericControl
              id="calc-proposed-rate"
              label={t.inputs.proposedInterestRate.label}
              helper={t.inputs.proposedInterestRate.helper}
              value={inputs.proposedAnnualInterestRate}
              min={CALCULATOR_BOUNDS.proposedAnnualInterestRate.min}
              max={CALCULATOR_BOUNDS.proposedAnnualInterestRate.max}
              step={CALCULATOR_BOUNDS.proposedAnnualInterestRate.step}
              unit="percent"
              onChange={(val) => updateField("proposedAnnualInterestRate", val)}
            />
          </div>

          <SliderNumericControl
            id="calc-charges"
            label={t.inputs.applicableCharges.label}
            helper={t.inputs.applicableCharges.helper}
            value={inputs.applicableCharges}
            min={CALCULATOR_BOUNDS.applicableCharges.min}
            max={CALCULATOR_BOUNDS.applicableCharges.max}
            step={CALCULATOR_BOUNDS.applicableCharges.step}
            unit="currency"
            onChange={(val) => updateField("applicableCharges", val)}
          />
        </div>

        {/* Outputs & Visualization Column */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-6">
          {/* Primary Cash vs Shortfall Result Card */}
          <div
            className={`rounded-2xl border p-6 shadow-sm ${
              output.isShortfall
                ? "border-[#9A3412]/35 bg-[#FFF8F4]"
                : "border-[#126E47]/30 bg-[#F4FBF7]"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                    output.isShortfall
                      ? "bg-[#9A3412]/12 text-[#9A3412]"
                      : "bg-[#126E47]/12 text-[#126E47]"
                  }`}
                >
                  {output.isShortfall ? (
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {output.isShortfall
                      ? t.outputs.shortfallLabel
                      : t.outputs.netCashLabel}
                  </span>
                </div>

                <div
                  data-testid="calc-primary-result"
                  className={`mt-3 font-serif text-3xl font-bold tabular-nums sm:text-4xl ${
                    output.isShortfall ? "text-[#9A3412]" : "text-[#126E47]"
                  }`}
                >
                  <AnimatedNumber
                    value={output.isShortfall ? output.shortfallAmount : output.positiveNetCash}
                    formatter={(val) => formatINR(val)}
                  />
                </div>
              </div>
            </div>

            {output.isShortfall && (
              <p className="mt-2.5 text-xs leading-relaxed text-[#9A3412]">
                {t.outputs.shortfallNote}
              </p>
            )}

            {/* Key Summary Row */}
            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-black/10 pt-4 text-xs">
              <div>
                <div className="text-[#5E5751]">{t.outputs.existingSettlementLabel}</div>
                <div className="mt-1 font-bold tabular-nums text-[#201C1A]">
                  {formatINR(output.existingSettlementAmount)}
                </div>
              </div>
              <div>
                <div className="text-[#5E5751]">{t.outputs.newLoanLabel}</div>
                <div className="mt-1 font-bold tabular-nums text-[#420F1D]">
                  {formatINR(output.newEstimatedLoanAmount)}
                </div>
              </div>
              <div>
                <div className="text-[#5E5751]">{t.outputs.chartChargesBar}</div>
                <div className="mt-1 font-bold tabular-nums text-[#201C1A]">
                  {formatINR(output.applicableCharges)}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Stacked Allocation Bar */}
          <div className="rounded-2xl border border-[#C49A45]/30 bg-[#FFFCF5] p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#420F1D]">
              {t.outputs.chartTitle}
            </div>

            <div className="mt-3 flex h-5 w-full overflow-hidden rounded-full bg-[#F8F2E7] p-0.5 ring-1 ring-[#C49A45]/30">
              <div
                style={{ width: `${Math.min(100, settlementPct)}%` }}
                className="h-full rounded-l-full bg-[#420F1D] transition-[width] duration-200"
                title={t.outputs.chartSettlementBar}
              />
              {chargesPct > 0 && (
                <div
                  style={{ width: `${Math.min(100 - settlementPct, chargesPct)}%` }}
                  className="h-full bg-[#C49A45] transition-[width] duration-200"
                  title={t.outputs.chartChargesBar}
                />
              )}
              {!output.isShortfall && netCashPct > 0 && (
                <div
                  style={{ width: `${netCashPct}%` }}
                  className="h-full rounded-r-full bg-[#126E47] transition-[width] duration-200"
                  title={t.outputs.chartNetCashBar}
                />
              )}
              {output.isShortfall && shortfallPct > 0 && (
                <div
                  style={{ width: `${Math.min(100, shortfallPct)}%` }}
                  className="h-full rounded-r-full bg-[#9A3412] transition-[width] duration-200"
                  title={t.outputs.chartShortfallBar}
                />
              )}
            </div>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#5E5751]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#420F1D]" />
                {t.outputs.chartSettlementBar} ({formatINR(output.existingSettlementAmount)})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C49A45]" />
                {t.outputs.chartChargesBar} ({formatINR(output.applicableCharges)})
              </span>
              {output.isShortfall ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#9A3412]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#9A3412]" />
                  {t.outputs.chartShortfallBar} ({formatINR(output.shortfallAmount)})
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#126E47]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#126E47]" />
                  {t.outputs.chartNetCashBar} ({formatINR(output.positiveNetCash)})
                </span>
              )}
            </div>
          </div>

          {/* Comparable Annual Simple Interest Comparison */}
          <div className="rounded-2xl border border-[#C49A45]/30 bg-[#FFFCF5] p-5">
            <h4 className="text-sm font-bold text-[#420F1D]">
              {t.outputs.comparableInterestTitle}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[#5E5751]">
              {t.outputs.comparableInterestSubtitle}
            </p>

            <div className="mt-4 space-y-3">
              {/* Visual comparison bars */}
              <div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#5E5751]">{t.outputs.currentAnnualInterestLabel}</span>
                  <span className="font-bold tabular-nums text-[#201C1A]">
                    {formatINR(output.currentAnnualInterestOnExisting)} / yr
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F8F2E7]">
                  <div
                    className="h-full rounded-full bg-[#420F1D]/75 transition-[width] duration-200"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round(
                          (output.currentAnnualInterestOnExisting /
                            Math.max(
                              output.currentAnnualInterestOnExisting,
                              output.proposedAnnualInterestOnComparable,
                              output.proposedAnnualInterestOnNewLoan,
                              1,
                            )) *
                            100,
                        ),
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#5E5751]">{t.outputs.proposedComparableInterestLabel}</span>
                  <span className="font-bold tabular-nums text-[#126E47]">
                    {formatINR(output.proposedAnnualInterestOnComparable)} / yr
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F8F2E7]">
                  <div
                    className="h-full rounded-full bg-[#126E47] transition-[width] duration-200"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round(
                          (output.proposedAnnualInterestOnComparable /
                            Math.max(
                              output.currentAnnualInterestOnExisting,
                              output.proposedAnnualInterestOnComparable,
                              output.proposedAnnualInterestOnNewLoan,
                              1,
                            )) *
                            100,
                        ),
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#C49A45]/30 bg-[#F8F2E7] px-3.5 py-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#420F1D]">
                  {comparableSaved ? (
                    <TrendingDown className="h-4 w-4 text-[#126E47]" aria-hidden="true" />
                  ) : (
                    <TrendingUp className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
                  )}
                  {comparableSaved
                    ? t.outputs.comparableAnnualDifferenceLabel
                    : t.outputs.comparableAnnualIncreaseLabel}
                </span>
                <span
                  className={`font-bold tabular-nums ${
                    comparableSaved ? "text-[#126E47]" : "text-[#9A3412]"
                  }`}
                >
                  {formatINR(Math.abs(output.annualInterestDifferenceOnComparable))}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-[#C49A45]/20 pt-2.5 text-xs text-[#5E5751]">
                <span>{t.outputs.fullNewLoanInterestLabel}</span>
                <span className="font-bold tabular-nums text-[#201C1A]">
                  {formatINR(output.proposedAnnualInterestOnNewLoan)}
                </span>
              </div>
            </div>

            {/* Honest Warning if total interest is higher despite lower percentage rate */}
            {output.higherTotalInterestDespiteLowerRate && (
              <div className="mt-3 rounded-xl border border-[#C49A45]/50 bg-[#FFF8EC] p-3 text-xs leading-relaxed text-[#420F1D]">
                <div className="font-bold text-[#855E13]">
                  {t.outputs.principalWarningTitle}
                </div>
                <p className="mt-1 text-[#5E5751]">{t.outputs.principalWarningBody}</p>
              </div>
            )}
          </div>

          {/* Calculation Formula Explanation & CTA */}
          <div className="rounded-2xl border border-[#C49A45]/25 bg-[#FFFCF5] p-4 text-xs leading-relaxed text-[#5E5751]">
            <div className="font-semibold text-[#420F1D]">
              {t.outputs.explanationHeading}
            </div>
            <p className="mt-1">{t.outputs.explanationFormula}</p>
          </div>

          <MagneticButton
            variant="burgundy"
            size="lg"
            className="w-full"
            onClick={handleConsultWithEstimate}
          >
            {t.actions.requestConsultation}
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
