/**
 * Institute of Retirement - Centralized Official Financial Constants & Tax Figures
 * Sources: IRS Notice 2024-80, Social Security Administration 2025 Fact Sheet, CMS Medicare 2025 IRMAA tables.
 * All figures are labeled with exact tax years and dates.
 */

export const TAX_YEAR_DATA = {
  taxYear: "2025",
  lastReviewedDate: "2025-01-15",
  citationSource: "IRS Notice 2024-80 / SSA 2025 COLA Release / CMS 2025 Medicare Bulletin",

  // 401(k), 403(b), 457(b) Limits
  contribution401k: {
    year: "2025",
    standardLimit: 23500, // IRS Notice 2024-80 ($23,000 in 2024)
    catchUpStandard: 7500, // Age 50+
    catchUpSpecialSecure2: 11250, // SECURE 2.0 special catch-up for ages 60, 61, 62, 63
    totalDefinedContributionLimit: 70000, // Employee + Employer combined
  },

  // IRA Limits (Traditional & Roth)
  ira: {
    year: "2025",
    standardLimit: 7000,
    catchUpLimit: 1000, // Age 50+

    // Roth IRA Income Phase-outs (MAGI)
    rothPhaseOut: {
      single: { start: 150000, end: 165000 },
      marriedFilingJointly: { start: 236000, end: 246000 },
    },

    // Traditional IRA Deductibility Phase-outs (if covered by workplace plan)
    traditionalDeductionPhaseOut: {
      single: { start: 79000, end: 89000 },
      mfjSpouseCovered: { start: 126000, end: 146000 },
      mfjSpouseNotCovered: { start: 236000, end: 246000 },
    }
  },

  // Health Savings Account (HSA) Limits
  hsa: {
    year: "2025",
    individualLimit: 4300,
    familyLimit: 8550,
    catchUpLimitAge55: 1000,
  },

  // Social Security Figures
  socialSecurity: {
    year: "2025",
    colaPercentage: 2.5, // 2025 COLA increase
    maxWageBase: 176100, // Social Security payroll tax cap ($168,600 in 2024)
    fullRetirementAge: {
      born1960AndLater: "67 years",
    },
    delayedRetirementCreditPerYear: 0.08, // 8% simple interest per year from FRA to 70
    earlyRetirementReductionAge62: 0.30, // 30% reduction at age 62 if FRA is 67
    maxMonthlyBenefitAt70: 5108, // Maximum theoretical benefit at age 70 in 2025
    earningsTestLimitBeforeFRA: 23400, // $1 deducted for every $2 over limit
    earningsTestLimitInFRAGraduationYear: 62160, // $1 deducted for every $3 over limit
  },

  // Medicare IRMAA Brackets (2025 Part B & Part D Surcharges based on 2023 MAGI)
  medicareIrmaa2025: {
    singleBrackets: [
      { magiMax: 106000, partBMonthly: 185.00, partDSurcharge: 0.00 },
      { magiMax: 133000, partBMonthly: 259.00, partDSurcharge: 13.70 },
      { magiMax: 167000, partBMonthly: 370.00, partDSurcharge: 35.30 },
      { magiMax: 200000, partBMonthly: 481.00, partDSurcharge: 57.00 },
      { magiMax: 500000, partBMonthly: 592.00, partDSurcharge: 78.60 },
      { magiMax: Infinity, partBMonthly: 628.90, partDSurcharge: 85.80 }
    ],
    mfjBrackets: [
      { magiMax: 212000, partBMonthly: 185.00, partDSurcharge: 0.00 },
      { magiMax: 266000, partBMonthly: 259.00, partDSurcharge: 13.70 },
      { magiMax: 334000, partBMonthly: 370.00, partDSurcharge: 35.30 },
      { magiMax: 400000, partBMonthly: 481.00, partDSurcharge: 57.00 },
      { magiMax: 750000, partBMonthly: 592.00, partDSurcharge: 78.60 },
      { magiMax: Infinity, partBMonthly: 628.90, partDSurcharge: 85.80 }
    ]
  },

  // SECURE 2.0 RMD Age Timelines
  rmdAgeSchedule: {
    bornBefore1951: 72,
    born1951To1959: 73,
    born1960AndLater: 75,
    penaltyRateUnfulfilledRMD: 0.25, // Reduced to 15% if corrected within 2 years
  },

  // Standard Deductions 2025
  standardDeduction2025: {
    single: 15000,
    marriedFilingJointly: 30000,
    headOfHousehold: 22500,
    additional65OrBlindSingle: 2000,
    additional65OrBlindMarried: 1600,
  }
};

export const SITE_GOVERNANCE = {
  jurisdiction: "United States (Federal & 50 States)",
  advisorNetworkType: "Independent SEC-Registered Investment Advisers (RIAs) & Fee-Only Fiduciaries",
  leadHandoffMechanism: "Direct API lead dispatch to vetted RIA match system; no automated broker calls, zero data resale.",
  mandatoryDisclosures: {
    educationalDisclaimer: "Institute of Retirement is an independent educational publisher and match platform. Content is provided solely for informational purposes and does not constitute individual tax, legal, or investment advice. Specific investment strategies or financial products mentioned are for illustrative comparison only.",
    fiduciaryNotice: "Advisors matched through our network are independent SEC or state-registered investment advisers bound by the fiduciary standard to act in your best interest.",
    reviewCycle: "All guide numbers and regulatory thresholds are reviewed monthly against official IRS, SSA, and CMS publications."
  }
};
