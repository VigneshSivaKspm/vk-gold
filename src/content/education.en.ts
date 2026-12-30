import type { EducationArticle } from "@/types";

export const educationContentEn = {
  seoTitle: "Gold Education Knowledge Centre | 12 Educational Articles | VK GOLD",
  seoDescription:
    "Explore 12 in-depth educational articles on gold purity, 916 BIS HUID hallmarking, gold price benchmarks, gold loan interest, RBI auction safeguards, weight deductions, and scam awareness.",
  heroEyebrow: "Knowledge Centre · 12 Guides",
  heroTitle: "Gold Education & Consumer Awareness",
  heroSubtitle:
    "Independent, plain-language articles grounded in Indian industry standards (BIS, RBI, IBJA) to help readers across Tamil Nadu make informed decisions.",
  searchPlaceholder: "Search articles by topic, e.g. 916, auction, XRF, interest...",
  allCategoryLabel: "All 12 Articles",
  categories: [
    { id: "all", label: "All 12 Articles" },
    { id: "purity", label: "Purity & Hallmarking" },
    { id: "valuation", label: "Valuation & Pricing" },
    { id: "pledged", label: "Pledged Gold & Auctions" },
    { id: "protection", label: "Consumer Protection" },
  ] as const,
  readArticleLabel: "Read Full Article",
  backToAllLabel: "Back to All 12 Articles",
  keyTakeawaysLabel: "Key Takeaways",
  checklistLabel: "Reader Verification Checklist",
  emptySearchText: "No articles matched your search phrase. Clear the search filter to browse all 12 educational articles.",
  clearSearchButton: "Show All Articles",
  nextArticleLabel: "Next Guide",
  previousArticleLabel: "Previous Guide",
  articles: [
    {
      slug: "understanding-gold-purity",
      number: "01",
      category: "purity",
      categoryLabel: "Purity & Hallmarking",
      title: "Understanding Gold Purity",
      summary:
        "Learn how karats and millesimal fineness measure pure gold content in jewellery, and why alloying metals are used in wearable ornaments.",
      readingTime: "4 min read",
      image: "/images/gold-purity-bangles.jpg",
      imageAlt: "22K South Indian gold bangles and chain beside a brass jeweller's loupe on cream silk",
      keyTakeaways: [
        "Gold purity is expressed on a 24-part karat scale or parts-per-thousand fineness scale under BIS IS 1417.",
        "24K is near-pure elemental gold, whereas 22K (916) and 18K (750) blend gold with silver, copper, or zinc for durability.",
        "Only the pure gold percentage in an alloy determines intrinsic metal value.",
      ],
      sections: [
        {
          heading: "Why Pure Gold Is Alloyed for Jewellery",
          paragraphs: [
            "Pure elemental gold (24 Karat) is naturally soft, malleable, and easily bent or scratched. While ideal for minting bullion bars and sovereign coins, pure gold cannot securely hold clasps, intricate South Indian nakshi carvings, or gemstone prongs during everyday wear.",
            "To provide structural resilience and shape retention, jewellers combine pure gold with carefully measured proportions of alloying metals such as copper, silver, or zinc. Copper tends to add tensile strength and warm reddish tones, while silver brightens yellow hues.",
          ],
        },
        {
          heading: "Karatage vs Millesimal Fineness",
          paragraphs: [
            "Two complementary systems describe gold purity in India. The traditional karat system divides the alloy into 24 equal parts: 22K means 22 parts pure gold and 2 parts alloy; 18K means 18 parts pure gold and 6 parts alloy.",
            "Under Bureau of Indian Standards (BIS) specification IS 1417, millesimal fineness expresses pure gold per 1,000 parts by weight — making percentages immediately clear:",
          ],
          bullets: [
            "24K (999 / 995): 99.9% or 99.5% pure gold — standard for bullion bars and coins.",
            "22K (916): 91.6% pure gold — standard for heritage South Indian ornaments and bangles.",
            "20K (833): 83.3% pure gold — approved BIS jewellery grade.",
            "18K (750): 75.0% pure gold — favoured for diamond and studded jewellery.",
            "14K (585): 58.5% pure gold — durable, lightweight contemporary jewellery.",
          ],
        },
      ],
      consumerChecklist: [
        "Confirm whether purity is stamped as both Karat and Fineness (e.g., 22K916).",
        "Remember that colour tone alone does not reliably indicate purity without formal assaying.",
        "Understand that non-hallmarked antique ornaments may contain lower-karat solder at joints.",
      ],
      sourcesNote: "Aligned with Bureau of Indian Standards (BIS) gold purity standard IS 1417.",
    },
    {
      slug: "what-is-916-hallmark-gold",
      number: "02",
      category: "purity",
      categoryLabel: "Purity & Hallmarking",
      title: "What is 916 Hallmark Gold?",
      summary:
        "Understand the exact meaning of 916 gold, the three-mark BIS HUID system, and how any buyer can verify an ornament using the official BIS Care App.",
      readingTime: "4 min read",
      image: "/images/tamil-heritage-gold.jpg",
      imageAlt: "Traditional Tamil Nadu 22K Manga Mala necklace and carved gold bangles on cream silk",
      keyTakeaways: [
        "916 stands for 916 parts of pure gold per 1,000 (91.6% purity, equivalent to 22K).",
        "Every BIS HUID hallmarked piece carries three laser-engraved marks: the BIS logo, purity grade, and a 6-character alphanumeric HUID.",
        "Consumers can verify any HUID code free of charge using the BIS Care App.",
      ],
      sections: [
        {
          heading: "The Meaning Behind '916'",
          paragraphs: [
            "Across Tamil Nadu and the rest of India, '916 gold' is widely synonymous with 22-karat jewellery. Dividing 22 by 24 gives 0.9166, meaning 91.6 grams of pure gold exist inside every 100 grams of 916 alloy.",
            "However, '916' stamped by itself by an uncertified shop is only an unverified claim unless accompanied by official Bureau of Indian Standards (BIS) hallmarking.",
          ],
        },
        {
          heading: "The 3-Mark BIS HUID System",
          paragraphs: [
            "To eliminate ambiguity and trace every certified ornament back to an accredited Assaying and Hallmarking Centre (AHC), BIS transitioned to the streamlined 3-mark HUID hallmarking standard:",
          ],
          bullets: [
            "1. BIS Standard Mark: The official triangular Bureau of Indian Standards emblem.",
            "2. Purity / Fineness Grade: Explicitly engraved karatage and fineness, such as 22K916 or 18K750.",
            "3. 6-Digit Alphanumeric HUID: A unique Hallmark Unique Identification code (combining letters and numbers) laser-etched onto each individual piece.",
          ],
        },
        {
          heading: "How to Verify HUID Independently",
          paragraphs: [
            "Anyone holding a piece of hallmarked jewellery can install the official BIS Care mobile application (available on Android and iOS), choose 'Verify HUID', and enter the 6-character code.",
            "The app retrieves registered details from the BIS database, displaying the purity grade, article category, Assaying and Hallmarking Centre details, and date of hallmarking.",
          ],
        },
      ],
      consumerChecklist: [
        "Use a magnifying loupe to read the tiny laser-etched 6-character HUID cleanly.",
        "Cross-check the article type shown in the BIS Care App against the physical ornament.",
        "Keep purchase bills showing HUID numbers recorded for future reference.",
      ],
      sourcesNote: "Verified against Bureau of Indian Standards (BIS) mandatory HUID hallmarking guidelines.",
    },
    {
      slug: "difference-between-22k-and-24k-gold",
      number: "03",
      category: "purity",
      categoryLabel: "Purity & Hallmarking",
      title: "Difference Between 22K and 24K Gold",
      summary:
        "Compare physical softness, colour, everyday durability, hallmark codes, and valuation differences between 24K pure bullion and 22K jewellery.",
      readingTime: "4 min read",
      image: "/images/hero-south-indian-gold.jpg",
      imageAlt: "Traditional South Indian 22K Kasu Mala necklace, bangles, and jhumkas on dark navy velvet",
      keyTakeaways: [
        "24K gold is 99.9% (999) or 99.5% (995) pure elemental gold suited for coins and bars.",
        "22K gold (916) contains 91.6% pure gold plus 8.4% strengthening metals suited for jewellery.",
        "22K ornaments are valued proportionally at 91.6% of the pure 24K metal rate on net gold weight.",
      ],
      sections: [
        {
          heading: "Composition and Structural Strength",
          paragraphs: [
            "The fundamental difference between 24K and 22K gold lies in alloying. Twenty-four karat gold contains virtually no added metals, giving it maximum purity (999 or 995 parts per thousand) along with noticeable softness — heavy 24K bracelets or prongs would deform easily under everyday friction.",
            "By alloying 91.6% pure gold with 8.4% copper, silver, or zinc, 22K gold gains sufficient rigidity to support detailed Tamil Nadu temple motifs, clasps, screw-backs, and bangles across decades of wear.",
          ],
        },
        {
          heading: "Visual Appearance and Resale Valuation",
          paragraphs: [
            "24K gold exhibits an intense bright-yellow metallic warmth, whereas 22K gold displays a rich, classic warm gold lustre suited to South Indian bridal aesthetics.",
            "When valuing 22K ornaments for resale or pledging, institutions never multiply net weight by the 24K rate directly. Instead, either the dedicated 22K per-gram rate is applied or the pure 24K rate is scaled by the tested purity fraction (0.916 for verified 22K).",
          ],
        },
      ],
      consumerChecklist: [
        "Check whether a quoted gold rate per gram refers to 24K (999) or 22K (916) before comparing figures.",
        "Avoid expecting 24K bullion prices for 22K jewellery — the remaining 8.4% is alloy metal.",
        "Keep bullion coins separate from alloyed jewellery when reviewing paperwork.",
      ],
      sourcesNote: "Based on BIS IS 1417 fineness standards and domestic Indian bullion conventions.",
    },
    {
      slug: "how-gold-prices-are-determined",
      number: "04",
      category: "valuation",
      categoryLabel: "Valuation & Pricing",
      title: "How Gold Prices Are Determined",
      summary:
        "Discover how global spot rates, USD-INR currency movements, customs duties, IBJA daily benchmarks, and GST shape retail gold prices in India.",
      readingTime: "5 min read",
      image: "/images/gold-valuation-weights.jpg",
      imageAlt: "22K gold chains and bangles beside calibrated brass jeweller weights on navy slate",
      keyTakeaways: [
        "Indian gold prices track international bullion rates converted into Indian Rupees per gram.",
        "The India Bullion and Jewellers Association (IBJA) publishes widely referenced AM and PM benchmark rates.",
        "Retail showroom invoices add making charges plus 3% GST on gold value and 5% GST on making charges.",
      ],
      sections: [
        {
          heading: "Global Benchmarks & Currency Conversion",
          paragraphs: [
            "India imports most of its gold supply, meaning domestic prices start with international spot prices (commonly quoted in US Dollars per troy ounce, where 1 troy ounce equals 31.1035 grams) across global bullion centres such as London and international commodity exchanges.",
            "Because global trades settle in US Dollars, any strengthening or weakening of the Indian Rupee against the Dollar immediately alters the landed Rupee price of gold even if international dollar rates stay steady.",
          ],
        },
        {
          heading: "Customs Duties & IBJA Domestic Benchmarks",
          paragraphs: [
            "After currency conversion, applicable Indian customs/import duties and domestic market liquidity factor into wholesale bullion pricing. Twice every working day (AM and PM sessions), the India Bullion and Jewellers Association (IBJA) polls physical bullion dealers, refiners, and major jewellers to publish benchmark rates for 999 (24K), 995, and 916 (22K) gold.",
            "Banks, NBFCs, and sovereign schemes widely reference IBJA benchmarks when assessing collateral or settlement values.",
          ],
        },
        {
          heading: "Why Showroom Prices Differ From Raw Bullion Rates",
          paragraphs: [
            "IBJA benchmarks exclude local GST and retail store margins. At a retail showroom in Tamil Nadu, a customer's final purchase invoice adds retail overheads, design making charges (flat or percentage), wastage, and GST: 3% GST on the gold value plus 5% GST on the making charges.",
          ],
        },
      ],
      consumerChecklist: [
        "Always note whether a headline gold price excludes GST and making charges.",
        "Verify whether a lender or evaluator is quoting a 22K rate or a 24K benchmark.",
        "Distinguish retail purchase bills (which include GST and labour) from metal-only valuation rates.",
      ],
      sourcesNote: "Aligned with IBJA benchmark methodology and Indian GST rate structure (3% on gold, 5% on making charges).",
    },
    {
      slug: "understanding-gold-loan-interest",
      number: "05",
      category: "pledged",
      categoryLabel: "Pledged Gold & Auctions",
      title: "Understanding Gold Loan Interest",
      summary:
        "Learn how simple, monthly, bullet, and overdue interest structures accumulate on gold loans — and why regular interest servicing matters.",
      readingTime: "5 min read",
      image: "/images/pledged-gold-case.jpg",
      imageAlt: "Traditional gold ornaments resting inside a dark navy presentation box beside a linen folder",
      keyTakeaways: [
        "Gold loan closures require paying outstanding principal plus exact interest accrued up to the settlement date.",
        "Monthly EMI, interest-only servicing, and bullet-repayment schemes carry very different total cost curves.",
        "Unpaid overdue interest or delayed renewals can significantly increase total repayment obligations.",
      ],
      sections: [
        {
          heading: "Common Repayment Structures",
          paragraphs: [
            "Unlike long-term home loans that follow fixed monthly amortisation schedules, gold loans across banks and NBFCs are offered under varied repayment structures. Some require regular monthly interest payments with principal cleared at maturity; others bundle principal and interest together in equated instalments or bullet repayments.",
            "Understanding which structure applies to your loan sanction letter helps avoid unpleasant surprises when requesting a foreclosure figure.",
          ],
        },
        {
          heading: "Simple Interest vs Compounding & Overdue Impact",
          paragraphs: [
            "When borrowers pay monthly interest on schedule, principal stays constant and interest remains predictable. However, under bullet schemes or missed payment cycles, unpaid interest accumulates over successive months and may trigger higher overdue interest slabs or compounding as specified in the loan contract.",
            "Even an initially modest interest rate can grow substantially if an account remains unserviced across multiple renewal cycles.",
          ],
        },
      ],
      consumerChecklist: [
        "Read the annualised percentage rate (APR) and compounding frequency in your sanction letter.",
        "Request an updated account statement directly from your lender before expiry dates.",
        "Check whether partial principal repayments are allowed to lower future interest accrual.",
      ],
      sourcesNote: "General banking literacy aligned with standard Indian gold loan disclosure practices.",
    },
    {
      slug: "what-happens-when-a-gold-loan-is-not-repaid",
      number: "06",
      category: "pledged",
      categoryLabel: "Pledged Gold & Auctions",
      title: "What Happens When a Gold Loan Is Not Repaid?",
      summary:
        "A clear, factual timeline of reminder notices, overdue escalation, restructuring talks, and eventual auction safeguards when a gold loan defaults.",
      readingTime: "5 min read",
      image: "/images/pledged-gold-case.jpg",
      imageAlt: "Navy velvet gold presentation box with linen loan documentation folio",
      keyTakeaways: [
        "Defaulting first triggers reminders, overdue interest accrual, and formal written warning notices.",
        "Lenders must provide clear advance written notice before initiating any collateral auction.",
        "Communicating early with your original lender often preserves options before auction proceedings begin.",
      ],
      sections: [
        {
          heading: "Stage 1: Overdue Status and Written Reminders",
          paragraphs: [
            "When a gold loan crosses its scheduled maturity or monthly interest due date without payment, the account enters overdue status. Regulated lenders begin sending SMS alerts, phone reminders, and formal overdue notices detailing pending dues.",
            "During this window, interest continues accruing daily, and applicable contractual overdue charges may be added.",
          ],
        },
        {
          heading: "Stage 2: Formal Auction Intimation",
          paragraphs: [
            "If dues remain unresolved despite reminders, the lender issues a formal written notice informing the borrower (or legal heirs) that the pledged gold will be scheduled for public auction unless settled within the stipulated notice window.",
            "Under Reserve Bank of India (RBI) directions, regulated lenders must follow transparent notice and reserve-price rules rather than privately seizing or selling jewellery without notice.",
          ],
        },
        {
          heading: "Why Proactive Contact With the Lender Helps",
          paragraphs: [
            "Waiting until after an auction notice arrives limits choices. Speaking directly with the branch manager early allows borrowers to verify exact closure balances, request eligible renewal or part-payment schedules, or plan orderly personal funding.",
          ],
        },
      ],
      consumerChecklist: [
        "Keep your mobile number and postal address updated with your bank or NBFC so notices never go missed.",
        "Do not ignore registered-post letters or formal lender reminders.",
        "Request a written copy of exact foreclosure dues whenever planning closure.",
      ],
      sourcesNote: "Reflects Reserve Bank of India (Lending Against Gold and Silver Collateral) Directions, 2025.",
    },
    {
      slug: "understanding-gold-auctions",
      number: "07",
      category: "pledged",
      categoryLabel: "Pledged Gold & Auctions",
      title: "Understanding Gold Auctions",
      summary:
        "Examine RBI safeguards governing gold collateral auctions — advance notices, public advertisements, minimum reserve prices, and surplus refunds.",
      readingTime: "5 min read",
      image: "/images/tamil-heritage-gold.jpg",
      imageAlt: "South Indian heirloom gold necklaces and bangles displayed on cream silk",
      keyTakeaways: [
        "RBI guidelines mandate advance written notice and newspaper advertisements (regional + national) for public gold auctions.",
        "The initial reserve price cannot be below 90% of current collateral value (or 85% only after two failed auction attempts).",
        "Any surplus proceeds above total outstanding dues and auction expenses must be refunded to the borrower.",
      ],
      sections: [
        {
          heading: "Regulatory Transparency & Public Notice",
          paragraphs: [
            "Gold auctions conducted by commercial banks, cooperative banks, and NBFCs in India are governed by Reserve Bank of India (RBI) directions designed to prevent distress undervaluation of household ornaments.",
            "Before auctioning pledged items, lenders must provide written advance notice to the borrower and advertise public auctions in at least two newspapers — one regional-language daily and one national newspaper. Typically, initial auctions take place within the local district where the lending branch operates, and the lender and its related parties are prohibited from bidding.",
          ],
        },
        {
          heading: "Reserve Price Protection & Auction Surplus",
          paragraphs: [
            "To guard against artificially low bids, RBI directions mandate that the declared reserve price for auctioned gold must be at least 90% of current market value (derived from accepted bullion benchmarks). Only if an auction fails twice consecutively may the reserve price be lowered to not less than 85%.",
            "Once auction proceeds clear the outstanding principal, accrued interest, and legitimate auction expenses, any remaining surplus belongs strictly to the borrower or legal heirs and must be refunded promptly (mandated within 7 working days of receipt of full proceeds) alongside an itemised accounting statement.",
          ],
        },
      ],
      consumerChecklist: [
        "Remember you retain the legal right to repay dues right up until the auction actually closes.",
        "If an auction occurs, request the final accounting sheet showing auction sale price, dues deducted, and any surplus due back to you.",
        "Seek independent guidance or banking ombudsman escalation if statutory auction notice rules were bypassed.",
      ],
      sourcesNote: "Grounded in Reserve Bank of India (Lending Against Gold and Silver Collateral) Directions, 2025.",
    },
    {
      slug: "how-old-gold-is-valued",
      number: "08",
      category: "valuation",
      categoryLabel: "Valuation & Pricing",
      title: "How Old Gold Is Valued",
      summary:
        "A breakdown of how net weight, non-destructive XRF purity testing, benchmark rates, and refining assumptions determine old gold value.",
      readingTime: "5 min read",
      image: "/images/gold-valuation-weights.jpg",
      imageAlt: "Gold chains and bangles beside calibrated brass jeweller balance weights",
      keyTakeaways: [
        "Old gold valuation focuses exclusively on recoverable pure gold weight — not original showroom design cost.",
        "Step sequence: visual inspection, gross weighing, non-gold deductions, purity testing, and benchmark multiplication.",
        "Always insist on seeing every deduction and purity reading written clearly on paper.",
      ],
      sections: [
        {
          heading: "Step-by-Step Assessment Logic",
          paragraphs: [
            "Whether exchanging ornaments at a jeweller or evaluating pre-owned bullion in the open market, metal valuation relies on three measurable numbers: net weight in grams, tested fineness percentage, and the prevailing benchmark gold rate.",
            "For example, if an ornament has a verified net gold weight of 20.00 grams (after deducting stones or wax) and tests cleanly at 91.6% purity (22K), the equivalent pure gold weight is 18.32 grams (20.00 × 0.916). Multiplying pure weight by the benchmark rate — or net weight by the corresponding 22K rate — produces the gross metal value before any disclosed transaction or refining deductions.",
          ],
        },
        {
          heading: "XRF Testing vs Touchstone vs Fire Assay",
          paragraphs: [
            "Modern non-destructive X-ray fluorescence (XRF) analysers scan metallic rays across the surface to estimate alloy composition within seconds without damaging the ornament. However, heavy plating or hidden solder requires care.",
            "Traditional touchstone and acid testing scratches a tiny mark onto stone and is more subjective, whereas destructive fire assay yields the highest laboratory precision only after melting the sample.",
          ],
        },
      ],
      consumerChecklist: [
        "Watch the ornament being weighed before and after any permitted stone removal.",
        "Ask for a printout or clear display reading of XRF test values across multiple spots on heavy pieces.",
        "Compare the final offer strictly on net cash or exchange value per gram rather than headline rate posters.",
      ],
      sourcesNote: "Standard Indian bullion & XRF assaying industry valuation methodology.",
    },
    {
      slug: "importance-of-gold-purchase-receipts",
      number: "09",
      category: "protection",
      categoryLabel: "Consumer Protection",
      title: "Importance of Gold Purchase Receipts",
      summary:
        "Why retaining original GST jeweller invoices, HUID records, and pledge receipts protects ownership verification, stone transparency, and tax history.",
      readingTime: "4 min read",
      image: "/images/pledged-gold-case.jpg",
      imageAlt: "Velvet jewellery case alongside cream linen documentation portfolio",
      keyTakeaways: [
        "Purchase invoices establish rightful acquisition history and original BIS hallmark/HUID specifications.",
        "Itemised bills record gross weight, net gold weight, and stone weight separately for future reference.",
        "Proper bills help satisfy KYC, insurance, and capital-gains documentation requirements.",
      ],
      sections: [
        {
          heading: "Proof of Lawful Ownership",
          paragraphs: [
            "When pledging jewellery at a bank or evaluating ornaments in the future, institutions take strict precautions to prevent handling stolen or disputed property. Having the original tax invoice showing the buyer's name, date, and ornament breakdown offers clear supporting evidence of lawful ownership.",
          ],
        },
        {
          heading: "Preserving Weight & HUID Evidence",
          paragraphs: [
            "Well-prepared GST jewellery bills record gross weight, stone weight, net weight, purity (such as 22K916), HUID alphanumeric codes, making charges, and GST breakdown (3% on metal, 5% on making charges). Keeping those numbers prevents uncertainty years later when stones, wax, or clasps are re-weighed.",
          ],
        },
      ],
      consumerChecklist: [
        "Scan and store digital copies of family jewellery invoices alongside physical bills.",
        "Confirm new invoices explicitly list HUID codes, stone weight, and net gold weight separately.",
        "Never discard loan closure slips or No Dues Certificates after redeeming pledged ornaments.",
      ],
      sourcesNote: "Aligned with standard Indian GST jewellery billing rules and banking KYC compliance.",
    },
    {
      slug: "understanding-gold-weight-deductions",
      number: "10",
      category: "valuation",
      categoryLabel: "Valuation & Pricing",
      title: "Understanding Gold Weight Deductions",
      summary:
        "Understand why Kemp stones, Kundan work, wax/lac cores, pearls, and dirt must be separated from gold weight — and how transparent deductions work.",
      readingTime: "4 min read",
      image: "/images/gold-purity-bangles.jpg",
      imageAlt: "Intricate carved South Indian gold bangles and jhumkas beside a brass loupe",
      keyTakeaways: [
        "Non-gold inclusions — gemstones, beads, enamel, thread, and lac filling — are never weighed as gold metal.",
        "Hollow traditional bangles or harams sometimes contain shellac/wax cores to maintain shape.",
        "Ask for stones to be returned or weighed explicitly so deductions are transparent and verifiable.",
      ],
      sections: [
        {
          heading: "Common Non-Gold Components in Tamil Nadu Jewellery",
          paragraphs: [
            "Heritage South Indian jewellery often celebrates artistry through Kemp stones, uncut diamonds/polki, pearls, coral, glass beads, colourful meenakari enamel, and silk/cotton cord fasteners (dori). While treasured visually, none of these materials contain gold.",
            "In addition, certain traditional hollow gold ornaments (such as classic broad bangles or large pendant shells) contain internal lac or wax support (arrakku) inserted during craftsmanship to stop thin gold sheets from denting.",
          ],
        },
        {
          heading: "Transparent vs Arbitrary Deductions",
          paragraphs: [
            "Under fair valuation standards, non-gold elements are either carefully separated (or calculated against known stone carat/gram records from the original purchase bill) so you see exact Gross Weight minus Deductions = Net Gold Weight.",
            "Arbitrary lump-sum percentage cuts without explaining actual stone or lac weight are a red flag consumers should question immediately.",
          ],
        },
      ],
      consumerChecklist: [
        "Check your original purchase invoice to see if stone weights were documented separately at purchase.",
        "Verify calibrated scale accuracy (check that empty scale reads 0.000 g).",
        "Confirm whether non-gold stones removed during evaluation will be returned to you.",
      ],
      sourcesNote: "Reflects Indian jewellery manufacturing & fair weight measurement practices.",
    },
    {
      slug: "how-to-avoid-gold-buying-scams",
      number: "11",
      category: "protection",
      categoryLabel: "Consumer Protection",
      title: "How to Avoid Gold Buying Scams",
      summary:
        "Recognise common red flags — unverified rate promises, tampered scales, opaque deductions, and blank pledge forms — to protect your family gold.",
      readingTime: "5 min read",
      image: "/images/gold-purity-bangles.jpg",
      imageAlt: "22K gold jewellery resting on cream linen beside a precision brass loupe",
      keyTakeaways: [
        "Be wary of advertisements promising '100% full market rate with zero deductions' — legitimate testing and margins exist everywhere.",
        "Never sign blank authorisation papers or hand over original pledge slips to unverified intermediaries.",
        "Always witness weighing, HUID checks, and testing in person and insist on formal written documentation.",
      ],
      sections: [
        {
          heading: "Red Flags Every Consumer Should Spot Early",
          paragraphs: [
            "Urgency around household financial needs or pending bank auction deadlines can leave borrowers vulnerable to aggressive marketing tactics. Watch closely for promises of unrealistically high per-gram quotes above international bullion benchmarks, refusal to show digital scale readings clearly, or sudden unexplained Purity/Wastage drops only after jewellery has been damaged or melted.",
          ],
        },
        {
          heading: "Pledged Jewellery Authorisation Risks",
          paragraphs: [
            "With pledged gold, unscrupulous intermediaries may ask borrowers to hand over original bank receipts or sign undated/blank authorisation letters without disclosing exact loan closure balances, fee deductions, or final settlement terms in writing.",
            "Remember: commercial entities offering gold buying or loan-release transactions in India require valid registrations and transparent documentation — and borrowers always have the right to talk to their own bank first.",
          ],
        },
      ],
      consumerChecklist: [
        "Verify purity independently with the BIS Care App if your jewellery carries an HUID.",
        "Obtain a written breakdown of gross weight, deductions, net weight, purity, and net amount BEFORE agreeing to melt or release gold.",
        "Confirm any entity's official registration and physical documentation before sharing KYC or pledge receipts.",
      ],
      sourcesNote: "Consumer protection guidance informed by BIS hallmarking and RBI borrower safeguard norms.",
    },
    {
      slug: "selling-gold-vs-redeeming-pledged-gold",
      number: "12",
      category: "pledged",
      categoryLabel: "Pledged Gold & Auctions",
      title: "Selling Gold vs Redeeming Pledged Gold",
      summary:
        "Understand the crucial difference between closing a gold loan to bring ornaments home vs permanently transferring ownership through a sale.",
      readingTime: "4 min read",
      image: "/images/tamil-heritage-gold.jpg",
      imageAlt: "Traditional Tamil Nadu heirloom gold necklace, bangles, and jhumkas on silk",
      keyTakeaways: [
        "Redeeming a pledged gold loan closes your debt and keeps your family jewellery in your ownership.",
        "Selling jewellery permanently transfers ownership and cannot be undone once settled.",
        "Always explore direct bank renewal, part-payment, or family repayment options before deciding to sell heirlooms.",
      ],
      sections: [
        {
          heading: "Two Very Different Paths for Your Family Gold",
          paragraphs: [
            "Many borrowers facing mounting loan interest hear the phrases 'pledged gold release' and 'gold selling' used interchangeably. In reality, they produce completely opposite long-term outcomes for your family.",
            "Redeeming a pledged gold loan means paying back principal, accrued interest, and valid bank charges so the lender lifts its lien and returns your exact ornaments home. You regain full possession of your heirlooms.",
          ],
        },
        {
          heading: "When Ownership Transfers Permanently",
          paragraphs: [
            "Selling gold — whether pre-owned ornaments at home or jewellery formally released after an authorised loan closure — means permanently transferring legal ownership to a buyer in exchange for settlement funds. Once sold, sentimentally precious bridal mangalsutras, bangles, or temple necklaces cannot be bought back at raw metal value without paying future retail making charges and GST.",
            "Before considering any sale of pledged ornaments, verify your exact loan closure amount with your original bank, evaluate whether partial repayment or family assistance lets you keep the jewellery, and understand every deduction in writing.",
          ],
        },
      ],
      consumerChecklist: [
        "Ask your bank directly about part-payment, tenure extension, or direct personal closure options first.",
        "Consider sentimental and replacement cost (making charges + 3% GST) before selling family heirlooms.",
        "Ensure you receive official lender No Dues closure confirmation regardless of which lawful option you choose.",
      ],
      sourcesNote: "Educational guidance highlighting ownership principles under Indian lending and property norms.",
    },
  ] satisfies EducationArticle[],
} as const;
