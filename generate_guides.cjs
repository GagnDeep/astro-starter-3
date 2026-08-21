const fs = require('fs');
const path = require('path');

const guides = [
  {
    slug: 'backdoor-roth-ira-guide',
    title: 'Backdoor & Mega-Backdoor Roth IRA Master Rules & Pro-Rata Pitfalls',
    category: 'Roth Strategies',
    lastReviewed: '2025-01-15',
    questionAnswered: 'A Backdoor Roth IRA allows high earners exceeding direct income limits ($150k Single / $236k MFJ in 2025) to make non-deductible Traditional IRA contributions and convert them to a Roth. The Pro-Rata Rule aggregates all pre-tax IRAs on Form 8606, requiring careful handling.',
    faqs: [
      { question: 'What is the aggregate IRA Pro-Rata Rule?', answer: 'IRS Code Section 408(d)(2) dictates that when you convert IRA funds, the IRS views all your Traditional, SEP, and SIMPLE IRAs as a single pool. You cannot convert only non-deductible basis tax-free if you hold pre-tax IRA balances.' },
      { question: 'How can I eliminate the Pro-Rata Rule tax trap?', answer: 'Roll over existing pre-tax IRA balances into an active employer 401(k) or 403(b) plan before December 31st of the conversion year, leaving zero pre-tax traditional IRA balances.' }
    ],
    mistakes: [
      { title: 'Leaving Pre-Tax IRA Balances on December 31', pitfall: 'Executing a conversion expecting zero tax, while holding $100,000 in a Rollover IRA.', solution: 'Execute a reverse rollover of pre-tax IRA balances into an active workplace 401(k) plan.' },
      { title: 'Failing to File Form 8606', pitfall: 'Omitting Form 8606 on your federal tax return.', solution: 'Report non-deductible basis explicitly on Part I of Form 8606 to establish non-taxable basis.' }
    ],
    content: `
      <h2>2025 Direct Income Caps & The Backdoor Workaround</h2>
      <p>For Tax Year 2025 under IRS Notice 2024-80, direct Roth IRA contributions begin phasing out at MAGI of $150,000 for single filers and $236,000 for married couples filing jointly. The Backdoor Roth technique circumvents these income caps through a two-step process: contributing up to $7,000 ($8,000 if 50+) as a non-deductible Traditional IRA contribution, then executing a Roth conversion.</p>

      <h2>Form 8606 Mechanics & Pro-Rata Formula</h2>
      <p>When executing a conversion, the IRS calculates the tax-free percentage based on your total pre-tax IRA balances across all Traditional, SEP, and SIMPLE IRAs as of December 31st of the calendar year:</p>
      <blockquote class="not-prose my-4 p-4 bg-slate-100 rounded border-l-4 border-emerald-800 text-xs font-mono">
        Tax-Free Ratio = Total Non-Deductible Basis / Total Balance of All Non-Roth IRAs
      </blockquote>
    `
  },
  {
    slug: 'social-security-spousal-survivor-benefits',
    title: 'Social Security Spousal, Survivor & Restricted Application Rules',
    category: 'Social Security',
    lastReviewed: '2025-01-15',
    questionAnswered: 'Spousal benefits allow a husband or wife to receive up to 50% of their spouse\'s Full Retirement Age (FRA) Primary Insurance Amount (PIA). Survivor benefits allow a widowed spouse to step into 100% of the deceased spouse\'s actual benefit check.',
    faqs: [
      { question: 'Can I collect a spousal benefit while letting my own benefit grow?', answer: 'Under the Bipartisan Budget Act of 2015, deeming rules apply to anyone born after January 2, 1954. Filing for spousal benefits automatically deems you to have filed for your own retirement benefit.' },
      { question: 'What is the maximum spousal benefit percentage at FRA?', answer: 'At Full Retirement Age (age 67 for born 1960+), the maximum spousal benefit is exactly 50% of the primary earner\'s PIA. Spousal benefits do not earn Delayed Retirement Credits past FRA.' }
    ],
    mistakes: [
      { title: 'Assuming Spousal Benefits Increase Past FRA', pitfall: 'Delaying spousal benefit claims to age 70 expecting an 8% annual credit.', solution: 'Claim spousal benefits immediately upon reaching Full Retirement Age (FRA).' },
      { title: 'Higher Earner Claiming Early at 62', pitfall: 'Permanently reducing the maximum survivor benefit baseline available to the surviving spouse.', solution: 'Higher earner delays until age 70 to lock in the 124% benefit cap for the survivor.' }
    ],
    content: `
      <h2>Spousal Benefit Mechanics & Earnings Test (2025)</h2>
      <p>To qualify for spousal benefits, the primary worker must have already filed for their own retirement benefits. The maximum spousal payout is capped at 50% of the primary worker's PIA. If claimed prior to FRA, the spousal payout is reduced to as low as 32.5% at age 62.</p>
    `
  },
  {
    slug: 'medicare-irmaa-brackets-tax-strategies',
    title: 'Medicare IRMAA Brackets 2025: Surcharge Avoidance & Tax Planning',
    category: 'Medicare Tax',
    lastReviewed: '2025-01-15',
    questionAnswered: 'Income-Related Monthly Adjustment Amount (IRMAA) is a mandatory surcharge added to Medicare Part B and Part D premiums for higher-income beneficiaries based on Modified Adjusted Gross Income (MAGI) from two years prior.',
    faqs: [
      { question: 'What is the 2-year lookback rule for IRMAA?', answer: 'Medicare premiums for 2025 are determined using MAGI reported on your 2023 federal income tax return.' },
      { question: 'Can I appeal an IRMAA surcharge if my income drops after retirement?', answer: 'Yes. File Form SSA-44 citing a Life-Changing Event (such as work stoppage, reduction, divorce, or loss of income-producing property) to request calculation based on current estimated income.' }
    ],
    mistakes: [
      { title: 'Triggering an IRMAA Cliff by $1', pitfall: 'Crossing a MAGI threshold by a single dollar subjects the entire annual premium to the next surcharge tier.', solution: 'Monitor MAGI closely near thresholds ($212,000 MFJ / $106,000 Single in 2025) and use QCDs or municipal bond management to stay under.' },
      { title: 'Forgetting Municipal Bond Interest in IRMAA MAGI', pitfall: 'Excluding tax-exempt municipal bond interest from IRMAA calculations.', solution: 'IRMAA MAGI explicitly adds tax-exempt interest back to AGI.' }
    ],
    content: `
      <h2>2025 IRMAA Bracket Thresholds</h2>
      <p>In 2025, standard Medicare Part B monthly premiums are $185.00. High earners pay an additional monthly surcharge ranging from +$74.00 to +$443.90 per person.</p>
    `
  },
  {
    slug: 'secure-2-rmd-rules-age-73-75',
    title: 'SECURE 2.0 RMD Age Timelines (73 to 75), Penalties & QCD Rules',
    category: 'RMD Planning',
    lastReviewed: '2025-01-15',
    questionAnswered: 'The SECURE 2.0 Act adjusted Required Minimum Distribution (RMD) ages to age 73 for those turning 72 after 2022, and age 75 for those born in 1960 or later. Missed RMD penalties dropped from 50% to 25% (and 15% if corrected timely).',
    faqs: [
      { question: 'What is the RMD start age for my birth year?', answer: 'Born before 1951: age 70.5 or 72. Born 1951-1959: age 73. Born 1960 or later: age 75.' },
      { question: 'How much can I donate via Qualified Charitable Distributions (QCDs)?', answer: 'For 2025, individuals aged 70.5 or older can donate up to $108,000 directly from an IRA to a qualified charity tax-free, satisfying RMD requirements.' }
    ],
    mistakes: [
      { title: 'Waiting Until Age 73 to Plan RMD Distributions', pitfall: 'Surprise massive RMDs forced into high tax brackets alongside Social Security.', solution: 'Execute partial Roth conversions between retirement age and age 73 to reduce pre-tax IRA balances.' },
      { title: 'Taking a QCD from a Roth IRA', pitfall: 'Donating tax-free Roth assets instead of pre-tax IRA assets.', solution: 'Always execute QCDs exclusively from Traditional or Rollover IRAs.' }
    ],
    content: `
      <h2>SECURE 2.0 Statutory Timeline Summary</h2>
      <p>Under SECURE 2.0, RMD mandates start at age 73 or 75 depending on your birth year. The penalty for failing to take a full RMD is reduced to 25% (down from 50%), with a further reduction to 15% if corrected within the 2-year correction window on Form 5329.</p>
    `
  },
  {
    slug: 'hsa-triple-tax-advantage-retirement',
    title: 'HSA Triple-Tax Advantage: The Stealth IRA in Retirement',
    category: 'Healthcare & Savings',
    lastReviewed: '2025-01-15',
    questionAnswered: 'Health Savings Accounts (HSAs) offer triple tax advantages: tax-deductible contributions ($4,300 single / $8,550 family in 2025), tax-free growth, and tax-free withdrawals for qualified medical expenses.',
    faqs: [
      { question: 'What happens to HSA funds at age 65?', answer: 'After age 65, non-medical HSA withdrawals can be made penalty-free (subject to ordinary income tax), mimicking a Traditional IRA while medical withdrawals remain 100% tax-free.' },
      { question: 'Can I contribute to an HSA while enrolled in Medicare?', answer: 'No. Once enrolled in any part of Medicare (including Part A), your HSA contribution limit drops to $0.' }
    ],
    mistakes: [
      { title: 'Paying Out-of-Pocket Medical Costs with HSA Debit Card Immediately', pitfall: 'Spending HSA cash now instead of letting funds compound tax-free in equity index investments.', solution: 'Pay medical costs out of taxable cash, save itemized receipts, and reimburse yourself tax-free years or decades later.' },
      { title: 'Contributing to an HSA During Medicare Retroactive Period', pitfall: 'Enrolling in Medicare Part A past age 65 triggers up to 6 months of retroactive coverage, invalidating recent HSA contributions.', solution: 'Cease HSA contributions 6 months prior to applying for Medicare Part A if past age 65.' }
    ],
    content: `
      <h2>2025 HSA Statutory Contribution Limits</h2>
      <p>For Tax Year 2025 under IRS Notice 2024-80, HSA limit is $4,300 for single coverage and $8,550 for family coverage, plus a $1,000 catch-up for individuals age 55+.</p>
    `
  },
  {
    slug: 'sequence-of-returns-risk-guardrails',
    title: 'Sequence of Returns Risk: Dynamic Withdrawal Guardrails',
    category: 'Portfolio Decumulation',
    lastReviewed: '2025-01-15',
    questionAnswered: 'Sequence of Returns Risk is the risk that negative market returns in early retirement severely deplete portfolio principal when forced withdrawals are taken. Dynamic guardrails adjust spending dynamically to preserve capital.',
    faqs: [
      { question: 'How do Guyton-Klinger withdrawal guardrails work?', answer: 'If market drops push your current withdrawal rate 20% above your initial target rate, you reduce annual distributions by 10%. If market gains drop your withdrawal rate 20% below target, you increase distributions.' },
      { question: 'What is a cash cushion strategy?', answer: 'Holding 2 to 3 years of net living expenses in high-yield cash or short-term Treasuries prevents liquidating stocks during equity drawdowns.' }
    ],
    mistakes: [
      { title: 'Fixed 4% Withdrawals During a Bear Market', pitfall: 'Liquidating equities down 25% to fund living expenses.', solution: 'Draw spending from cash buffers and skip annual inflation raises during bear market years.' },
      { title: 'Over-allocating to Long-Term Bonds as "Safe Cash"', pitfall: 'Loss of principal in bond funds due to rising interest rates.', solution: 'Use short-duration Treasury bills or FDIC insured cash for short-term liquidity.' }
    ],
    content: `
      <h2>Understanding Sequence of Returns Risk</h2>
      <p>Two portfolios averaging the exact same 7% annual return over 30 years can yield vastly different results depending on whether negative return years occur in Year 1-3 vs Year 25-27.</p>
    `
  },
  {
    slug: 'pension-lump-sum-vs-annuity',
    title: 'Pension Lump Sum vs. Monthly Lifetime Annuity Decision Framework',
    category: 'Pensions',
    lastReviewed: '2025-01-15',
    questionAnswered: 'Evaluating a pension requires comparing a guaranteed lifetime monthly payout against taking a single lump-sum rollover into an IRA. Factors include corporate discount rates, PBGC protection limits, and inflation risks.',
    faqs: [
      { question: 'How do interest rates affect pension lump sum buyout offers?', answer: 'When interest rates rise, corporate pension lump-sum buyout amounts decrease. When interest rates fall, lump-sum values rise.' },
      { question: 'What is PBGC insurance protection?', answer: 'The Pension Benefit Guaranty Corporation insures single-employer private defined benefit pensions up to statutory annual caps if the company becomes insolvent.' }
    ],
    mistakes: [
      { title: 'Selecting Single-Life Annuity Without Spousal Consent Considerations', pitfall: 'Selecting max monthly payout that terminates upon retiree death, leaving the surviving spouse with zero income.', solution: 'Select Joint & 100% Survivor option or verify spousal protection.' },
      { title: 'Ignoring Pension Inflation Erosion', pitfall: 'Assuming a fixed $3,000/month pension maintains purchasing power over 25 years.', solution: 'Factor in 2.5% compounding annual inflation cutting real purchasing power in half over 25 years.' }
    ],
    content: `
      <h2>The Discount Rate Impact on Pension Lump Sums</h2>
      <p>Corporate pensions calculate lump sum offers using IRS segment interest rates. Higher prevailing interest rates lead to smaller lump sum distributions.</p>
    `
  },
  {
    slug: 'tax-efficient-drawdown-order',
    title: 'Tax-Efficient Asset Drawdown Order (Taxable, Deferred, Tax-Free)',
    category: 'Tax Strategy',
    lastReviewed: '2025-01-15',
    questionAnswered: 'The standard tax-efficient decumulation sequence draws from Taxable Brokerage accounts first, Tax-Deferred accounts (401k/IRA) second, and Tax-Free accounts (Roth IRA/HSA) last to maximize long-term wealth compounding.',
    faqs: [
      { question: 'Why draw from taxable accounts first?', answer: 'Taxable brokerage assets benefit from favorable long-term capital gains tax rates (0%, 15%, or 20%) and stepped-up basis at death.' },
      { question: 'What is proportional drawdown?', answer: 'Taking withdrawals proportionally across taxable, deferred, and Roth accounts each year to smooth marginal tax brackets across decades.' }
    ],
    mistakes: [
      { title: 'Draining Taxable Cash/Brokerage to $0 First', pitfall: 'Exhausting all taxable assets early leaves zero flexibility to manage future income spikes or IRMAA thresholds.', solution: 'Maintain a blend of taxable reserves alongside tactical IRA withdrawals.' },
      { title: 'Ignoring the 0% Long-Term Capital Gains Tax Bracket', pitfall: 'Failing to harvest capital gains when taxable income falls inside the 0% LTCG threshold ($96,700 MFJ in 2025).', solution: 'Harvest gains systematically up to the 0% cap.' }
    ],
    content: `
      <h2>The Three Bucket Decumulation Framework</h2>
      <p>Managing withdrawals across Taxable, Tax-Deferred, and Tax-Free buckets optimizes lifetime tax exposure and prevents sudden RMD bracket creep.</p>
    `
  },
  {
    slug: 'net-unrealized-appreciation-nua',
    title: 'Net Unrealized Appreciation (NUA) Strategy for Company Stock',
    category: 'Corporate Benefits',
    lastReviewed: '2025-01-15',
    questionAnswered: 'Net Unrealized Appreciation (NUA) allows distributed employer company stock from a 401(k) to be taxed at favorable long-term capital gains rates rather than higher ordinary income tax rates upon sale.',
    faqs: [
      { question: 'What qualifies for NUA treatment?', answer: 'You must distribute the entire 401(k) balance within a single tax year following a qualifying triggering event (separation from service, age 59.5, disability, or death).' },
      { question: 'What portion is taxed immediately upon distribution?', answer: 'You pay ordinary income tax immediately on the cost basis of the company stock, while the appreciation (NUA) is deferred until sold and taxed as long-term capital gains.' }
    ],
    mistakes: [
      { title: 'Rolling Company Stock directly into a Traditional IRA', pitfall: 'Executing a standard IRA rollover permanently destroys the NUA tax election capability.', solution: 'Transfer company stock in-kind directly to a taxable brokerage account.' },
      { title: 'Using NUA on Stock with Low Appreciation', pitfall: 'Triggering ordinary income tax on cost basis when appreciation is minimal.', solution: 'Apply NUA strictly to highly appreciated stock shares.' }
    ],
    content: `
      <h2>NUA Tax Differential Example</h2>
      <p>Comparing ordinary income rates (up to 37%) against long-term capital gains rates (up to 20% + 3.8% NIIT) reveals massive tax savings on highly appreciated employer stock.</p>
    `
  },
  {
    slug: '72t-sepp-early-retirement-withdrawals',
    title: 'IRS Rule 72(t) SEPP Early Retirement Income Stream Rules',
    category: 'Early Retirement',
    lastReviewed: '2025-01-15',
    questionAnswered: 'IRS Rule 72(t) Substantially Equal Periodic Payments (SEPP) allow penalty-free withdrawals from a Traditional IRA prior to age 59.5 under strict IRS amortization methods.',
    faqs: [
      { question: 'How long must 72(t) SEPP payments continue?', answer: 'Payments must continue for 5 full years or until reaching age 59.5, whichever period is longer.' },
      { question: 'What happens if I modify a 72(t) schedule early?', answer: 'Any unauthorized modification triggers a retroactive 10% penalty plus interest on all prior distributions.' }
    ],
    mistakes: [
      { title: 'Making an Extra Contribution or Withdrawal to the 72(t) IRA', pitfall: 'Adding $1 or taking $1 outside the schedule bust the entire 72(t) plan retroactively.', solution: 'Isolate the 72(t) balance in a dedicated IRA account and touch nothing else.' },
      { title: 'Miscalculating Interest Rate Cap', pitfall: 'Using an interest rate higher than 120% of the Applicable Federal Midterm Rate (AFR) or 5.0%.', solution: 'Verify official IRS AFR tables prior to setting amortization.' }
    ],
    content: `
      <h2>Calculating 72(t) Distribution Methods</h2>
      <p>The IRS permits three calculation methods: Required Minimum Distribution method, Amortization method, or Annuitization method.</p>
    `
  },
  {
    slug: 'long-term-care-planning-hybrid-annuities',
    title: 'Long-Term Care Cost Protection & Hybrid Annuity/Insurance Rules',
    category: 'Healthcare Risk',
    lastReviewed: '2025-01-15',
    questionAnswered: 'Hybrid Long-Term Care (LTC) annuities and life insurance policies combine asset growth with tax-free LTC benefit multipliers under Section 1035 tax-free exchange rules.',
    faqs: [
      { question: 'How does Section 1035 exchange benefit LTC planning?', answer: 'Section 1035 allows exchanging non-qualified annuity growth into a qualified hybrid LTC annuity, converting taxable annuity gains into tax-free LTC payouts.' },
      { question: 'What is the average cost of long-term care in 2025?', answer: 'In 2025, private room nursing home care averages over $108,000/year nationally, while home health aide care averages $65,000/year.' }
    ],
    mistakes: [
      { title: 'Relying on Medicare to Cover Extended Long-Term Care', pitfall: 'Believing Medicare pays for custodial long-term care beyond 100 days of skilled nursing.', solution: 'Medicare covers short-term rehab only; private assets, hybrid policies, or Medicaid fund extended custodial care.' },
      { title: 'Waiting Until Health Declines to Purchase Hybrid Coverage', pitfall: 'Incurring medical underwriting declination at age 72.', solution: 'Structure hybrid coverage between ages 50 and 65 while health status is strong.' }
    ],
    content: `
      <h2>Custodial Care Cost Realities in 2025</h2>
      <p>Planning for long-term care protects family wealth from catastrophic nursing home expenses.</p>
    `
  },
  {
    slug: 'state-tax-relocation-retirement-income',
    title: 'Tax-Friendly State Relocation & Tax Situs Principles',
    category: 'State Tax',
    lastReviewed: '2025-01-15',
    questionAnswered: 'State tax relocation involves establishing bona fide legal domicile in zero-income-tax states (such as Florida, Texas, Nevada, or Tennessee) while terminating tax residency in high-tax jurisdictions.',
    faqs: [
      { question: 'What is the 183-day rule for state residency?', answer: 'Most states apply a physical presence test where spending 183 days or more in the state creates statutory tax residency.' },
      { question: 'Can my former state tax my 401(k) or IRA distributions after I move?', answer: 'Under federal law (4 U.S.C. Section 114), states are prohibited from taxing qualified retirement plan distributions of former residents.' }
    ],
    mistakes: [
      { title: 'Maintaining Primary Homestead Exemption in Former State', pitfall: 'Failing to move primary domicile documentation, resulting in residency audit tax assessments by former state.', solution: 'Relinquish primary homestead exemptions, exchange driver\'s license, and register to vote in new state.' },
      { title: 'Assuming State Tax-Free Applies to Local Property and Sales Tax', pitfall: 'Overlooking high local property and sales taxes in zero-income-tax states.', solution: 'Model total tax burden including property, sales, and municipal assessments.' }
    ],
    content: `
      <h2>State Income Tax Rates & Federal Protections</h2>
      <p>Federal law protects 401(k), IRA, and pension income from source-state taxation once legal domicile is established in a new state.</p>
    `
  },
  {
    slug: 'inherited-ira-10-year-rule',
    title: 'Inherited IRA 10-Year Rule & Beneficiary Distribution Rules',
    category: 'Estate Planning',
    lastReviewed: '2025-01-15',
    questionAnswered: 'Under the SECURE Act, non-spouse beneficiaries inheriting an IRA after December 31, 2019 must withdraw the entire balance within 10 years. Final IRS regulations dictate annual RMDs during years 1–9 if the original owner died on or after their RMD required beginning date.',
    faqs: [
      { question: 'Who qualifies as an Eligible Designated Beneficiary (EDB)?', answer: 'Surviving spouses, minor children of the deceased (until age 21), disabled or chronically ill individuals, and beneficiaries not more than 10 years younger than the deceased.' },
      { question: 'Do Roth Inherited IRAs require annual withdrawals during the 10 years?', answer: 'No. Inherited Roth IRAs must be fully emptied by December 31 of the 10th year following death, but require zero annual withdrawals during years 1 through 9.' }
    ],
    mistakes: [
      { title: 'Taking Zero Withdrawals Until Year 10 on Pre-Tax Inherited IRAs', pitfall: 'Liquidating a $1M pre-tax IRA all in Year 10, pushing the beneficiary into the 37% top federal tax bracket.', solution: 'Smooth pre-tax distributions evenly across the 10-year period to optimize annual tax brackets.' },
      { title: 'Surviving Spouse Rolling Inherited IRA into Own Account Incorrectly', pitfall: 'Spouse under 59.5 rolling into own IRA and incurring 10% penalty on emergency withdrawals.', solution: 'Maintain as an Inherited IRA until age 59.5 to allow penalty-free access.' }
    ],
    content: `
      <h2>Final IRS Regulations on the 10-Year Rule</h2>
      <p>The IRS issued final regulations in 2024 confirming that if the deceased owner had already reached RMD age, non-spouse beneficiaries must take annual RMDs in years 1–9 in addition to fully clearing the account by year 10.</p>
    `
  },
  {
    slug: 'annuities-guide-fixed-indexed-multi-year',
    title: 'Fixed, Multi-Year (MYGA) & Fixed Index Annuities Decoded',
    category: 'Annuities',
    lastReviewed: '2025-01-15',
    questionAnswered: 'Annuities are insurance contracts offering guaranteed interest rates or lifetime income. Multi-Year Guaranteed Annuities (MYGAs) function like high-yield insurance CDs, while Fixed Index Annuities (FIAs) offer principal protection tied to equity index returns.',
    faqs: [
      { question: 'How do MYGAs compare to bank CDs?', answer: 'MYGAs offer fixed guaranteed yield over 3 to 7 years with tax-deferred interest accumulation, whereas CD interest is taxable annually.' },
      { question: 'What are surrender charges?', answer: 'Penalties assessed by insurance companies if you withdraw more than the annual free withdrawal limit (typically 10%) during the contract surrender period.' }
    ],
    mistakes: [
      { title: 'Purchasing Variable Annuities inside a Tax-Deferred IRA', pitfall: 'Paying high fee annuity contract expenses inside an IRA that is already tax-deferred.', solution: 'Use low-cost index funds inside IRAs; use MYGAs or FIAs for specific principal protection or lifetime income guarantees.' },
      { title: 'Ignoring Participation Caps and Spread Fees in Fixed Index Annuities', pitfall: 'Expecting full stock market returns without realizing caps limit upside to 6%–8%.', solution: 'Evaluate FIA contracts as bond substitutes with principal guarantees, not equity replacements.' }
    ],
    content: `
      <h2>Annuity Types & Fee Structures Comparison</h2>
      <p>Understanding the mathematical differences between MYGAs, FIAs, SPIAs, and DIAs ensures proper asset allocation without high commission traps.</p>
    `
  },
  {
    slug: 'fiduciary-advisor-vetting-checklist',
    title: 'How to Vet a Financial Advisor: Fiduciary Duty, Form ADV & Fee Models',
    category: 'Advisor Selection',
    lastReviewed: '2025-01-15',
    questionAnswered: 'A true fiduciary is legally obligated under the Investment Advisers Act of 1940 to act in your best interest at all times. Vetting requires checking SEC Form ADV Part 2A disclosures, fee structures (fee-only vs fee-based), and disciplinary history on FINRA BrokerCheck or SEC IAPD.',
    faqs: [
      { question: 'What is the difference between Fee-Only and Fee-Based advisers?', answer: 'Fee-Only advisers are compensated exclusively by client fees and receive zero commissions or third-party product kickbacks. Fee-Based advisers can collect both client fees and product sales commissions.' },
      { question: 'Where can I inspect an adviser\'s official SEC disclosures?', answer: 'Search the SEC Investment Adviser Public Disclosure (IAPD) database at adviserinfo.sec.gov to review Form ADV Part 2A brochures and Part 3 (Form CRS).' }
    ],
    mistakes: [
      { title: 'Confusing the Suitability Standard with the Fiduciary Duty', pitfall: 'Working with a broker bound only by suitability or Reg BI, allowing them to recommend higher-commission products.', solution: 'Insist on a signed written Fiduciary Oath and hire independent Fee-Only Registered Investment Advisers (RIAs).' },
      { title: 'Failing to Read Form ADV Part 2A Item 10 & 12', pitfall: 'Missing hidden conflicts of interest, custodian revenue sharing, or proprietary fund mandates.', solution: 'Inspect Item 10 (Other Financial Activities) and Item 12 (Brokerage Practices) on Form ADV Part 2A.' }
    ],
    content: `
      <h2>10-Point Fiduciary Vetting Checklist</h2>
      <p>Follow this 10-step protocol to verify advisor independence, fee transparency, and regulatory compliance before signing an agreement.</p>
    `
  }
];

guides.forEach((g) => {
  const filePath = path.join(__dirname, 'src/pages/guides', `${g.slug}.astro`);
  const code = `---
import Layout from "../../layouts/Layout.astro";
import ArticleHeader from "../../components/ui/ArticleHeader.astro";
import CommonMistakes from "../../components/ui/CommonMistakes.astro";
import FaqSection from "../../components/ui/FaqSection.astro";
import { LeadCaptureMatchForm } from "../../components/lead-capture/LeadCaptureMatchForm";

const faqs = ${JSON.stringify(g.faqs, null, 2)};
const mistakes = ${JSON.stringify(g.mistakes, null, 2)};
---

<Layout
  title="${g.title} | Institute of Retirement"
  description="${g.questionAnswered.replace(/"/g, "'")}"
  faqItems={faqs}
>
  <ArticleHeader
    title="${g.title}"
    questionAnswered="${g.questionAnswered.replace(/"/g, "'")}"
    category="${g.category}"
    lastReviewedDate="${g.lastReviewed}"
  />

  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10 font-sans">
    <article class="prose-editorial">
      ${g.content}
    </article>

    <CommonMistakes mistakes={mistakes} />

    <div class="my-10 p-6 bg-emerald-50/60 rounded-lg border border-emerald-200">
      <h3 class="font-serif text-base font-bold text-emerald-950 mb-3">Related Planning Guides & Tools</h3>
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-emerald-900">
        <li><a href="/guides/401k-contribution-limits-2025" class="hover:underline text-emerald-800">→ 2025 401(k) & SECURE 2.0 Limits</a></li>
        <li><a href="/calculators/retirement-income-withdrawal" class="hover:underline text-emerald-800">→ Safe Withdrawal Rate Simulator</a></li>
        <li><a href="/calculators/roth-conversion-tax-analyzer" class="hover:underline text-emerald-800">→ Roth Conversion Tax Bracket Analyzer</a></li>
        <li><a href="/guides/fiduciary-advisor-vetting-checklist" class="hover:underline text-emerald-800">→ Fiduciary Advisor Vetting Checklist</a></li>
      </ul>
    </div>

    <FaqSection faqs={faqs} />

    <div class="mt-12">
      <LeadCaptureMatchForm client:visible variant="card" />
    </div>
  </div>
</Layout>
`;
  fs.writeFileSync(filePath, code);
  console.log('Created guide:', filePath);
});
