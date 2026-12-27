/** What was checked before publishing, how sure it is, and where to read the original. */
export const CHECKED_ON = '27 December 2026';

export interface Rule {
  topic: string;
  text: string;
  sure: 'Official source' | 'Press or secondary source' | 'Verify in your contract';
  link?: { label: string; href: string };
}
export const RULES: Rule[] = [
  {
    topic: 'Defence Acquisition Procedure',
    text: 'DAP 2020 is the known final version. The Ministry released a draft DAP 2026 on 10 February 2026, which raises the indigenous content for the main category from 50% to 60%. No final notification was found.',
    sure: 'Press or secondary source',
    link: {
      label: 'Summary of the draft (Mondaq)',
      href: 'https://www.mondaq.com/india/government-contracts-procurement-ppp/1784298/ministry-of-defence-releases-draft-defence-acquisition-procedure-2026',
    },
  },
  {
    topic: 'Defence Procurement Manual 2025',
    text: 'Applies to tenders issued after 1 November 2025. For indigenisation: no LD in the development phase, later 0.1% per week, normally up to 5%, and 10% for very long delays. Other purchases: 0.5% per week.',
    sure: 'Press or secondary source',
    link: {
      label: 'Press Information Bureau',
      href: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2181894',
    },
  },
  {
    topic: 'DRDO Procurement Manual 2025',
    text: 'The current manual has the number PM-25. The clause texts were not checked, so read the download for LD, guarantees and advance payment.',
    sure: 'Official source',
    link: {
      label: 'DRDO: Procurement Manual 2025',
      href: 'https://drdo.gov.in/drdo/en/documents/form-and-manual/drdo-procurement-manual-2025',
    },
  },
  {
    topic: 'DRDO technology transfer',
    text: 'Under the 2025 policy no transfer fee is taken from a development cum production partner, development partner or production agency.',
    sure: 'Official source',
    link: {
      label: 'DRDO ToT Policy 2025',
      href: 'https://drdo.gov.in/drdo/sites/default/files/acts_and_policies/DRDO_ToT_Policy2025.pdf',
    },
  },
  {
    topic: 'Technology Development Fund',
    text: 'Up to ₹50 crore per project. In general up to 90% support for projects up to ₹10 crore, and up to 70% above that. Many websites mention only 90%.',
    sure: 'Official source',
    link: { label: 'TDF scheme summary', href: 'https://tdf.drdo.gov.in/site/pdfs/summary.pdf' },
  },
  {
    topic: 'Military airworthiness',
    text: 'IMAP-2023 replaced the DDPMAS framework of February 2021. IMTAR-21 is published in version 2. CEMILAC approves the design, DGAQA assures the quality.',
    sure: 'Official source',
    link: {
      label: 'IMAP-2023',
      href: 'https://drdo.gov.in/drdo/sites/default/files/inline-files/IMAP2023.pdf',
    },
  },
  {
    topic: 'DGAQA',
    text: 'Registration is needed for vendors of aviation stores. AFQMS is a separate approval of the firm.',
    sure: 'Official source',
    link: { label: 'DGAQA: AFQMS', href: 'https://dgaeroqa.gov.in/afqms.html' },
  },
  {
    topic: 'HAL vendor expectations',
    text: 'HAL publishes its expectations and the typical stages of indigenisation.',
    sure: 'Official source',
    link: {
      label: 'HAL: Expectations from vendors',
      href: 'https://service.hal-india.co.in/ISUREMANAGER/updocs/Expectations_from_Vendors.pdf',
    },
  },
  {
    topic: 'ISRO electronics packages',
    text: 'Satellite centre tenders list mandatory inspection points, reviews, audits, free issue material and non-conformance management. Read a public tender to see the real level of detail.',
    sure: 'Official source',
    link: {
      label: 'Example tender on isro.gov.in',
      href: 'https://www.isro.gov.in/media_isro/pdf/Tenders/2025/65894PTNOTICE_19122025.pdf',
    },
  },
  {
    topic: 'IA9100:2026',
    text: 'Published on 18 December 2026 as successor of AS9100 Rev D. No confirmed transition deadline. The plan is expected in 2027.',
    sure: 'Press or secondary source',
    link: {
      label: 'Transition status',
      href: 'https://apexqualityassurance.com/ia9100-transition-timeline/',
    },
  },
  {
    topic: 'MIL-STD-461H',
    text: 'Released on 17 April 2026. It replaces revision G for new programs. Your contract decides which revision applies.',
    sure: 'Press or secondary source',
    link: { label: 'Review of revision H', href: 'https://incompliancemag.com/mil-std-461h-a-review/' },
  },
  {
    topic: 'Export control',
    text: 'The SCOMET list was revised in 2025. Category 5 is aerospace, category 6 munitions.',
    sure: 'Official source',
    link: { label: 'SCOMET list 2025', href: 'https://www.mea.gov.in/Images/CPV/SCOMET-List-2025.pdf' },
  },
  {
    topic: 'Payment to small enterprises',
    text: '45 days with written agreement, 15 days without. Interest is three times the bank rate, compounded monthly. The act was amended in 2026. Some parts may not be in force yet.',
    sure: 'Press or secondary source',
    link: {
      label: 'Guide on the 45-day rule',
      href: 'https://taxguru.in/corporate-law/msme-45-day-payment-rule-year-compliance-checklist.html',
    },
  },
  {
    topic: 'Guarantee and LD percentages',
    text: 'Performance security of 3 to 5% and LD of 0.5% per week up to 10% are typical values in government contracts. They were not confirmed for each customer.',
    sure: 'Verify in your contract',
  },
  {
    topic: 'Lead times, percentages of effort, growth allowances',
    text: 'These come from general engineering practice. They help you to plan, but they are not rules.',
    sure: 'Verify in your contract',
  },
];
