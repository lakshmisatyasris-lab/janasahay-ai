import type { Scheme } from "@/components/SchemeCard";

export const schemes: Scheme[] = [
    
{
  slug: "pm-kisan",
  name: "PM-KISAN",
  category: "Agriculture",
  summary:
    "Income support for eligible landholding farmer families in India.",
  audience: "Eligible landholding farmer families",
  level: "Central",
  purpose:
    "Provides ₹6,000 per year to eligible farmer families in three equal instalments of ₹2,000 each.",
  eligibility: [
    "Cultivable land must be recorded in the farmer family's name.",
    "Eligibility is subject to the official scheme guidelines.",
    "Institutional landholders are excluded.",
    "Certain government employees, income-tax payers and specified professionals are excluded."
  ],
  documents: [
    "Aadhaar details",
    "Bank account number and IFSC code",
    "Land ownership records"
  ],
  applicationSteps: [
    "Visit the official PM-KISAN website.",
    "Choose New Farmer Registration.",
    "Enter the required details.",
    "Submit the requested land and bank information.",
    "Complete the required verification and eKYC."
  ],
  officialWebsite: "https://pmkisan.gov.in/"
},
  
{
  slug: "ayushman-bharat",
  name: "Ayushman Bharat PM-JAY",
  category: "Healthcare",
  summary:
    "Government-funded health assurance providing eligible families with cashless hospitalisation coverage.",
  audience: "Eligible beneficiaries and their families",
  level: "Central",

  purpose:
    "Provides health coverage of up to ₹5 lakh per eligible family per year for covered secondary and tertiary hospitalisation at empanelled hospitals.",

  eligibility: [
    "Eligibility is based on the beneficiary database and applicable government scheme rules.",
    "Eligible families identified under the scheme can receive benefits.",
    "Some states and Union Territories have expanded coverage through their own arrangements.",
    "All senior citizens aged 70 years or above are eligible under the expanded senior citizen coverage, regardless of income.",
    "Beneficiary status must be checked through the official portal."
  ],

  documents: [
    "Aadhaar card or another accepted government identity document, as applicable",
    "Ration card or other accepted family identification, where required",
    "Aadhaar-based e-KYC for eligible senior citizens aged 70 or above"
  ],

  applicationSteps: [
    "Visit the official PM-JAY beneficiary portal.",
    "Check whether your family is eligible.",
    "Complete the required identity verification and e-KYC.",
    "If eligible, follow the instructions to obtain your Ayushman card.",
    "You can also visit a Common Service Centre or an empanelled hospital for assistance.",
    "Use your Ayushman card at an empanelled hospital to access covered treatment."
  ],

  officialWebsite: "https://pmjay.gov.in/"
},

 
{
  slug: "national-scholarship-portal",
  name: "National Scholarship Portal",
  category: "Education",
  summary:
    "A Government of India platform where students can discover, apply for and track eligible central and state scholarship schemes.",
  audience: "Eligible school and college students",
  level: "Central",

  purpose:
    "Provides a single digital platform for scholarship applications, verification, processing and disbursement of eligible government scholarships.",

  eligibility: [
    "Eligibility depends on the individual scholarship scheme.",
    "Students must meet the academic, income, category and other conditions specified by their selected scheme.",
    "Applicants must check the current academic year's scheme guidelines.",
    "One Time Registration (OTR) is mandatory for applications on NSP.",
    "Students may apply for one merit-based scholarship and one or more welfare-based scholarships from academic year 2026-27, subject to scheme eligibility."
  ],

  documents: [
    "Aadhaar details or accepted enrolment identification for OTR, as applicable",
    "Academic marksheets and certificates, as required by the scheme",
    "Income certificate, where required",
    "Caste or category certificate, where applicable",
    "Disability certificate or UDID details, where applicable",
    "Bank account details",
    "Other documents specified in the selected scholarship guidelines"
  ],

  applicationSteps: [
    "Visit the official National Scholarship Portal.",
    "Generate your One Time Registration (OTR) number.",
    "Open the Students section and log in using your OTR credentials.",
    "Complete your general, academic and application-specific information.",
    "Choose Apply Fresh and read the instructions.",
    "Select the scholarship category and view the schemes available to you.",
    "Choose the appropriate scholarship and upload the required documents.",
    "Review your application and submit it.",
    "Track your application status through the portal."
  ],

  officialWebsite: "https://scholarships.gov.in/"
},

 
{
  slug: "pm-awas-yojana",
  name: "Pradhan Mantri Awas Yojana",
  category: "Housing",
  summary:
    "A government housing programme that supports eligible households in obtaining affordable pucca homes in rural and urban areas.",
  audience: "Eligible rural and urban households",
  level: "Central",

  purpose:
    "PMAY supports eligible families through separate rural and urban housing programmes. PMAY-G focuses on rural housing, while PMAY-U 2.0 supports eligible urban households through housing construction, purchase and rental assistance options.",

  eligibility: [
    "Eligibility is different for the rural and urban components.",
    "Under PMAY-U 2.0, eligible urban families generally must not own a pucca house anywhere in India.",
    "PMAY-U 2.0 covers eligible EWS, LIG and MIG households, subject to applicable income limits and scheme conditions.",
    "Under PMAY-G, rural households are identified and verified according to the applicable rural housing deprivation and eligibility criteria.",
    "Previous benefits under government housing schemes may affect eligibility.",
    "Final eligibility is determined by the relevant government authorities."
  ],

  documents: [
    "Aadhaar details or another accepted identity document, as applicable",
    "Bank account details",
    "Income proof, where required",
    "Land ownership documents, where required for house construction",
    "Ration card or family details, where required",
    "Other documents requested by the implementing authority"
  ],

  applicationSteps: [
    "Identify whether the rural or urban housing programme applies to your area.",
    "For urban assistance, visit the official PMAY-U 2.0 website.",
    "For rural assistance, contact your Gram Panchayat or local rural development office.",
    "Check the applicable eligibility conditions and required documents.",
    "Submit the application or beneficiary details through the authorised process.",
    "Complete identity, income and other required verification.",
    "Wait for verification and approval by the relevant government authorities.",
    "Track your application or beneficiary status through the official channel."
  ],

  officialWebsite: "https://pmay-urban.gov.in/"
},

  
{
  slug: "ujjwala-yojana",
  name: "Pradhan Mantri Ujjwala Yojana",
  category: "Utilities",
  summary:
    "Provides deposit-free LPG connections to eligible women from poor households to improve access to clean cooking fuel.",
  audience: "Eligible adult women from poor households",
  level: "Central",

  purpose:
    "PMUY aims to provide clean cooking fuel to eligible households. Beneficiaries receive a deposit-free LPG connection and applicable support under the scheme.",

  eligibility: [
    "The applicant must be a woman aged 18 years or above.",
    "The applicant must belong to a poor household and submit the prescribed deprivation declaration.",
    "There must not be another LPG connection registered in the name of any family member in the same household.",
    "The application is subject to verification and the applicable government scheme guidelines."
  ],

  documents: [
    "Completed PMUY Know Your Customer (KYC) application form",
    "Applicant's Aadhaar card",
    "Aadhaar cards of adult family members listed in the family composition document",
    "Ration card or another accepted government document showing family composition",
    "Proof of current address, if different from the Aadhaar address",
    "Bank passbook copy or cancelled cheque showing account details and IFSC",
    "Prescribed deprivation declaration",
    "Migrant self-declaration, where applicable"
  ],

  applicationSteps: [
    "Visit the official PMUY website.",
    "Choose the option to apply for a new Ujjwala connection.",
    "Select your preferred LPG provider.",
    "Complete the online application and KYC details.",
    "Upload or submit the required identity, address, family and bank documents.",
    "Alternatively, visit your preferred LPG distributor and submit the application in person.",
    "Complete the required verification process.",
    "After approval, follow the distributor's instructions to receive your LPG connection."
  ],

  officialWebsite: "https://www.pmuy.gov.in/"
},

  
{
  slug: "mudra-yojana",
  name: "Pradhan Mantri MUDRA Yojana",
  category: "Business",
  summary:
    "Provides collateral-free institutional loans to eligible micro and small businesses for income-generating activities.",
  audience: "Small business owners and aspiring entrepreneurs",
  level: "Central",

  purpose:
    "PMMY supports micro enterprises in manufacturing, trading, services and allied agricultural activities through business loans for working capital and business development.",

  eligibility: [
    "Applicants must have a viable income-generating business activity.",
    "Individuals and eligible business entities can apply.",
    "Businesses involved in manufacturing, trading and services may qualify.",
    "Certain activities allied to agriculture, such as dairy, poultry and beekeeping, are also covered.",
    "The applicant must satisfy the lending institution's credit assessment and applicable requirements.",
    "Tarun Plus loans above ₹10 lakh and up to ₹20 lakh are available to entrepreneurs who have successfully repaid a previous Tarun-category loan."
  ],

  documents: [
    "Aadhaar card or other accepted identity proof",
    "PAN card, where required",
    "Proof of residential address",
    "Business address proof, where applicable",
    "Business registration documents, where applicable",
    "Bank account statements",
    "Business plan or project report",
    "Quotation for machinery or equipment, where applicable",
    "Category certificate, where applicable",
    "Other documents requested by the lending institution"
  ],

  applicationSteps: [
    "Identify the loan amount and appropriate MUDRA category.",
    "Prepare a business plan explaining your business activity and funding requirements.",
    "Visit a participating bank, NBFC or Micro Finance Institution.",
    "Alternatively, explore the application process through the JanSamarth portal.",
    "Complete the MUDRA loan application form.",
    "Submit the required identity, address and business documents.",
    "The lending institution will assess your application and business proposal.",
    "After approval, complete the lender's formalities and loan documentation.",
    "The loan amount will be disbursed according to the lender's terms."
  ],

  officialWebsite: "https://www.mudra.org.in/"
},

];

export const categories = [
  { name: "Agriculture", icon: "🌾" },
  { name: "Education", icon: "🎓" },
  { name: "Healthcare", icon: "🏥" },
  { name: "Housing", icon: "🏠" },
  { name: "Business", icon: "💼" },
  { name: "Utilities", icon: "⚡" },
];
