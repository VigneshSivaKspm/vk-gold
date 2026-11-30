export type Locale = "en" | "ta";

export type RouteKey =
  | "home"
  | "about"
  | "services"
  | "redemption"
  | "rePledging"
  | "transferAssistance"
  | "howItWorks"
  | "calculator"
  | "faq"
  | "contact"
  | "privacy"
  | "terms";

export interface TestimonialItem {
  id: string;
  customerName: string;
  location: string;
  serviceUsed: string;
  quoteEn: string;
  quoteTa: string;
  verifiedSourceNote?: string;
}

export interface BrandContactConfig {
  siteUrl: string;
  brandNameEn: string;
  brandNameTa: string;
  phone: string | null;
  whatsappNumber: string | null;
  email: string | null;
  officeAddressEn: string | null;
  officeAddressTa: string | null;
  businessHoursEn: string | null;
  businessHoursTa: string | null;
  confirmedServiceLocationsEn: string[];
  confirmedServiceLocationsTa: string[];
  social: {
    instagram: string | null;
    facebook: string | null;
    youtube: string | null;
  };
  consultationIsFree: boolean;
  verifiedTestimonials: TestimonialItem[];
}

export interface CalculatorInput {
  existingSettlementAmount: number;
  newEstimatedLoanAmount: number;
  currentAnnualInterestRate: number;
  proposedAnnualInterestRate: number;
  applicableCharges: number;
}

export interface CalculatorOutput {
  existingSettlementAmount: number;
  newEstimatedLoanAmount: number;
  currentAnnualInterestRate: number;
  proposedAnnualInterestRate: number;
  applicableCharges: number;
  grossLoanDifference: number;
  netAdditionalCash: number;
  isShortfall: boolean;
  shortfallAmount: number;
  positiveNetCash: number;
  currentAnnualInterestOnExisting: number;
  proposedAnnualInterestOnComparable: number;
  annualInterestDifferenceOnComparable: number;
  proposedAnnualInterestOnNewLoan: number;
  totalAnnualInterestDeltaOnFullNewLoan: number;
  principalIncreased: boolean;
  higherTotalInterestDespiteLowerRate: boolean;
}

export type LoanProviderType = "bank" | "finance_company" | "pawn_shop" | "other";

export type EnquiryServiceType =
  | "redemption"
  | "re_pledging"
  | "transfer_assistance"
  | "revaluation"
  | "additional_cash"
  | "interest_reduction"
  | "general_consultation";

export type PreferredContactTime = "morning" | "afternoon" | "evening" | "anytime";

export interface EnquirySubmission {
  fullName: string;
  mobileNumber: string;
  cityOrDistrict: string;
  existingLoanAmount?: number | null;
  existingLoanProvider: LoanProviderType;
  requiredService: EnquiryServiceType;
  preferredContactTime: PreferredContactTime;
  message?: string;
  consentAccepted: boolean;
  locale: Locale;
  website?: string;
}

export interface EnquiryApiResponse {
  ok: boolean;
  code:
    | "ENQUIRY_SUBMITTED"
    | "VALIDATION_ERROR"
    | "RATE_LIMITED"
    | "DUPLICATE_SUBMISSION"
    | "SPAM_DETECTED"
    | "BACKEND_NOT_CONFIGURED"
    | "DELIVERY_FAILED";
  message: string;
  referenceId?: string;
  fieldErrors?: Record<string, string>;
}
