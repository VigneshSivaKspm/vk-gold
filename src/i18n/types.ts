import type { EnquiryServiceType, LoanProviderType, PreferredContactTime } from "@/types";

export interface NavTranslation {
  home: string;
  about: string;
  services: string;
  howItWorks: string;
  calculator: string;
  faq: string;
  contact: string;
  privacy: string;
  terms: string;
  servicesMenu: {
    allServices: { title: string; desc: string };
    redemption: { title: string; desc: string };
    rePledging: { title: string; desc: string };
    transferAssistance: { title: string; desc: string };
  };
  skipToContent: string;
  openMenu: string;
  closeMenu: string;
  languageLabel: string;
  switchToEn: string;
  switchToTa: string;
  backToTop: string;
}

export interface HomeTranslation {
  hero: {
    eyebrow: string;
    headline: string;
    supportingHeadline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryBrandLine: string;
    scrollPrompt: string;
    artwork: {
      pledgedTitle: string;
      pledgedSubtitle: string;
      flowLabel: string;
      revaluationTitle: string;
      revaluationBadge: string;
      shieldLabel: string;
      shieldNote: string;
      journeySteps: [string, string, string, string, string];
    };
  };
  trustStrip: {
    ariaLabel: string;
    items: Array<{ title: string; subtitle: string }>;
  };
  problem: {
    eyebrow: string;
    heading: string;
    intro: string;
    diagnosticLabel: string;
    impactLabel: string;
    items: Array<{
      id: string;
      title: string;
      summary: string;
      detail: string;
      impactTag: string;
    }>;
  };
  solution: {
    eyebrow: string;
    heading: string;
    intro: string;
    stages: Array<{
      step: string;
      title: string;
      shortLabel: string;
      description: string;
      plainTakeaway: string;
    }>;
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    learnMore: string;
    exploreAll: string;
    cards: Array<{
      id: string;
      routeKey: "redemption" | "rePledging" | "transferAssistance" | "services";
      title: string;
      description: string;
      metricLabel: string;
      metricValue: string;
    }>;
  };
  calculatorSection: {
    eyebrow: string;
    heading: string;
    intro: string;
    illustrativeBadge: string;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    intro: string;
    viewFullGuide: string;
    steps: Array<{
      stepNumber: string;
      title: string;
      description: string;
      highlight: string;
    }>;
  };
  comparison: {
    eyebrow: string;
    heading: string;
    intro: string;
    exampleBadge: string;
    existingLabel: string;
    newLoanLabel: string;
    additionalBeforeChargesLabel: string;
    existingValue: string;
    newLoanValue: string;
    additionalBeforeChargesValue: string;
    breakdownTitle: string;
    breakdownPoints: string[];
    disclaimer: string;
  };
  whyChoose: {
    eyebrow: string;
    heading: string;
    intro: string;
    pillars: Array<{
      id: string;
      title: string;
      description: string;
      accentLabel: string;
    }>;
  };
  security: {
    eyebrow: string;
    heading: string;
    intro: string;
    vaultBadge: string;
    vaultCenterTitle: string;
    vaultCenterSubtitle: string;
    pillars: Array<{
      title: string;
      description: string;
    }>;
    clarityNote: string;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    prevLabel: string;
    nextLabel: string;
    pauseLabel: string;
    playLabel: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    viewAllFaq: string;
    searchPlaceholder: string;
    emptySearch: string;
    items: Array<{
      id: string;
      category: string;
      question: string;
      answer: string;
    }>;
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    description: string;
    disclosure: string;
  };
}

export interface CalculatorTranslation {
  title: string;
  subtitle: string;
  illustrativeNoticeTitle: string;
  illustrativeNoticeBody: string;
  inputs: {
    existingSettlement: { label: string; helper: string };
    newEstimatedLoan: { label: string; helper: string };
    currentInterestRate: { label: string; helper: string };
    proposedInterestRate: { label: string; helper: string };
    applicableCharges: { label: string; helper: string };
  };
  outputs: {
    existingSettlementLabel: string;
    newLoanLabel: string;
    netCashLabel: string;
    shortfallLabel: string;
    shortfallNote: string;
    comparableInterestTitle: string;
    comparableInterestSubtitle: string;
    currentAnnualInterestLabel: string;
    proposedComparableInterestLabel: string;
    comparableAnnualDifferenceLabel: string;
    comparableAnnualIncreaseLabel: string;
    fullNewLoanInterestLabel: string;
    principalWarningTitle: string;
    principalWarningBody: string;
    explanationHeading: string;
    explanationFormula: string;
    chartTitle: string;
    chartSettlementBar: string;
    chartChargesBar: string;
    chartNetCashBar: string;
    chartShortfallBar: string;
  };
  actions: {
    reset: string;
    requestConsultation: string;
  };
}

export interface EnquiryTranslation {
  modalTitle: string;
  modalSubtitle: string;
  closeModal: string;
  securityNotice: string;
  fields: {
    fullName: { label: string; placeholder: string };
    mobileNumber: { label: string; placeholder: string; hint: string };
    cityOrDistrict: { label: string; placeholder: string };
    existingLoanAmount: { label: string; placeholder: string; optional: string };
    existingLoanProvider: {
      label: string;
      options: Record<LoanProviderType, string>;
    };
    requiredService: {
      label: string;
      options: Record<EnquiryServiceType, string>;
    };
    preferredContactTime: {
      label: string;
      options: Record<PreferredContactTime, string>;
    };
    message: { label: string; placeholder: string; optional: string };
    consent: string;
  };
  submitLabel: string;
  submittingLabel: string;
  successTitle: string;
  successReferenceLabel: string;
  submitAnother: string;
  backendNotConfiguredTitle: string;
  backendNotConfiguredBody: string;
  genericErrorTitle: string;
  steps: {
    step1Title: string;
    step2Title: string;
    nextStep: string;
    prevStep: string;
  };
}

export interface FooterTranslation {
  description: string;
  quickLinksTitle: string;
  servicesTitle: string;
  contactTitle: string;
  noContactConfiguredNote: string;
  legalNote: string;
  copyright: string;
  confirmedAreasLabel: string;
  hoursLabel: string;
  phoneLabel: string;
  whatsappLabel: string;
  emailLabel: string;
  addressLabel: string;
}

export interface InnerPageHero {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface ServiceDetailContent {
  seoTitle: string;
  seoDescription: string;
  hero: InnerPageHero;
  overviewTitle: string;
  overviewParagraphs: string[];
  whoBenefitsTitle: string;
  whoBenefitsList: string[];
  processTitle: string;
  processSteps: Array<{ title: string; description: string }>;
  considerationsTitle: string;
  considerationsList: string[];
}

export interface PagesTranslation {
  about: {
    seoTitle: string;
    seoDescription: string;
    hero: InnerPageHero;
    missionTitle: string;
    missionParagraphs: string[];
    whatWeDoTitle: string;
    whatWeDoCards: Array<{ title: string; description: string }>;
    whatWeAreNotTitle: string;
    whatWeAreNotBody: string;
    whatWeAreNotPoints: string[];
    valuesTitle: string;
    values: Array<{ title: string; description: string }>;
  };
  servicesOverview: {
    seoTitle: string;
    seoDescription: string;
    hero: InnerPageHero;
    comparisonTitle: string;
    comparisonSubtitle: string;
    detailedServices: Array<{
      id: string;
      routeKey: "redemption" | "rePledging" | "transferAssistance" | "calculator" | "contact";
      title: string;
      summary: string;
      highlights: string[];
      ctaLabel: string;
    }>;
  };
  redemption: ServiceDetailContent;
  rePledging: ServiceDetailContent;
  transferAssistance: ServiceDetailContent;
  howItWorksPage: {
    seoTitle: string;
    seoDescription: string;
    hero: InnerPageHero;
    checklistTitle: string;
    checklistSubtitle: string;
    checklistItems: string[];
    privacyReminder: string;
  };
  calculatorPage: {
    seoTitle: string;
    seoDescription: string;
    hero: InnerPageHero;
    guideTitle: string;
    guideCards: Array<{ title: string; body: string }>;
  };
  faqPage: {
    seoTitle: string;
    seoDescription: string;
    hero: InnerPageHero;
  };
  contactPage: {
    seoTitle: string;
    seoDescription: string;
    hero: InnerPageHero;
    channelsTitle: string;
    channelsUnavailableNotice: string;
    expectationsTitle: string;
    expectationsList: string[];
  };
  privacyPage: {
    seoTitle: string;
    seoDescription: string;
    hero: InnerPageHero;
    reviewBannerTitle: string;
    reviewBannerBody: string;
    sections: Array<{ title: string; body: string[] }>;
  };
  termsPage: {
    seoTitle: string;
    seoDescription: string;
    hero: InnerPageHero;
    reviewBannerTitle: string;
    reviewBannerBody: string;
    sections: Array<{ title: string; body: string[] }>;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
    exploreServices: string;
  };
}

export interface SiteDictionary {
  locale: "en" | "ta";
  brandName: string;
  brandTagline: string;
  seo: {
    siteTitle: string;
    homeTitle: string;
    homeDescription: string;
    organizationDescription: string;
  };
  nav: NavTranslation;
  home: HomeTranslation;
  calculator: CalculatorTranslation;
  enquiry: EnquiryTranslation;
  footer: FooterTranslation;
  pages: PagesTranslation;
  floating: {
    whatsappTooltip: string;
    callbackLabel: string;
    backToTopLabel: string;
    callLabel: string;
  };
}
