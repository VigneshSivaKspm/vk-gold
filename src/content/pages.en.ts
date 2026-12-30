import type { PurityGrade } from "@/types";

export const pagesContentEn = {
  about: {
    seoTitle: "About VK GOLD | Upcoming Gold Awareness Initiative in Tamil Nadu",
    seoDescription:
      "Learn about VK GOLD, an upcoming initiative in Tamil Nadu currently under establishment to promote clarity around gold valuation, ownership verification, and responsible gold literacy.",
    heroEyebrow: "About Our Initiative",
    heroTitle: "Preparing a Transparent Foundation Before Launch",
    heroSubtitle:
      "VK GOLD is currently in its establishment stage in Tamil Nadu, building educational awareness and governance readiness before seeking applicable registrations and licences.",
    introParagraphs: [
      "VK GOLD is an upcoming business initiative focused on promoting awareness, transparency and understanding within the gold buying and pledged jewellery release industry.",
      "Our vision is to create a customer-focused approach that helps individuals understand gold valuation, ownership verification and responsible gold transactions.",
      "We are currently preparing our business infrastructure and working towards completing applicable registrations and regulatory requirements.",
    ],
    statusPanelTitle: "Current Stage of Establishment",
    statusItems: [
      { label: "Commercial Operations", value: "Not Yet Commenced" },
      { label: "Business Registrations & Licences", value: "In Preparation / Pending" },
      { label: "Current Website Role", value: "Public Educational Information Only" },
      { label: "Primary Region", value: "Tamil Nadu, India" },
    ],
    pillars: [
      {
        id: "vision",
        title: "Our Vision",
        body: "To contribute to a Tamil Nadu gold awareness ecosystem where households understand gold purity, benchmark bullion pricing, and pledge documentation clearly before making financial choices.",
      },
      {
        id: "mission",
        title: "Our Mission",
        body: "To bridge information gaps surrounding old gold assessment and pledged jewellery release procedures through plain-language education in both English and Tamil, without high-pressure claims.",
      },
      {
        id: "approach",
        title: "Our Proposed Approach",
        body: "Any future operations after obtaining statutory registrations will be designed around open testing visibility, clear gross-to-net weight itemisation, proper ownership verification, and written documentation.",
      },
      {
        id: "future-plans",
        title: "Our Future Plans",
        body: "We are systematically building internal compliance frameworks, physical verification protocols, and operational readiness so commercial launch takes place only after every required registration and approval is secured.",
      },
      {
        id: "transparency",
        title: "Transparency",
        body: "Transparency begins before operations even start: we disclose openly that VK GOLD is not yet registered, licensed, or accepting transactions, and we never publish unverified numbers or fabricated testimonials.",
      },
      {
        id: "customer-awareness",
        title: "Customer Awareness",
        body: "By explaining BIS 916 HUID verification, XRF testing concepts, RBI auction rules, and GST billing differences, we aim to help consumers protect their interests across the broader market today.",
      },
      {
        id: "ethical-practices",
        title: "Ethical Business Practices",
        body: "Responsible conduct requires respecting borrower consent, encouraging borrowers to check direct bank renewal or closure options first, and documenting every valuation step accurately.",
      },
    ],
  },
  goldBuying: {
    seoTitle: "Gold Buying Information | Purity, 916 Hallmark & Valuation Basics | VK GOLD",
    seoDescription:
      "Educational guide to old gold selling, 18K vs 22K vs 24K gold purity, 916 hallmarking, gross vs net weight, stone deductions, XRF testing, and consumer precautions.",
    heroEyebrow: "Educational Guide · Part I",
    heroTitle: "Gold Buying & Old Gold Valuation Information",
    heroSubtitle:
      "An objective, educational overview of how gold jewellery purity, weight deductions, and benchmark bullion prices work in India — with zero commercial offers or purchase commitments.",
    imageAlt:
      "Gleaming 22K South Indian gold bangles and woven chain alongside a brass jeweller's inspection loupe on cream raw silk",
    purityComparison: {
      eyebrow: "Visual Purity Comparison",
      title: "Understanding 24K, 22K (916) & 18K Gold Grades",
      subtitle:
        "Under BIS standard IS 1417, pure gold is measured in parts out of 24 karats or millesimal fineness per 1,000 parts. Remaining alloy metals (commonly copper, silver, or zinc) determine strength and hue.",
      grades: [
        {
          karat: "24K Gold",
          fineness: "999 / 995",
          pureGoldPercent: 99.9,
          alloyPercent: 0.1,
          hallmarkCode: "24K999 / 24K995",
          summary: "Virtually pure elemental gold without strengthening alloys.",
          typicalUse: "Investment bullion bars, sovereign coins, and refinery benchmarks; generally too soft for wearable ornaments.",
          accentTone: "24k",
        },
        {
          karat: "22K Gold",
          fineness: "916",
          pureGoldPercent: 91.6,
          alloyPercent: 8.4,
          hallmarkCode: "22K916",
          summary: "22 parts pure gold mixed with 2 parts alloy metals for strength.",
          typicalUse: "Traditional South Indian bridal necklaces, Kasu Mala, bangles, mangalsutras, and daily-wear ornaments.",
          accentTone: "22k",
        },
        {
          karat: "18K Gold",
          fineness: "750",
          pureGoldPercent: 75.0,
          alloyPercent: 25.0,
          hallmarkCode: "18K750",
          summary: "18 parts pure gold and 6 parts strengthening alloys for firm settings.",
          typicalUse: "Diamond-set rings, delicate stone-studded pendants, and modern lightweight jewellery.",
          accentTone: "18k",
        },
      ] satisfies PurityGrade[],
      disclaimerNote:
        "Note: Percentage values reflect standard BIS IS 1417 designations. Individual unhallmarked or antique ornaments may test slightly lower due to solder joints.",
    },
    topics: [
      {
        number: "01",
        title: "What Is Old Gold Selling?",
        body: "Old gold selling refers to permanently transferring ownership of pre-owned jewellery, coins, or broken ornaments in exchange for monetary settlement based on the recoverable pure gold content rather than original retail retail design value.",
      },
      {
        number: "02",
        title: "How Gold Valuation Works",
        body: "In standard industry practice, valuation multiplies the verified net gold weight by the tested purity percentage (fineness) and an applicable daily market rate per gram, after accounting for any disclosed testing or refining margins.",
      },
      {
        number: "03",
        title: "Difference Between 18K, 22K & 24K Gold",
        body: "24K represents near-pure bullion (99.9%/99.5%), 22K (91.6%) balances traditional gold richness with ornament strength, and 18K (75.0%) offers superior hardness to hold gemstones and diamonds securely.",
      },
      {
        number: "04",
        title: "Understanding 916 Hallmark Gold",
        body: "‘916’ signifies 916 parts of pure gold per 1,000 parts (91.6% purity, corresponding to 22K). Under India's mandatory BIS HUID framework, genuine hallmarked items carry three marks: the BIS triangular emblem, purity code (e.g., 22K916), and a unique 6-character alphanumeric HUID code verifiable in the BIS Care App.",
      },
      {
        number: "05",
        title: "Gross Weight and Net Weight",
        body: "Gross weight is the total physical reading on a jeweller's scale. Net weight is the gold-only mass remaining once non-gold materials are removed or accurately accounted for. Only net weight represents the gold metal.",
      },
      {
        number: "06",
        title: "Stone Weight Deductions",
        body: "Traditional South Indian Kemp, Polki, Kundhan, bead, pearl, enamel (meena), and hollow lac-filled bangles contain non-metallic material. Transparent valuation separates or calculates stone and wax weight explicitly before assessing gold.",
      },
      {
        number: "07",
        title: "Gold Purity Testing Methods",
        body: "Modern non-destructive X-ray fluorescence (XRF) spectrometers measure surface alloy composition accurately without damaging jewellery. Touchstone/acid testing provides surface estimates, whereas destructive fire assay (cupellation) determines bulk purity after melting.",
      },
      {
        number: "08",
        title: "Understanding Market Gold Rates",
        body: "Domestic gold benchmarks in India track international spot bullion prices, USD-INR exchange movements, import/customs duties, and apex trade benchmarks published daily by the India Bullion and Jewellers Association (IBJA). Retail showroom rates differ from raw bullion rates.",
      },
      {
        number: "09",
        title: "Factors Affecting Resale Value",
        body: "Original making charges, artisan wastage, decorative stones, and retail GST (3% on metal and 5% on making charges) paid at purchase are service and tax expenses, not recoverable gold content. Purity discrepancies in older solder joints can also influence final valuation.",
      },
      {
        number: "10",
        title: "Importance of Transaction Receipts",
        body: "An itemised written receipt detailing gross weight, stone deductions, net weight, verified karatage, applicable per-gram benchmark, and final net settlement protects both consumer records and tax documentation.",
      },
      {
        number: "11",
        title: "Ownership Verification",
        body: "Ethical gold transactions always require verifying that the seller is the lawful adult owner of the ornaments through valid government KYC documentation and, where available, original purchase invoices.",
      },
      {
        number: "12",
        title: "Consumer Precautions",
        body: "Observe digital scale zeroing in person, cross-check HUID codes via the BIS Care App, avoid unverified street buyers or verbal promises, and compare gross-to-net calculations calmly before parting permanently with family gold.",
      },
    ],
    noticeBannerTitle: "Educational Reference Only",
    noticeBannerBody:
      "VK GOLD is currently under establishment and does not buy gold, quote live buying rates, or guarantee valuation percentages. The information above is strictly educational.",
  },
  pledgedRelease: {
    seoTitle: "Pledged Gold Release Information | Loans, Auctions & Consumer Rights | VK GOLD",
    seoDescription:
      "Understand how gold loans, outstanding principal, accrued interest, RBI auction notices, borrower authorisation, and pledged jewellery release work in India.",
    heroEyebrow: "Educational Guide · Part II",
    heroTitle: "Pledged Gold Release Information",
    heroSubtitle:
      "Learn how bank and financial institution gold pledges work, what rights borrowers hold under Indian regulatory norms, and why direct lender communication always comes first.",
    imageAlt:
      "Traditional South Indian gold necklaces and bangles inside a dark navy velvet box beside an unlabelled linen portfolio",
    distinction: {
      title: "Critical Distinction: Loan Redemption vs Permanent Sale",
      subtitle:
        "Before choosing any course of action on pledged ornaments, borrowers should clearly distinguish between these two fundamentally different outcomes.",
      redeemTitle: "Redeeming a Pledged Loan",
      redeemTag: "Ownership Retained",
      redeemPoints: [
        "Borrower repays principal, accrued interest, and valid lender charges directly to close the loan.",
        "Lender releases the pledged ornaments back to the lawful borrower or verified legal heir.",
        "Jewellery remains with the family for personal, cultural, or future use.",
      ],
      sellTitle: "Selling Jewellery After Release",
      sellTag: "Permanent Ownership Transfer",
      sellPoints: [
        "Occurs only after an active pledge is lawfully closed and authorised by the borrower.",
        "Ownership of the gold ornaments is permanently transferred to a buyer.",
        "Family heirlooms cannot be reclaimed once sold and refined.",
      ],
    },
    topics: [
      {
        number: "01",
        title: "What Is Pledged Gold?",
        body: "Pledged gold consists of gold jewellery or permitted coins handed over as physical collateral to secure a loan. While the borrower retains underlying ownership, the lender holds a legal pledge (lien) until all dues are satisfied.",
      },
      {
        number: "02",
        title: "What Is a Gold Loan?",
        body: "A gold loan is a secured credit facility offered by commercial banks, cooperative banks, NBFCs, or licensed pawnbrokers against pledged gold collateral, typically governed by a sanction letter detailing loan-to-value (LTV), tenure, and interest structure.",
      },
      {
        number: "03",
        title: "Understanding Outstanding Loan Amounts",
        body: "The closure amount is rarely just the initial principal borrowed. A complete foreclosure figure combines unpaid principal, accrued interest up to the exact closure date, and any contractual charges permitted by the loan agreement.",
      },
      {
        number: "04",
        title: "Understanding Accumulated Interest",
        body: "Depending on the lender's terms, gold loan interest may accrue monthly, quarterly, or at bullet maturity. Delayed servicing or overdue balances can trigger higher contractual slabs or compounding, significantly increasing the closure balance over time.",
      },
      {
        number: "05",
        title: "Understanding Gold Auction Notices",
        body: "Under Reserve Bank of India (RBI) directions on lending against gold collateral, regulated lenders cannot auction pledged gold abruptly. Lenders must issue advance written notice allowing the borrower time to repay, advertise public auctions transparently (including regional and national newspapers where required), and set a reserve price not below 90% of current market value initially (85% only after two failed attempts).",
      },
      {
        number: "06",
        title: "How Pledged Jewellery May Be Released",
        body: "When full outstanding dues are cleared at the lending branch, the lender closes the pledge record and releases the sealed gold packet. Under RBI directions, regulated lenders must return pledged collateral on the same day or within a maximum of seven working days, verified in the borrower's presence.",
      },
      {
        number: "07",
        title: "Understanding Third-Party Gold Purchase Arrangements",
        body: "In the broader gold market, some specialised commercial entities offer arrangements where they help settle a borrower's dues with a lender strictly for the purpose of purchasing the gold after release. Such arrangements always involve formal agreements, borrower presence, and strict ownership transfer — and carry their own commercial spreads.",
      },
      {
        number: "08",
        title: "Importance of Borrower Authorisation",
        body: "No lender will release pledged jewellery without the original borrower's presence or legally valid authorisation (or legal heir documentation in unfortunate cases). Borrowers should never hand over blank signed forms or original pledge slips without full written clarity.",
      },
      {
        number: "09",
        title: "Understanding Settlement Deductions",
        body: "If a borrower enters an arrangement to sell pledged gold after release, the final settlement received equals the evaluated gold value minus the entire loan closure amount paid to the lender and any clearly disclosed testing or transaction deductions.",
      },
      {
        number: "10",
        title: "Consumer Rights & Precautions",
        body: "Borrowers have the right to an itemised loan statement, prior written notice before any auction, verification of returned ornaments against the original weight slip, and a prompt refund of any surplus auction proceeds (typically within 7 working days under RBI rules) if collateral is ever auctioned for more than total dues.",
      },
      {
        number: "11",
        title: "Importance of Contacting the Original Lender",
        body: "Always speak directly with your original bank branch or NBFC first. Many lenders offer interest restructuring, part-payment extensions, or personal family support options that let you clear dues directly and keep your family jewellery intact.",
      },
    ],
    noticeBannerTitle: "Important Pre-Launch Disclosure",
    noticeBannerBody:
      "VK GOLD does not currently settle loans, release pledged jewellery, disburse funds, or provide financial assistance. This page explains general industry processes strictly for public education.",
  },
  howItWorks: {
    seoTitle: "How It Works | General Industry Process (Educational Only) | VK GOLD",
    seoDescription:
      "An illustrated 7-step educational timeline explaining how pledged gold assessment and release work generally across the Indian industry.",
    heroEyebrow: "Illustrated Educational Timeline",
    heroTitle: "Understanding a Typical Industry Process",
    heroSubtitle:
      "A clear, step-by-step walkthrough showing how borrowers and authorised market participants generally evaluate, settle, and document pledged or pre-owned gold.",
    mandatoryLabel: "General Industry Process – For Educational Purposes Only",
    mandatorySubnote:
      "VK GOLD is currently under establishment and does not offer or execute these steps as an active service.",
    steps: [
      {
        step: "Step 01",
        title: "Understanding Gold Ownership",
        summary: "Confirming lawful title, borrower identity, and original purchase history.",
        detail:
          "Before any gold pledge closure or resale assessment occurs, the borrower verifies identity (government KYC) and confirms lawful ownership of the pledged ornaments or heirloom pieces.",
      },
      {
        step: "Step 02",
        title: "Reviewing Loan Information",
        summary: "Examining the original pledge ticket, sanction terms, and lender branch details.",
        detail:
          "The borrower reviews the pledge receipt, itemised ornament descriptions, recorded gross/net weights, interest slab, maturity date, and any notices received from the bank or financial institution.",
      },
      {
        step: "Step 03",
        title: "Checking Outstanding Amount",
        summary: "Obtaining an official up-to-date closure statement directly from the lender.",
        detail:
          "Contacting the original lender directly clarifies exact principal remaining, daily accrued interest up to the intended settlement date, and any applicable charges.",
      },
      {
        step: "Step 04",
        title: "Understanding Gold Valuation",
        summary: "Distinguishing pure metal value from non-gold weight and market rates.",
        detail:
          "Educational comparison of estimated net gold weight (after stone or lac deductions), expected karatage (such as 22K 916 or 18K 750), and prevailing daily bullion benchmarks helps determine whether residual value exists above the loan due.",
      },
      {
        step: "Step 05",
        title: "Reviewing Settlement Options",
        summary: "Weighing direct loan redemption vs permanent sale choices carefully.",
        detail:
          "Borrowers evaluate all alternatives calmly: repaying the lender directly via savings or family support to retain the jewellery, requesting lender renewal/part-payment, or entering an authorised third-party purchase arrangement that permanently transfers ownership.",
      },
      {
        step: "Step 06",
        title: "Completing Authorised Transactions",
        summary: "Executing lender closure and packet verification in the borrower's presence.",
        detail:
          "In standard industry practice, the borrower personally attends the lending branch to authorise loan closure, inspect the sealed ornament packet upon release, and verify physical weights and purity transparently.",
      },
      {
        step: "Step 07",
        title: "Receiving Transaction Documentation",
        summary: "Collecting formal loan closure receipts and itemised assessment records.",
        detail:
          "The process concludes with official lender closure acknowledgement (No Dues Certificate / release slip) and clear written receipts recording every weight, purity grade, deduction, and financial figure.",
      },
    ],
  },
  contact: {
    seoTitle: "Contact Us | General Informational Enquiries | VK GOLD",
    seoDescription:
      "General informational contact details and establishment status notice for VK GOLD in Tamil Nadu, India.",
    heroEyebrow: "Contact & Establishment Status",
    heroTitle: "General Business Information",
    heroSubtitle:
      "Reach out strictly for general informational queries about our upcoming initiative in Tamil Nadu.",
    prominentNoticeTitle: "Informational Enquiries Only",
    prominentNoticeBody:
      "Currently accepting general informational enquiries only. Gold purchases, loan settlements and financial transactions are not available.",
    fields: {
      brandNameLabel: "Brand Name",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      statusLabel: "Establishment Status",
      statusValue: "Coming Soon – Currently Under Establishment",
      pendingVerification: "Will be published here once officially verified during setup.",
    },
    socialHeading: "Verified Public Profiles",
    governanceTitle: "What We Do Not Collect Online",
    governancePoints: [
      "No customer KYC, Aadhaar, or PAN card uploads.",
      "No bank account statements or gold loan pledge slips.",
      "No commercial loan enquiries, transaction bookings, or financial applications.",
    ],
  },
  privacy: {
    seoTitle: "Privacy Policy | VK GOLD Pre-Launch Informational Website",
    seoDescription:
      "Read VK GOLD's transparent Privacy Policy explaining website usage, browser storage for language preference, absence of commercial data collection, and contact rights.",
    heroEyebrow: "Governance & Privacy",
    heroTitle: "Privacy Policy",
    heroSubtitle:
      "An accurate, plain-language statement of how this strictly informational pre-launch website handles visitor privacy.",
    effectiveNote: "Status: Pre-Launch Informational Website · Last Reviewed: December 2026",
    sections: [
      {
        title: "1. Information Collected",
        body: [
          "This website operates strictly as a static, informational and educational resource for VK GOLD while the business is in its establishment stage. We do not provide user registration, login portals, financial application forms, document upload tools, or online payment gateways.",
          "Consequently, this website does not collect, store, or process personal financial records, Aadhaar numbers, PAN details, bank statements, or loan pledge receipts through any online form or database.",
        ],
      },
      {
        title: "2. General Communication",
        body: [
          "If verified general communication channels (such as an official email address or phone number) are published in the future and you voluntarily choose to contact us for general informational enquiries, any contact details you provide will be used solely to respond to that informational enquiry.",
          "Visitors are strongly advised never to transmit sensitive financial documents, loan pledge tickets, or personal identity documents over general informational messages.",
        ],
      },
      {
        title: "3. Website Usage & Technical Logs",
        body: [
          "Like standard static websites hosted on web infrastructure, routine server/CDN access logs (such as IP address, browser user-agent, requested URL path, and timestamp) may be processed temporarily by hosting infrastructure for security, reliability, and performance diagnostics.",
          "We do not run invasive behavioural profiling, third-party ad retargeting pixels, or commercial analytics trackers that sell visitor data.",
        ],
      },
      {
        title: "4. Cookies & Local Browser Storage",
        body: [
          "This website does not set advertising, marketing, or cross-site tracking cookies.",
          "To preserve your chosen reading language (English or Tamil) when navigating or revisiting the site, the application may store a simple technical preference key (e.g., preferred locale) locally in your browser's storage. You can clear this anytime via your browser settings.",
        ],
      },
      {
        title: "5. Data Protection Practices",
        body: [
          "Because no commercial operations, customer onboarding, or backend databases are active on this pre-launch website, personal customer datasets are neither accumulated nor shared with third-party marketers or financial intermediaries.",
          "Prior to any future commercial launch after obtaining statutory registrations and licences, this Privacy Policy will be formally updated in accordance with applicable Indian data protection legislation (including the Digital Personal Data Protection Act).",
        ],
      },
      {
        title: "6. Third-Party Links",
        body: [
          "Educational guides may reference external public portals (such as the Reserve Bank of India or Bureau of Indian Standards websites) for reader verification. VK GOLD is not responsible for the privacy practices or content of independent external websites.",
        ],
      },
      {
        title: "7. Contact Information",
        body: [
          "For general questions regarding this Privacy Policy, please refer to the verified general contact details listed on our Contact Us page.",
        ],
      },
    ],
  },
  terms: {
    seoTitle: "Terms and Conditions | VK GOLD Pre-Launch Informational Website",
    seoDescription:
      "Terms and Conditions governing access and educational use of the VK GOLD pre-launch informational website in Tamil Nadu, India.",
    heroEyebrow: "Legal & Usage Terms",
    heroTitle: "Terms and Conditions",
    heroSubtitle:
      "Clear terms explaining the educational scope, limitations, and pre-launch status of the VK GOLD website.",
    effectiveNote: "Status: Informational Portal · Jurisdiction: Tamil Nadu, India",
    sections: [
      {
        title: "1. Informational Purpose of the Website",
        body: [
          "VK GOLD is currently under establishment and has not yet obtained commercial business registrations, licences, or regulatory approvals. This website is published exclusively as a general public awareness and educational resource regarding gold purity, old gold valuation principles, and pledged gold release procedures.",
        ],
      },
      {
        title: "2. Website Usage Conditions",
        body: [
          "By accessing or browsing this website, you agree to use its content solely for lawful, personal, non-commercial informational reading. You may not scrape, misrepresent, alter, or use VK GOLD branding or materials in any misleading manner.",
        ],
      },
      {
        title: "3. Intellectual Property",
        body: [
          "All original text, layout designs, bilingual educational articles, graphics, and brand marks presented on this website are the intellectual property of VK GOLD unless stated otherwise. Brief personal educational reference is permitted with attribution, whereas commercial reproduction requires prior written permission.",
        ],
      },
      {
        title: "4. Content Accuracy",
        body: [
          "We strive to align our educational content with publicly available Indian regulatory frameworks (such as Bureau of Indian Standards hallmarking norms and Reserve Bank of India directions on gold collateral lending). However, regulations, bank policies, and tax rules evolve over time, and VK GOLD makes no warranty that every general summary reflects recent institutional policy updates.",
        ],
      },
      {
        title: "5. External Website Links",
        body: [
          "Any references or links to external official portals or public social profiles are provided solely for convenience and informational verification. Inclusion of a reference does not imply endorsement, partnership, or regulatory affiliation.",
        ],
      },
      {
        title: "6. General Limitations",
        body: [
          "To the fullest extent permitted by applicable law, VK GOLD shall not be liable for any direct, indirect, incidental, or consequential decision or loss arising from reliance on general educational summaries published on this website.",
        ],
      },
      {
        title: "7. No Financial Advice",
        body: [
          "Nothing on this website constitutes legal, tax, investment, credit, or financial advice. Visitors must independently verify loan balances, auction deadlines, purity standards, and contract terms directly with their respective banks, NBFCs, or qualified independent advisors.",
        ],
      },
      {
        title: "8. No Commercial Service Commitment",
        body: [
          "Publishing educational materials on this website does not constitute an offer, solicitation, quote, valuation guarantee, loan settlement commitment, or binding commercial promise. Commercial services will only be offered after formal establishment and acquisition of all applicable statutory permissions.",
        ],
      },
      {
        title: "9. Applicable Jurisdiction",
        body: [
          "These Terms and Conditions are governed by the laws of India, and any dispute relating strictly to the use of this informational website shall fall under the competent courts in Tamil Nadu, India.",
        ],
      },
    ],
  },
  disclaimer: {
    seoTitle: "Disclaimer | Pre-Launch Establishment Notice | VK GOLD",
    seoDescription:
      "Official pre-launch disclaimer confirming VK GOLD is under establishment, has not commenced commercial operations, and provides educational information only.",
    heroEyebrow: "Official Notice",
    heroTitle: "Disclaimer",
    heroSubtitle:
      "Mandatory public disclosure regarding VK GOLD's establishment stage and non-commercial website scope.",
    exactNoticeParagraphs: [
      "VK GOLD is currently under establishment and has not commenced commercial operations.",
      "The information provided on this website is intended solely for general educational and informational purposes.",
      "We do not currently provide gold purchasing, pledged gold release, money lending, loan settlement, investment, banking or other financial services.",
      "Commercial operations may commence only after completing applicable business registrations, licences and regulatory requirements.",
      "Visitors are advised to independently verify information and consult their respective banks, authorised financial institutions or qualified professionals before making financial decisions.",
    ],
    clarificationsTitle: "Key Reader Clarifications",
    clarifications: [
      "VK GOLD is in its pre-launch setup stage and makes no representation of regulatory licensing, statutory registration, or official government endorsement.",
      "No valuation percentage, settlement figure, market rate quote, or turnaround timeframe is offered or guaranteed on this website.",
      "Always contact your original bank, cooperative society, or NBFC directly before making decisions regarding active gold pledges or overdue accounts.",
    ],
  },
  notFound: {
    seoTitle: "Page Not Found (404) | VK GOLD",
    seoDescription: "The requested informational page could not be found on the VK GOLD educational portal.",
    code: "404",
    title: "Page Not Found",
    description:
      "The link you followed may have moved or is not part of our educational portal. Return to our homepage or browse our gold awareness guides below.",
    homeButton: "Return to Home",
    educationButton: "Explore Gold Education",
  },
} as const;
