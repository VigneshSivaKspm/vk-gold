import type { FaqItem } from "@/types";

export const faqContentEn = {
  seoTitle: "Frequently Asked Questions | Gold Valuation, Pledged Gold & Pre-Launch Status | VK GOLD",
  seoDescription:
    "Clear educational answers about pledged gold, purity calculation, gross vs net weight, overdue gold loans, bank auctions, surplus rules, and VK GOLD's establishment status.",
  heroEyebrow: "Frequently Asked Questions",
  heroTitle: "Clear Answers to Common Gold & Pledge Questions",
  heroSubtitle:
    "Straightforward, educational explanations covering purity assessment, weight deductions, bank auction safeguards, and our current pre-launch status.",
  allCategoriesLabel: "All Topics",
  categories: [
    { id: "all", label: "All Topics" },
    { id: "general", label: "Gold & Ownership" },
    { id: "valuation", label: "Purity & Valuation" },
    { id: "pledged", label: "Pledged Gold & Auctions" },
    { id: "status", label: "Establishment Status" },
  ] as const,
  items: [
    {
      id: "what-is-pledged-gold",
      category: "pledged",
      categoryLabel: "Pledged Gold & Auctions",
      question: "What is pledged gold?",
      answer:
        "Pledged gold refers to gold ornaments, jewellery, or eligible gold coins deposited with a bank, Non-Banking Financial Company (NBFC), cooperative society, or licensed pawnbroker as security (collateral) against a borrowed loan. Ownership remains with the borrower while the lender holds lawful custody until the principal, accrued interest, and applicable charges are settled.",
    },
    {
      id: "can-pledged-jewellery-be-sold",
      category: "pledged",
      categoryLabel: "Pledged Gold & Auctions",
      question: "Can pledged jewellery be sold?",
      answer:
        "While jewellery remains under an active pledge, the lender holds a legal charge over it, so it cannot be transferred to a third party until the loan obligation is cleared and the pledge is closed. In industry practice, a borrower who wishes to sell pledged jewellery instead of retaining it must first coordinate full repayment and authorised release from the lender before any separate sale takes place—remembering that selling permanently transfers ownership.",
    },
    {
      id: "how-is-gold-purity-calculated",
      category: "valuation",
      categoryLabel: "Purity & Valuation",
      question: "How is gold purity calculated?",
      answer:
        "Gold purity is expressed either in karats (out of 24 parts) or millesimal fineness (parts per 1,000). For example, 24K equals 999 or 995 parts per 1,000 (99.9% or 99.5% pure gold), 22K corresponds to 916 fineness (22 ÷ 24 = 91.67%, standardized as 91.6% or 916), and 18K corresponds to 750 fineness (75.0% pure gold). Pure gold content equals Net Weight × (Purity Percentage ÷ 100).",
    },
    {
      id: "gross-vs-net-weight",
      category: "valuation",
      categoryLabel: "Purity & Valuation",
      question: "What is the difference between gross and net weight?",
      answer:
        "Gross weight is the total scale weight of a complete piece of jewellery including non-gold components such as precious or semi-precious stones, beads, enamel (meena), lac/wax filling, or thread. Net weight is the remaining weight of the gold alloy alone after subtracting the weight of all non-gold inclusions. Only net gold weight is used for metal valuation.",
    },
    {
      id: "how-does-gold-valuation-work",
      category: "valuation",
      categoryLabel: "Purity & Valuation",
      question: "How does gold valuation work?",
      answer:
        "Gold valuation typically combines three objective factors: (1) verified net gold weight after excluding stones or wax, (2) tested purity grade (such as 916/22K or 750/18K) measured through X-ray fluorescence (XRF) or authorised assaying, and (3) the prevailing benchmark market rate for pure gold on that day. Valuation norms may differ between retail selling and bank lending margins.",
    },
    {
      id: "overdue-gold-loan",
      category: "pledged",
      categoryLabel: "Pledged Gold & Auctions",
      question: "What happens if a gold loan becomes overdue?",
      answer:
        "If interest or principal is not paid by the due date, the lender typically sends reminders and overdue notices while interest (and any contractual penal charges permitted under the agreement) continues to accrue. Borrowers should speak directly with their bank or lender early to understand renewal, part-payment, or closure options before recovery or auction escalation begins.",
    },
    {
      id: "can-bank-auction-pledged-gold",
      category: "pledged",
      categoryLabel: "Pledged Gold & Auctions",
      question: "Can a bank auction pledged gold?",
      answer:
        "Yes, if a borrower defaults despite reminders and formal notices, regulated banks and NBFCs have the contractual and regulatory authority to recover dues by auctioning the pledged gold. Under Reserve Bank of India (RBI) directions, lenders must issue prior written notice to the borrower, publish public auction notices in newspapers where applicable, maintain a minimum reserve price (at least 90% of current market value initially, or 85% after two failed attempts), and conduct the process transparently.",
    },
    {
      id: "surplus-auction-proceeds",
      category: "pledged",
      categoryLabel: "Pledged Gold & Auctions",
      question: "What happens to surplus auction proceeds?",
      answer:
        "When pledged gold is sold at auction for more than the borrower's total outstanding dues (principal, accrued interest, and legitimate auction expenses), the excess amount belongs to the borrower or legal heirs. Under RBI guidelines, regulated lenders are required to refund any surplus proceeds to the borrower within the mandated timeframe (typically within 7 working days of receiving full auction proceeds) along with an itemised statement.",
    },
    {
      id: "documents-generally-required",
      category: "general",
      categoryLabel: "Gold & Ownership",
      question: "What documents are generally required?",
      answer:
        "Across India's regulated gold and lending sectors, standard documentation typically includes valid government-issued photo identity and address proof (KYC), the original pledge ticket or loan sanction receipt when closing a loan, borrower consent/authorisation letters for pledge release, and the original jeweller purchase invoice if available to support ownership verification.",
    },
    {
      id: "is-hallmarking-important",
      category: "general",
      categoryLabel: "Gold & Ownership",
      question: "Is hallmarking important?",
      answer:
        "Yes. Under the Bureau of Indian Standards (BIS) framework, hallmarked jewellery carries three laser-engraved identifiers: the BIS triangular logo, purity/fineness grade (such as 22K916 or 18K750), and a unique 6-character alphanumeric HUID (Hallmark Unique Identification) code. Consumers can verify any HUID directly using the official BIS Care App to confirm purity and assaying traceability.",
    },
    {
      id: "retain-original-purchase-value",
      category: "valuation",
      categoryLabel: "Purity & Valuation",
      question: "Does gold jewellery retain its original purchase value?",
      answer:
        "Not directly on the basis of the original retail bill alone. When jewellery is first bought, the invoice includes making charges, wastage/design charges, stone pricing, 3% GST on gold value, and 5% GST on making charges. During subsequent resale or melting valuation, buyers typically value only the recoverable pure gold content at prevailing market rates—though long-term appreciation in market gold prices can offset initial making costs over time.",
    },
    {
      id: "accepting-transactions-status",
      category: "status",
      categoryLabel: "Establishment Status",
      question: "Is the company currently accepting transactions?",
      answer:
        "No. We are currently in the establishment stage. This website provides general educational information only. Commercial services have not yet commenced.",
    },
  ] satisfies FaqItem[],
  ctaTitle: "Have a General Informational Question?",
  ctaText:
    "Visit our Contact page to view verified pre-launch communication details and our establishment notice.",
  ctaButton: "View General Contact Information",
} as const;
