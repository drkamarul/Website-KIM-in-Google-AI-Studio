export interface ProfileField {
  label: string;
  value: string;
  icon?: string;
  link?: string;
}

export interface ResearchProfile {
  name: string;
  id: string;
  url: string;
  manuscripts?: number;
  hIndex: number;
  citations: number;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  specialty?: string;
  details?: string;
  supervisors?: string[];
  thesisUrl?: string;
}

export interface DesignationItem {
  period: string;
  role: string;
  institution: string;
  category: "Ministry" | "USM" | "Other";
}

export interface GrantItem {
  title: string;
  sponsor: string;
  duration: string;
  amount: string;
  role: string;
  amountVal: number; // For visualization / computation
}

export interface SupervisorItem {
  candidate: string;
  year?: string;
  degree: "MPH" | "MSc" | "MMed" | "MCM" | "DrPH" | "PhD";
  title: string;
  role: "main supervisor" | "co-supervisor";
}

export interface BookItem {
  title: string;
  authors: string[];
  description: string;
  coverImage?: string;
  publisher?: string;
  link?: string;
}

export interface PublicationItem {
  id: number;
  citation: string;
  doi?: string;
  year: number;
}

export const cvData = {
  biodata: {
    fullName: "Kamarul Imran Musa",
    titles: "MD, M Community Med, PhD",
    ranks: [
      "Professor VK7 (Epidemiology and Statistics)",
      "Public Health Medicine Consultant",
      "Head of Research Advancement Cluster (Health), USM"
    ],
    birthYear: "April 1972",
    emails: ["drkamarul@usm.my", "drki.musa@gmail.com"],
    address: "Department of Community Medicine, School of Medical Sciences, Universiti Sains Malaysia, Health Campus, 16150 Kubang Kerian, Kelantan, MALAYSIA",
    academicWebpage: "https://experts.usm.my/cvitae/drkamarul",
    personalWebpage: "https://www.myanalytics.com.my",
    authorNames: ["Kamarul Imran M", "K I Musa", "Musa K I"],
    summary: "Distinguished Public Health Medicine Consultant and Professor of Epidemiology and Biostatistics at Universiti Sains Malaysia. Recognized as a Top 2% global scientist by Stanford University. Expert in epidemiological modeling, medical statistics, and application of machine learning / AI in health outcomes, specifically stroke predicting analysis and infectious disease simulation. Directed and managed major funded projects with UNICEF, MAC, and the Newton-Ungku Omar Fund."
  },
  researchProfiles: [
    {
      name: "Google Scholar",
      id: "XVf2_QcAAAAJ",
      url: "https://scholar.google.com/citations?user=XVf2_QcAAAAJ&hl=en",
      hIndex: 64,
      citations: 171221
    },
    {
      name: "Scopus",
      id: "57194536466",
      url: "https://www.scopus.com/authid/detail.uri?authorId=57194536466",
      manuscripts: 199,
      hIndex: 58,
      citations: 124888
    },
    {
      name: "ResearcherID (Publons)",
      id: "N-3198-2015",
      url: "https://publons.com/researcher/1399078/kamarul-imran-musa/",
      manuscripts: 183,
      hIndex: 53,
      citations: 90005
    },
    {
      name: "ORCID",
      id: "0000-0002-3708-0628",
      url: "http://www.orcid.org/0000-0002-3708-0628",
      hIndex: 0, // Not explicitly in CV
      citations: 0
    }
  ] as ResearchProfile[],
  education: [
    {
      period: "1991 - 1997",
      degree: "MD (Medical Doctor)",
      institution: "Universiti Sains Malaysia, MALAYSIA",
    },
    {
      period: "2001 - 2005",
      degree: "Master of Community Medicine",
      institution: "Universiti Sains Malaysia, MALAYSIA",
      specialty: "Epidemiology and Biostatistics",
      details: "Thesis Title: Validation of Malay Version of Audit of Diabetes Dependent Quality of Life (ADDQOL-18) Questionnaire"
    },
    {
      period: "2012 - 2017",
      degree: "Doctor of Philosophy (PhD)",
      institution: "Lancaster University, UK",
      specialty: "Statistics and Epidemiology",
      supervisors: ["Dr Thomas J Keegan", "Distinguished Professor Peter J Diggle"],
      details: "Thesis Title: Modelling of Risk Factors, Fatality and Functional Status Among Stroke Patients in Malaysia",
      thesisUrl: "http://eprints.lancs.ac.uk/85712/4/2017_KamarulImran_Musa_PhD.pdf"
    }
  ] as EducationItem[],
  designations: [
    {
      period: "1997 – 2000",
      role: "Medical and Health Officer",
      institution: "Ministry of Health, MALAYSIA",
      category: "Ministry"
    },
    {
      period: "2000 – 2005",
      role: "Trainee medical lecturer",
      institution: "School of Medical Sciences, Universiti Sains Malaysia, MALAYSIA",
      category: "USM"
    },
    {
      period: "2005 – 2012",
      role: "Medical lecturer (Epidemiology and Biostatics)",
      institution: "School of Medical Sciences, Universiti Sains Malaysia, MALAYSIA",
      category: "USM"
    },
    {
      period: "2012 – 2023",
      role: "Associate Professor (Epidemiology and Biostatistics) DU56",
      institution: "Universiti Sains Malaysia",
      category: "USM"
    },
    {
      period: "2021 – 2024",
      role: "Head, Department of Community Medicine",
      institution: "School of Medical Sciences, USM",
      category: "USM"
    },
    {
      period: "1 Sept 2023 – Current",
      role: "Professor VK7",
      institution: "Universiti Sains Malaysia",
      category: "USM"
    },
    {
      period: "1 Jan 2024 – 31 Dec 2026",
      role: "Coordinator, Digital Health and Profession Research Cluster",
      institution: "School of Medical Sciences, USM",
      category: "USM"
    },
    {
      period: "1 Jan 2024 – 31 Dec 2026",
      role: "Research Coordinator for Health Campus",
      institution: "Universiti Sains Malaysia",
      category: "USM"
    },
    {
      period: "1 Jan 2024 – 31 Dec 2026",
      role: "Head, Research Advancement Cluster (Health)",
      institution: "Universiti Sains Malaysia",
      category: "USM"
    },
    {
      period: "2019 – 2021",
      role: "Sessional Lecturer (Data Analytics in Business)",
      institution: "School of Business, Monash University Malaysia",
      category: "Other"
    },
    {
      period: "2023 – Current",
      role: "Adjunct Professor",
      institution: "School of Medical and Life Sciences, Sunway University",
      category: "Other"
    }
  ] as DesignationItem[],
  researchInterests: [
    "Epidemiological Modeling of Communicable Diseases",
    "Non-Communicable Diseases (NCD) Risk Factors & Outbreak Modelling",
    "Advanced Machine Learning & AI Applications in Healthcare Analytics",
    "Spatial epidemiology & disease mapping",
    "Quality of Life Assessments & Longitudinal Health Studies"
  ],
  awards: [
    { year: "2010", achievement: "Universiti Sains Malaysia Excellent Service Award" },
    { year: "2011", achievement: "SMS Quality Publication Award (Individual Category)" },
    { year: "2018", achievement: "Universiti Sains Malaysia Excellent Service Award" },
    { year: "2020-2025", achievement: "Top 2% Scientists List by Stanford University (Honored annually)" }
  ],
  editorialRoles: [
    { role: "Editor", journal: "PeerJ", url: "https://peerj.com/drkamarul/" },
    { role: "Statistical Editor", journal: "Malaysian Journal of Medical Sciences (MJMS)", url: "http://www.mjms.usm.my/editorial.html", period: "2010 – current" },
    { role: "Associate Editor", journal: "Frontiers in Epidemiology", url: "https://loop.frontiersin.org/people/1529472/overview" },
    { role: "Topic Editor", journal: "Frontiers in Neurology" },
    { role: "Editor", journal: "Achieves of Orofacial Sciences", period: "2008 – current" }
  ],
  adHocReviewer: [
    "Achieves of Orofacial Sciences",
    "Malaysian Journal of Public Health",
    "Plos One",
    "Open Access Medical Statistics",
    "Patient Preference and Adherence"
  ],
  orgsAndCommittees: [
    "Panel Assessor (2023 - 2028), Medical Specialist Programme, Malaysia Medical Council (MMC)",
    "Registered Member (MMC No 34450)",
    "Public Health Medicine Specialist – National Specialist Registry (NSR No 135728)",
    "Fellow of the American College of Epidemiology (FACE)",
    "Membership Committee Member, American College of Epidemiology",
    "President, Malaysian Association of Epidemiology (2025 - 2027)",
    "Treasurer, Malaysian Association of Epidemiology (2022 - 2025)",
    "Life Member, Malaysian Medical Association",
    "President, Lancaster University Malaysian Students Society (LUMSS) (2012)",
    "Council Member, Digital Health Malaysia Association (2022 – 2025)",
    "Ordinary Member, Persatuan Alumni Doktor USM (PADU)"
  ],
  grants: [
    {
      title: "Cost for Raising a Child with Disability in Malaysia",
      sponsor: "UNICEF",
      duration: "1 Apr 2026 – 30 March 2027",
      amount: "RM 1,200,000.00",
      role: "Principal Investigator",
      amountVal: 1200000
    },
    {
      title: "ASEAN Research Collaborative Fund (ARCF)",
      sponsor: "ASEAN Medical Schools Network / National University of Singapore",
      duration: "2025",
      amount: "USD 10,000 (~RM 44,000.00)",
      role: "Principal Investigator",
      amountVal: 44000
    },
    {
      title: "A Scalable Solution for Supporting Informal Stroke Caregivers in Malaysia: Systematic Development and Feasibility Study (Newton-Ungku Omar Fund)",
      sponsor: "MRC Academic (UK) & Ministry of Education (Malaysia)",
      duration: "1/1/2020 - 31/12/2022",
      amount: "RM 478,000.00 or GBP 100,000 (Joint award with UK for a total of GBP 200,000)",
      role: "Principal Investigator",
      amountVal: 478000
    },
    {
      title: "Elucidating the Roles of Digital Mammography and Clinical Data in Machine Learning to Detect Breast Cancer (FRGS)",
      sponsor: "Ministry of Education",
      duration: "1/9/2019 - 31/12/2023",
      amount: "RM 138,000.00",
      role: "Principal Investigator",
      amountVal: 138000
    },
    {
      title: "The performance of deep learning to detect breast cancer using mammograms (NVIDIA Academic Hardware Grant)",
      sponsor: "NVIDIA",
      duration: "10/3/2022 – 10/3/2023",
      amount: "USD 1,200 (RM 5,526.00 value)",
      role: "Principal Investigator",
      amountVal: 5526
    },
    {
      title: "Probability of Cardiovascular Disease and Assessing the Predictive Effect of Job Stress on CVD Risk Among Healthcare Providers Using Framingham and Globorisk Scores (RUI Index)",
      sponsor: "Universiti Sains Malaysia (USM)",
      duration: "1/1/2019 - 31/12/2023",
      amount: "RM 42,000.00",
      role: "Principal Investigator",
      amountVal: 42000
    },
    {
      title: "Modelling Trend and Prognostic Factors of Stroke Outcomes in Malaysia (Bridging Grant)",
      sponsor: "Universiti Sains Malaysia (USM)",
      duration: "25/1/2018 - 24/1/2019",
      amount: "RM 9,875.00",
      role: "Principal Investigator",
      amountVal: 9875
    },
    {
      title: "The Omega-3 and Omega-3 Index Blood Levels and Their Association with Demographic, Clinical Characteristics, Fasting Blood Sugar and Lipid Profiles Among Health Staffs Population (RUI)",
      sponsor: "Universiti Sains Malaysia (USM)",
      duration: "1/1/2009 - 30/6/2011",
      amount: "RM 82,775.00",
      role: "Principal Investigator",
      amountVal: 82775
    },
    {
      title: "The Validation of The Audit of Dependent Diabetes Quality of Life (ADDQOL) Questionnaire, Malay Version USM (Short Term)",
      sponsor: "USM",
      duration: "1/4/2004 - 31/3/2006",
      amount: "RM 12,685.00",
      role: "Principal Investigator",
      amountVal: 12685
    },
    {
      title: "A Comparison of Audit of Diabetes Dependent Quality of Life (ADDQOL) Scores between Type 2 Diabetes Mellitus Patients Who Are on Combined Treatment of Insulin and Oral Hypoglycemic Agents Versus On Oral Alone",
      sponsor: "USM Incentif",
      duration: "24/11/2009 - 23/11/2010",
      amount: "RM 5,000.00",
      role: "Principal Investigator",
      amountVal: 5000
    }
  ] as GrantItem[],
  supervisions: [
    { candidate: "Dr Cheng Xin Wee", year: "2016", degree: "MPH", title: "The predictive role of Visual Acuity", role: "main supervisor" },
    { candidate: "Dr Wira Alfatah Ab Ayah@Ab Aziz", year: "2017", degree: "MPH", title: "Modelling spatial distribution of typhoid diseases in Kelantan, Malaysia", role: "main supervisor" },
    { candidate: "Dr Zarudin Mohd Salleh", year: "2018", degree: "MPH", title: "Hand, foot and mouth disease and its spatial relationship with vaccine refusal cases in Terengganu, Malaysia", role: "main supervisor" },
    { candidate: "Anis Naufal", degree: "MSc", title: "Survival analysis and prognostic factors of patients with colorectal cancer treated in Hospital Universiti Sains", role: "main supervisor" },
    { candidate: "Siti Emy Nordiana Junaidi", degree: "MSc", title: "A survival analysis and prognosis factors of secondary liver patients in HUSM", role: "co-supervisor" },
    { candidate: "Nursyahmina Rasudin", degree: "MSc", title: "Validation of Leptospirosis questionnaire", role: "co-supervisor" },
    { candidate: "Dr Junaida Mohd Nawi", degree: "MMed", title: "Quality of life in children with epilepsy in Kota Bharu, Kelantan", role: "co-supervisor" },
    { candidate: "Dr Helmy Hazmi", degree: "MCM", title: "Omega 3 and its associated factors in health staff in Kelantan", role: "main supervisor" },
    { candidate: "Dr Razman Mohd Rus", degree: "MCM", title: "An intervention study to improve the knowledge, attitude and practice related to noise induced hearing loss among sawmill workers", role: "co-supervisor" },
    { candidate: "Dr Junaidi Djoharnis", degree: "MCM", title: "Respiratory symptoms and lung function tests among domestic waste collectors in Kota Bharu, Kelantan", role: "co-supervisor" },
    { candidate: "Dr Mohd Izrul Isham Rosidi", year: "2024", degree: "DrPH", title: "Probability of Cardiovascular Disease (CVD) Events Among Family Members of Stroke Survivors in Kelantan", role: "main supervisor" },
    { candidate: "Dr Erwan Ershad Ahmad Khan", year: "2024", degree: "DrPH", title: "Translation and validation of Adult carer quality of life (acaQol) questionnaire and mediation Analysis of depression, anxiety and stress on quality of life of Informal caregivers of stroke survivors in Kelantan", role: "main supervisor" },
    { candidate: "Dr Che Muhammad Hidayat Che Nawi", year: "2024", degree: "DrPH", title: "The Prognostic and Predictive Modelling of Mortality among Acute Stroke Patients in Malaysia", role: "main supervisor" },
    { candidate: "Dr Mohd Azmi Suliman", year: "2023", degree: "DrPH", title: "Informal Caregivers Burden Among Stroke Patients in East-Coast Peninsular Malaysia: A Short-Term Longitudinal Study", role: "main supervisor" },
    { candidate: "Dr Zarudin Mat Said", year: "2022", degree: "DrPH", title: "The Effectiveness of Structured Intervention Programme for Stroke (SIPS) in Improving Stroke Awareness and Reducing Stroke Risk among Adult Population in Malaysia: A Cluster Randomised Controlled Trial", role: "main supervisor" },
    { candidate: "Dr Wira Al-Fatah Bin Ab Ayah@Ab Aziz", year: "2021", degree: "DrPH", title: "Probability of Cardiovascular Disease (CVD) and Assessing the Relationship of Job Stress on CVD Risk: A Study among Primary Healthcare Providers in Kelantan using the Framingham and Globorisk Scores", role: "main supervisor" },
    { candidate: "Dr Cheng Xin Wee", year: "2019", degree: "DrPH", title: "Stroke outcomes in Malaysia: The trend and modelling of abnormal lipid, glucose metabolism and blood pressure as their prognostic factors", role: "main supervisor" },
    { candidate: "Dr Fathul Hakim Hamzah", year: "2019", degree: "DrPH", title: "Development of a Mobile Application for Field Investigation of Food Poisoning Outbreak and Its Effect on Reliability and Timeliness in Reporting", role: "co-supervisor" },
    { candidate: "Dr Mohd Azimullah Bin Abdullah @Zakaria", year: "2018", degree: "DrPH", title: "The prevalence and quality of life of children with cerebral palsy in Kelantan, Malaysia", role: "main supervisor" },
    { candidate: "Tengku Muhammad Hanis Bin Tengku Mokhtar", year: "2024", degree: "PhD", title: "Breast Cancer Risk Estimation and Prediction in the North-East Region of Peninsular Malaysia using Machine Learning", role: "main supervisor" },
    { candidate: "Dr Emad Abd Al Rahman", year: "2025", degree: "PhD", title: "Improving the Feature Selection, Multi-Class Classification, and Imbalanced Dataset of Breast Cancer", role: "co-supervisor" },
    { candidate: "Dr Al Zaidi Amer Mohammed Salman", year: "2025", degree: "PhD", title: "Analysis of Nonlinear Dynamics of Epidemiological Models with Local Dispersal, Reinfection and Limited Medical Resources", role: "co-supervisor" },
    { candidate: "Dr Nizuwan Bin Azman", year: "2024", degree: "PhD", title: "Prospective Longitudinal Study of Unmet Supportive Care Needs Among Patients with Breast Cancer Throughout Their Cancer Treatment Trajectory in Pulau Pinang", role: "co-supervisor" },
    { candidate: "Dr Irfanullah Khan", year: "2023", degree: "PhD", title: "Developing the prognostic model of chronic kidney disease progression and elucidating the global prevalence of chronic kidney disease depression among elderly", role: "co-supervisor" },
    { candidate: "Adil Syed Omair", year: "2024", degree: "PhD", title: "Metabolic Syndrome And Risk Of Cardiovascular Disease In Apparently Healthy Pakistani Adults: A Comparative Study Of Different Diagnostic Criteria", role: "main supervisor" },
    { candidate: "Nur Hidayah Binti Zainal@Muhamad", degree: "PhD", title: "A Multilevel Analysis Of Individual And Hospital Level Influence On Critical Thinking And Clinical Decision Making Skills Among Registered Nurses In Malaysia", role: "main supervisor" },
    { candidate: "Wan Shakira Binti Rodzlan Hasani", year: "2024", degree: "PhD", title: "Global Burden And Country-Specific Estimates Of Premature Mortality From Cardiovascular Disease: A Meta Analysis, Trend Analysis, Prediction Modelling, And Causal Inference Study", role: "main supervisor" }
  ] as SupervisorItem[],
  collaborations: [
    { project: "Global Burden of Disease (GBD), the Institute for Health Metrics and Evaluation (IHME), the University of Washington, USA", role: "Collaborator", period: "2015 - current" },
    { project: "Reducing The International Burden of Stroke Using Mobile Technology (RIBURST), Auckland University of Technology, New Zealand", role: "Steering Committee Member – representing Malaysia", period: "2015 - current" },
    { project: "NCD Risk Factor Collaboration (NCD-RisC), Imperial College, London, UK", role: "Collaborator", period: "2014 - current" },
    { project: "COVID-19 Epidemiological Analysis & Strategies Task Force (CEASe) – MOSTI (RM320,000)", role: "Member", period: "2020 - 2021" },
    { project: "Health and Sciences Covid-19 Expert Advisory Group Meeting (EAG)", role: "Member", period: "March 2021 – August 2021" }
  ],
  externalExaminer: [
    { candidate: "Izyan Hazwani binti Baharuddin", year: "2026", degree: "PhD (Medicine)", university: "UiTM, Malaysia", topic: "Development and Validation of the Workplace Covid-19 Knowledge and Stigma Scale (WOCKSS) and Its Application in Analysing Stigma Dynamics among Factory Workers Using Social Network Analysis" },
    { candidate: "Liu Rong", year: "2024", degree: "PhD (Health Education and Promotion)", university: "UiTM, Malaysia", topic: "The Development And Validation Of A Health Selfmanagement Programme For Older People With Diabetes Mellitus And Hypertension" },
    { candidate: "Mohamad Nasir Abdullah", year: "2022", degree: "PhD (Statistics)", university: "UiTM, Malaysia", topic: "Machine Learning and Penalized Regression Models for High Dimensional Data Analysis on multiOmics Blood-based Biomarkers for Alzheimer's Disease" },
    { candidate: "Dr Azmina Hussain", year: "2019", degree: "PhD (Public Health)", university: "Dow University Of Health Sciences, Karachi, Pakistan", topic: "Behavior Changing Intervention for smokeless tobacco and betel quid use along with their associated health perceptions in adolescents of Karachi-Pakistan: A cluster randomized trial" },
    { candidate: "Dr Ellapa Ghantan A/L Rajendran", year: "2025", degree: "DrPH", university: "UM", topic: "Doctor of Public Health dissertation assessment" },
    { candidate: "Dr Patrick Peng Wee Yao", year: "2024", degree: "DrPH", university: "UM", topic: "Doctor of Public Health dissertation assessment" },
    { candidate: "Dr Mohd Ariff bin Ab Rashid", year: "2024", degree: "DrPH", university: "UM", topic: "Doctor of Public Health dissertation assessment" },
    { candidate: "Dr Hakimah Yusop", year: "2025", degree: "DrPH", university: "UKM", topic: "Doctor of Public Health dissertation assessment" },
    { candidate: "Dr Nur Fadhilah Zubair", year: "2025", degree: "DrPH", university: "UKM", topic: "Doctor of Public Health dissertation assessment" }
  ],
  books: [
    {
      title: "Exploring Data Using R",
      authors: ["Kamarul Imran Musa", "Wan Nor Arifin Wan Mansor"],
      description: "Introduces readers to R and RStudio to make data exploration fast, fluid and fun. Suitable for readers with no prior R programming experience. Guides readers through three core pillars: data management, descriptive statistics, and visually immersive medical exploration.",
      publisher: "Emdash",
      link: "https://emdash.my/exploring-data-using-r?msclkid=cc94152db57911ecba226ab3976ec76f"
    },
    {
      title: "Data Analysis in Medicine and Health Using R",
      authors: ["Kamarul Imran Musa", "Wan Nor Arifin Wan Mansor", "Tengku Muhammad Hanis Tengku Mokhtar"],
      description: "Published with Chapman & Hall / CRC Press. Bridging the gap for medicine and health researchers who lack deep programming background. It covers fundamental concepts of statistical modeling, reproducible analyses, and advanced models using the R language.",
      publisher: "Chapman & Hall / CRC Press",
      link: "https://bookdown.org"
    }
  ] as BookItem[],
  innovations: [
    {
      name: "CaknaStrok App",
      description: "An evidence-based, development-validated specialized digital educational package (CEP) available on Google Play and the App Store designed to bridge the stroke care gap, supporting informal stroke caregivers in Malaysia through active home rehabilitation strategies.",
      googlePlayUrl: "https://play.google.com",
      appStoreUrl: "https://apps.apple.com"
    }
  ],
  invitedTalks: [
    { role: "Lead Instructor", event: "Infectious Disease Modelling", org: "World Health Organization & National Institute of Health, Ministry of Health, Malaysia", date: "2021", link: "https://sites.google.com/view/idm2021/" },
    { role: "Keynote Speaker", event: "Reproducible Spatial Data Analysis", org: "7th International HealthGIS (Geo Intelligence for Smart Healthcare)", date: "25-26 Feb 2021" },
    { role: "Lead Instructor", event: "R For Data Analysis And Time Series", org: "Institute for Medical Research (IMR), National Institutes of Health", date: "2020" },
    { role: "Instructor", event: "Courseon Data Analysis Using R", org: "USAINS Tech Service Sdn Bhd, Universiti Sains Malaysia", date: "2017 - 2019" },
    { role: "Keynote Speaker", event: "Modern Epidemiology in Public Health", org: "International Joint Conference, Kediri, Indonesia", date: "July 2018" },
    { role: "Invited Speaker", event: "Reproducible Research in Public Health", org: "21st National Public Health Colloquium, Putrajaya, Malaysia", date: "August 2017" }
  ],
  publications: [
    {
      id: 1,
      year: 2026,
      citation: "Sidek NN, Kamalakannan S, Musa KI, Long Tuan Kechik TSM, Hamzah N, Abd Hamid RI, et al. Bridging the stroke care gap: development and validation of CaknaStrok Education Package (CEP) for caregivers of stroke survivors in Malaysia. BMJ Open. 2026;16(2):e111268. doi:10.1136/bmjopen-2025-111268",
      doi: "10.1136/bmjopen-2025-111268"
    },
    {
      id: 2,
      year: 2026,
      citation: "Hamedin MAA, Musa KI, Sulong MR. Time-series decomposition and modeling of dengue cases in Malaysia, 2022–2024: a nationwide observational study. Osong Public Health Res Perspect. 2026;17(1):50–60. doi:10.24171/j.phrp.2025.0397",
      doi: "10.24171/j.phrp.2025.0397"
    },
    {
      id: 3,
      year: 2026,
      citation: "Zainal NH, Rasudin NS, Musa KI. Factors influencing clinical decision-making skills among nurses in Malaysia: A three-level general linear mixed-effects analysis. Int J Nurs Stud Adv. 2026;10. doi:10.1016/j.ijnsa.2026.100493",
      doi: "10.1016/j.ijnsa.2026.100493"
    },
    {
      id: 4,
      year: 2025,
      citation: "Simadibrata DM, Lesmana E, Koo TH, Yadav H, Chong KM, Musa KI, et al. Epidemiology and Impact of Disorders of Gut–Brain Interaction in Multiethnic Malaysia: An In-Depth Analysis of Local Data From the Rome Foundation Global Epidemiology Study. Journal of Gastroenterology and Hepatology (Australia). 2025;40(6):1472–84. doi:10.1111/jgh.16953",
      doi: "10.1111/jgh.16953"
    },
    {
      id: 5,
      year: 2025,
      citation: "Jiram AI, Hisam S, Abdul Hamid MH, Jelip J, Noordin R, Musa KI, et al. Persistent low-density infection in areas at risk of malaria reintroduction in Malaysia. PLoS One. 2025;20(11). doi:10.1371/journal.pone.0329219",
      doi: "10.1371/journal.pone.0329219"
    },
    {
      id: 6,
      year: 2025,
      citation: "Long Tuan Kechik TSM, Musa KI, Abdullah JM, Kamalakannan S, Sidek NN, Hamzah N, et al. A Narrative Review on Mobile Health (mHealth) App for Stroke Care and Rehabilitation Intervention for Malaysia. Malaysian Journal of Medical Sciences. 2025;32(3):49–72. doi:10.21315/mjms-03-2025-154",
      doi: "10.21315/mjms-03-2025-154"
    },
    {
      id: 7,
      year: 2025,
      citation: "Ma Z, Ruhaiyem NIR, Zhang M, Musa KI, Hanis TM, Xiao T, et al. A review of federated learning technology and its research progress in healthcare applications. Applied Intelligence. 2025;55(10). doi:10.1007/s10489-025-06627-7",
      doi: "10.1007/s10489-025-06627-7"
    },
    {
      id: 8,
      year: 2025,
      citation: "Balqis-Ali NZ, Jailani AS, Saw PS, Musa KI. Modelling person-centred practices in diverse primary care settings: A multilevel cross-sectional study among healthcare providers in central Malaysia. Int J Healthc Manag. 2025. doi:10.1080/20479700.2025.2547079",
      doi: "10.1080/20479700.2025.2547079"
    },
    {
      id: 9,
      year: 2025,
      citation: "Jie OC, Zulkepli NFS, Gobithaasan, Kasihmuddin MSM, Naeeim NSA, Noorani MSM, et al. Comparative stability analysis of mixed clustering algorithms for Malaysian dengue epidemiology using topological descriptors. Acta Trop. 2025;270. doi:10.1016/j.actatropica.2025.107769",
      doi: "10.1016/j.actatropica.2025.107769"
    },
    {
      id: 10,
      year: 2025,
      citation: "Mahmud A, Syed Hatim Noor SHN, Musa KI, Mohamad Hamzah F, Mat Yudin Z, Kamaruddin N, et al. Hybrid ARIMA-LSTM for COVID-19 forecasting: A comparative AI modeling study. PeerJ Comput Sci. 2025;11. doi:10.7717/peerj-cs.3195",
      doi: "10.7717/peerj-cs.3195"
    },
    {
      id: 11,
      year: 2025,
      citation: "Goh LH, Chong B, van der Lubbe SCC, Jayabaskaran J, Nagarajan S, Chia J, et al. The epidemiology and burden of cardiovascular diseases in countries of the Association of Southeast Asian Nations (ASEAN), 1990–2021: findings from the Global Burden of Disease Study 2021. Lancet Public Health. 2025;10(6):e467–79. doi:10.1016/S2468-2667(25)00087-8",
      doi: "10.1016/S2468-2667(25)00087-8"
    },
    {
      id: 12,
      year: 2025,
      citation: "Hatta HM, Musa KI, Fuzi NMHM, Moraga P. Spatial patterns of laboratory-confirmed leptospirosis in north-eastern Peninsular Malaysia, 2016-2023. Epidemiol Health. 2025;47:1–13. doi:10.4178/epih.e2025030",
      doi: "10.4178/epih.e2025030"
    },
    {
      id: 13,
      year: 2025,
      citation: "van der Lubbe SCC, Chong LS, Hay SI, Bisignano C, James SL, Dai X, et al. The epidemiology and burden of injury in countries of the Association of Southeast Asian Nations (ASEAN), 1990–2021: findings from the Global Burden of Disease Study 2021. Lancet Public Health. 2025;10(6):e456–66. doi:10.1016/S2468-2667(25)00069-6",
      doi: "10.1016/S2468-2667(25)00069-6"
    },
    {
      id: 14,
      year: 2025,
      citation: "Zainal NH, Islam MA, Rasudin NS, Mamat Z, Hanis TM, Rodzlan Hasani WS, et al. Critical Thinking and Clinical Decision Making Among Registered Nurses in Clinical Practice: A Systematic Review and Meta-Analysis. Nurs Rep. 2025;15(5). doi:10.3390/nursrep15050175",
      doi: "10.3390/nursrep15050175"
    },
    {
      id: 15,
      year: 2025,
      citation: "Hamedin, Musa KI, M Fathil, M Shah. Spatial and Temporal Intensity of HFMD Cases in Pulau Pinang, Malaysia between 2017 and 2022. IIUM Medical Journal Malaysia. 2025;24(4):87–93. doi:10.31436/imjm.v24i04.2548",
      doi: "10.31436/imjm.v24i04.2548"
    },
    {
      id: 16,
      year: 2025,
      citation: "Khan EEA, Arifin WN, Musa KI. Translation, validity and reliability of the Malay version of the adult carer quality of life questionnaire (AC-QOL) in informal caregivers of stroke survivors in Kelantan, Malaysia. BMC Public Health. 2025;25(1). doi:10.1186/s12889-025-22156-x",
      doi: "10.1186/s12889-025-22156-x"
    },
    {
      id: 17,
      year: 2024,
      citation: "Adil SO, Musa KI, Uddin F, Khan A, Khan I, Shakeel A, et al. Prevalence of undiagnosed metabolic syndrome using three different definitions and identifying associated risk factors among apparently healthy adults in Karachi, Pakistan: a cross-sectional survey in the year 2022. Archives of Public Health. 2024;82(1). doi:10.1186/s13690-024-01250-3",
      doi: "10.1186/s13690-024-01250-3"
    },
    {
      id: 18,
      year: 2024,
      citation: "Samsudin NA, Karim N, Othman H, Naserrudin NA, Sahani M, Hod R, et al. Exploring community behaviours and stakeholder challenges in engaging communities with dengue prevention behaviour in Malaysia: implementation research for a qualitative study with a community-based participatory research design. BMJ Open. 2024;14(3). doi:10.1136/bmjopen-2023-074222",
      doi: "10.1136/bmjopen-2023-074222"
    },
    {
      id: 19,
      year: 2024,
      citation: "Hoffmann AA, Ahmad NW, Keong WM, Ling CY, Ahmad NA, Golding N, et al. Introduction of Aedes aegypti mosquitoes carrying wAlbB Wolbachia sharply decreases dengue incidence in disease hotspots. iScience. 2024;27(2). doi:10.1016/j.isci.2024.108942",
      doi: "10.1016/j.isci.2024.108942"
    },
    {
      id: 20,
      year: 2024,
      citation: "Mustaffa NA, Zahari SM, Farhana NA, Nasir N, Azil AH. Forecasting the incidence of dengue fever in Malaysia: A comparative analysis of seasonal ARIMA, dynamic harmonic regression, and neural network models. International Journal of Advanced and Applied Sciences. 2024;11(1). doi:10.21833/ijaas.2024.01.003",
      doi: "10.21833/ijaas.2024.01.003"
    }
  ] as PublicationItem[]
};
