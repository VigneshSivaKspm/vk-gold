import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useForm, type Resolver } from "react-hook-form";
import { AlertCircle, CheckCircle2, Lock, ServerOff } from "lucide-react";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import type { EnquiryFormValues } from "@/lib/validation/enquiry";
import { useToast } from "@/components/providers/AppProviders";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type {
  EnquiryApiResponse,
  EnquiryServiceType,
  LoanProviderType,
  Locale,
  PreferredContactTime,
} from "@/types";

/** The validation library is large, so it is only downloaded once a form is on screen. */
function loadValidation() {
  return Promise.all([import("@hookform/resolvers/zod"), import("@/lib/validation/enquiry")]);
}

interface EnquiryFormProps {
  locale: Locale;
  defaultService?: EnquiryServiceType;
  defaultMessage?: string;
  onSuccess?: () => void;
}

export function EnquiryForm({
  locale,
  defaultService = "general_consultation",
  defaultMessage = "",
  onSuccess,
}: EnquiryFormProps) {
  const dict = getDictionary(locale);
  const t = dict.enquiry;
  const { pushToast } = useToast();

  const [step, setStep] = useState<1 | 2>(1);
  const [serverResponse, setServerResponse] = useState<EnquiryApiResponse | null>(null);

  useEffect(() => {
    void loadValidation();
  }, []);

  const resolver: Resolver<EnquiryFormValues> = async (values, context, options) => {
    const [{ zodResolver }, { createEnquirySchema }] = await loadValidation();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (zodResolver(createEnquirySchema(locale)) as any)(values, context, options);
  };

  const {
    register,
    handleSubmit,
    trigger,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver,
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      cityOrDistrict: "",
      existingLoanAmount: null,
      existingLoanProvider: "bank",
      requiredService: defaultService,
      preferredContactTime: "anytime",
      message: defaultMessage,
      consentAccepted: false,
      locale,
      website: "",
    },
  });

  useEffect(() => {
    setValue("requiredService", defaultService);
  }, [defaultService, setValue]);

  useEffect(() => {
    if (defaultMessage) {
      setValue("message", defaultMessage);
    }
  }, [defaultMessage, setValue]);

  const handleNextStep = async () => {
    const valid = await trigger(["fullName", "mobileNumber", "cityOrDistrict"]);
    if (valid) {
      setStep(2);
    }
  };

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerResponse(null);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });

      const data = (await response.json()) as EnquiryApiResponse;
      setServerResponse(data);

      if (response.ok && data.ok) {
        pushToast({
          tone: "success",
          title: t.successTitle,
          description: data.referenceId
            ? `${t.successReferenceLabel}: ${data.referenceId}`
            : undefined,
        });
        onSuccess?.();
      } else if (data.code === "BACKEND_NOT_CONFIGURED") {
        pushToast({
          tone: "warning",
          title: t.backendNotConfiguredTitle,
          description: t.backendNotConfiguredBody,
        });
      }
    } catch {
      setServerResponse({
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          locale === "ta"
            ? "நெட்வொர்க் பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்."
            : "Network error while sending request. Please try again.",
      });
    }
  };

  if (serverResponse?.ok) {
    return (
      <div
        className="anim-fade-up rounded-2xl border border-[#126E47]/35 bg-[#FFFCF5] p-6 text-center shadow-sm"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#126E47]/12 text-[#126E47]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-[#420F1D]">
          {t.successTitle}
        </h3>
        <p className="mt-2 text-sm text-[#5E5751]">{serverResponse.message}</p>
        {serverResponse.referenceId && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#C49A45]/45 bg-[#F8F2E7] px-4 py-1.5 text-xs font-semibold text-[#420F1D]">
            <span>{t.successReferenceLabel}:</span>
            <span className="font-mono">{serverResponse.referenceId}</span>
          </div>
        )}
        <div className="mt-6">
          <MagneticButton
            variant="gold"
            size="sm"
            withArrow={false}
            onClick={() => {
              reset();
              setStep(1);
              setServerResponse(null);
            }}
          >
            {t.submitAnother}
          </MagneticButton>
        </div>
      </div>
    );
  }

  const providerKeys: LoanProviderType[] = [
    "bank",
    "finance_company",
    "pawn_shop",
    "other",
  ];
  const serviceKeys: EnquiryServiceType[] = [
    "redemption",
    "re_pledging",
    "transfer_assistance",
    "revaluation",
    "additional_cash",
    "interest_reduction",
    "general_consultation",
  ];
  const contactTimeKeys: PreferredContactTime[] = [
    "morning",
    "afternoon",
    "evening",
    "anytime",
  ];

  const inputBaseClass =
    "mt-1.5 w-full rounded-xl border border-[#C49A45]/40 bg-[#FFFCF5] px-4 py-2.5 text-sm text-[#201C1A] placeholder:text-[#716A64]/75 transition-colors focus:border-[#420F1D] focus:outline-none focus:ring-2 focus:ring-[#C49A45]/30";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Privacy Guard Banner */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#C49A45]/35 bg-[#F8F2E7] p-3 text-xs leading-relaxed text-[#420F1D]">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#855E13]" aria-hidden="true" />
        <span>{t.securityNotice}</span>
      </div>

      {/* Step Progress Indicator */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setStep(1)}
          className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
            step === 1
              ? "border-[#420F1D] bg-[#420F1D] text-[#FFFCF5]"
              : "border-[#C49A45]/35 bg-[#FFFCF5] text-[#5E5751]"
          }`}
        >
          1. {t.steps.step1Title}
        </button>
        <button
          type="button"
          onClick={handleNextStep}
          className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
            step === 2
              ? "border-[#420F1D] bg-[#420F1D] text-[#FFFCF5]"
              : "border-[#C49A45]/35 bg-[#FFFCF5] text-[#5E5751]"
          }`}
        >
          2. {t.steps.step2Title}
        </button>
      </div>

      {/* Honeypot field hidden from legitimate users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="vk-website-hp">Website</label>
        <input
          id="vk-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

        {step === 1 ? (
          <div key="step-1" className="anim-fade-up space-y-4">
            <div>
              <label
                htmlFor="enquiry-fullName"
                className="block text-xs font-semibold uppercase tracking-wide text-[#420F1D]"
              >
                {t.fields.fullName.label} *
              </label>
              <input
                id="enquiry-fullName"
                type="text"
                autoComplete="name"
                placeholder={t.fields.fullName.placeholder}
                aria-invalid={Boolean(errors.fullName)}
                className={inputBaseClass}
                {...register("fullName")}
              />
              {errors.fullName && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#9A3412]">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-mobileNumber"
                className="block text-xs font-semibold uppercase tracking-wide text-[#420F1D]"
              >
                {t.fields.mobileNumber.label} *
              </label>
              <input
                id="enquiry-mobileNumber"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={t.fields.mobileNumber.placeholder}
                aria-invalid={Boolean(errors.mobileNumber)}
                className={inputBaseClass}
                {...register("mobileNumber")}
              />
              <p className="mt-1 text-[11px] text-[#5E5751]">
                {t.fields.mobileNumber.hint}
              </p>
              {errors.mobileNumber && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#9A3412]">
                  {errors.mobileNumber.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-cityOrDistrict"
                className="block text-xs font-semibold uppercase tracking-wide text-[#420F1D]"
              >
                {t.fields.cityOrDistrict.label} *
              </label>
              <input
                id="enquiry-cityOrDistrict"
                type="text"
                autoComplete="address-level2"
                placeholder={t.fields.cityOrDistrict.placeholder}
                aria-invalid={Boolean(errors.cityOrDistrict)}
                className={inputBaseClass}
                {...register("cityOrDistrict")}
              />
              {errors.cityOrDistrict && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#9A3412]">
                  {errors.cityOrDistrict.message}
                </p>
              )}
            </div>

            <div className="pt-2">
              <MagneticButton
                type="button"
                variant="burgundy"
                size="md"
                className="w-full"
                onClick={handleNextStep}
              >
                {t.steps.nextStep}
              </MagneticButton>
            </div>
          </div>
        ) : (
          <div key="step-2" className="anim-fade-up space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-provider"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#420F1D]"
                >
                  {t.fields.existingLoanProvider.label} *
                </label>
                <select
                  id="enquiry-provider"
                  className={inputBaseClass}
                  {...register("existingLoanProvider")}
                >
                  {providerKeys.map((key) => (
                    <option key={key} value={key}>
                      {t.fields.existingLoanProvider.options[key]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-amount"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#420F1D]"
                >
                  {t.fields.existingLoanAmount.label}{" "}
                  <span className="font-normal text-[#716A64]">
                    ({t.fields.existingLoanAmount.optional})
                  </span>
                </label>
                <input
                  id="enquiry-amount"
                  type="number"
                  min={0}
                  step={500}
                  placeholder={t.fields.existingLoanAmount.placeholder}
                  className={inputBaseClass}
                  {...register("existingLoanAmount")}
                />
                {errors.existingLoanAmount && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#9A3412]">
                    {errors.existingLoanAmount.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-service"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#420F1D]"
                >
                  {t.fields.requiredService.label} *
                </label>
                <select
                  id="enquiry-service"
                  className={inputBaseClass}
                  {...register("requiredService")}
                >
                  {serviceKeys.map((key) => (
                    <option key={key} value={key}>
                      {t.fields.requiredService.options[key]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-time"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#420F1D]"
                >
                  {t.fields.preferredContactTime.label} *
                </label>
                <select
                  id="enquiry-time"
                  className={inputBaseClass}
                  {...register("preferredContactTime")}
                >
                  {contactTimeKeys.map((key) => (
                    <option key={key} value={key}>
                      {t.fields.preferredContactTime.options[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-xs font-semibold uppercase tracking-wide text-[#420F1D]"
              >
                {t.fields.message.label}{" "}
                <span className="font-normal text-[#716A64]">
                  ({t.fields.message.optional})
                </span>
              </label>
              <textarea
                id="enquiry-message"
                rows={3}
                placeholder={t.fields.message.placeholder}
                className={inputBaseClass}
                {...register("message")}
              />
              {errors.message && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#9A3412]">
                  {errors.message.message}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2.5 pt-1">
              <input
                id="enquiry-consent"
                type="checkbox"
                className="mt-1 h-4 w-4 cursor-pointer rounded border-[#C49A45] text-[#420F1D] focus:ring-[#855E13]"
                {...register("consentAccepted")}
              />
              <label
                htmlFor="enquiry-consent"
                className="cursor-pointer text-xs leading-relaxed text-[#5E5751]"
              >
                {t.fields.consent}{" "}
                <Link
                  to={getLocalizedPath("privacy", locale)}
                  className="font-semibold text-[#420F1D] underline"
                >
                  {dict.nav.privacy}
                </Link>
              </label>
            </div>
            {errors.consentAccepted && (
              <p role="alert" className="text-xs font-medium text-[#9A3412]">
                {errors.consentAccepted.message}
              </p>
            )}

            {/* Honest server feedback alert */}
            {serverResponse && !serverResponse.ok && (
              <div
                role="alert"
                className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                  serverResponse.code === "BACKEND_NOT_CONFIGURED"
                    ? "border-[#C49A45]/60 bg-[#F8F2E7] text-[#420F1D]"
                    : "border-[#9A3412]/40 bg-[#FFF5F5] text-[#9A3412]"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {serverResponse.code === "BACKEND_NOT_CONFIGURED" ? (
                    <ServerOff className="mt-0.5 h-4 w-4 shrink-0 text-[#855E13]" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <div>
                    <div className="font-semibold">
                      {serverResponse.code === "BACKEND_NOT_CONFIGURED"
                        ? t.backendNotConfiguredTitle
                        : t.genericErrorTitle}
                    </div>
                    <p className="mt-1">
                      {serverResponse.code === "BACKEND_NOT_CONFIGURED"
                        ? t.backendNotConfiguredBody
                        : serverResponse.message}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="cursor-pointer rounded-full border border-[#C49A45]/45 px-5 py-2.5 text-sm font-semibold text-[#420F1D] transition-colors hover:bg-[#F8F2E7]"
              >
                {t.steps.prevStep}
              </button>
              <div className="flex-1">
                <MagneticButton
                  type="submit"
                  variant="burgundy"
                  size="md"
                  loading={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? t.submittingLabel : t.submitLabel}
                </MagneticButton>
              </div>
            </div>
          </div>
        )}
    </form>
  );
}
