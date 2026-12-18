"use strict";

/* =========================================================
   TARA 2.0 - TELUGU + ENGLISH SWITCHABLE PLATFORM SCRIPT
   ========================================================= */

const STORAGE_KEY = "tara20_te_en_v5";
const $ = (id) => document.getElementById(id);

const coursesList = [
  "Financial Literacy Basics", "Savings Fundamentals", "Banking Awareness", "Types of Bank Accounts",
  "Digital Banking", "UPI Awareness", "ATM Awareness", "Debit and Credit Cards",
  "Budget Planning", "Emergency Funds", "Loans Fundamentals", "Personal Loans",
  "Home Loans", "Education Loans", "Vehicle Loans", "EMI Awareness",
  "Interest Rates", "Credit Score", "Credit Reports", "Debt Management",
  "Investment Fundamentals", "Risk and Return", "Mutual Funds", "SIP Awareness",
  "Stock Market Basics", "Government Savings Schemes", "Insurance Fundamentals", "Life Insurance",
  "Health Insurance", "Tax Awareness", "Income Tax Basics", "Financial Planning",
  "Retirement Planning", "Gold Investments", "Fixed Deposits (FD)", "Recurring Deposits (RD)",
  "Public Provident Fund (PPF)", "National Pension System (NPS)", "Digital Payment Safety", "Phishing & Scam Prevention",
  "OTP & PIN Protection", "RBI Guidelines for Consumers", "Consumer Rights in Banking", "Mobile Banking Security",
  "Safe Online Shopping", "Wealth Creation Habits", "Inflation & Purchasing Power", "Small Business Finance",
  "Women & Financial Independence", "Cyber Crime Reporting (1930)"
];

const UI_STRINGS = {
  te: {
    htmlLang: "te",
    badge: "TE",
    loaderTagline: "ఈరోజే నేర్చుకోండి. రేపటిని సురక్షితం చేసుకోండి.",
    brandSub: "ఆర్థిక విద్య",
    menuLabel: "మెనూ",
    accountLabel: "ఖాతా",
    nav_home: "హోమ్",
    nav_courses: "నా కోర్సులు",
    nav_progress: "నా పురోగతి",
    nav_quiz: "క్విజ్‌లు & పరీక్షలు",
    nav_cert: "సర్టిఫికెట్లు",
    nav_awards: "అవార్డులు",
    nav_notif: "నోటిఫికేషన్లు",
    nav_calc: "కాలిక్యులేటర్లు",
    nav_safety: "ఆర్థిక భద్రత",
    nav_news: "ఆర్థిక అప్‌డేట్స్",
    nav_profile: "నా ప్రొఫైల్",
    nav_settings: "సెట్టింగ్స్",
    nav_help: "సహాయం",
    promoTitle: "నేర్చుకుంటూ ఉండండి!",
    promoDesc: "మీ ఆర్థిక భవిష్యత్తు ఇక్కడే ప్రారంభమవుతుంది.",
    versionTag: "TARA 2.0 · తెలుగు & ఇంగ్లీష్",
    homeEyebrow: "మీ ఆర్థిక ప్రయాణం",
    homeTitle: "TARA 2.0 కి స్వాగతం",
    homeSubtitle: "డబ్బు గురించి నేర్చుకోండి. మంచి అలవాట్లు పెంచుకోండి. సురక్షిత భవిష్యత్తు నిర్మించుకోండి.",
    homeExploreBtn: "కోర్సులు చూడండి →",
    overviewHeading: "మీ అభ్యాస వివరాలు",
    overviewSub: "మీ ఆర్థిక విద్యా పురోగతిని ఇక్కడ చూడండి.",
    lblAvailCourses: "అందుబాటులో ఉన్న కోర్సులు",
    lblCompCourses: "పూర్తయిన కోర్సులు",
    lblOverallProg: "మొత్తం పురోగతి",
    lblAchievements: "విజయాలు",
    contHeading: "నేర్చుకోవడం కొనసాగించండి",
    contSub: "మీరు ఆపిన చోట నుండి తిరిగి ప్రారంభించండి.",
    viewAllBtn: "అన్నీ చూడండి →",
    certCardTitle: "మాస్టర్ సర్టిఫికెట్",
    certCardDesc: "మీ సర్టిఫికెట్ పొందడానికి అన్ని 50 కోర్సులను పూర్తి చేయండి.",
    topicsHeading: "ఆర్థిక అంశాలను తెలుసుకోండి",
    topicsSub: "ముఖ్యమైన ఆర్థిక అంశాలపై అవగాహన పెంచుకోండి.",
    coursesEyebrow: "నేర్చుకోండి & ఎదగండి",
    coursesHeading: "నా కోర్సులు",
    coursesSub: "50 ఆర్థిక విద్యా కోర్సులను అన్వేషించండి.",
    courseSearchPh: "కోర్సులను వెతకండి...",
    filterAll: "అన్ని కోర్సులు",
    filterNotStarted: "ప్రారంభించనివి",
    filterInProgress: "కొనసాగుతున్నవి",
    filterCompleted: "పూర్తయినవి",
    backToCoursesBtn: "← కోర్సులకు తిరిగి వెళ్లండి",
    progressHeading: "నా పురోగతి",
    progressSub: "మీరు ఎంతవరకు నేర్చుకున్నారో చూడండి.",
    lblProgComp: "పూర్తయినవి",
    lblProgAct: "కొనసాగుతున్నవి",
    lblProgAtt: "క్విజ్ ప్రయత్నాలు",
    lblProgAvg: "సగటు స్కోర్",
    quizHeading: "క్విజ్‌లు & పరీక్షలు",
    quizSub: "ప్రతి కోర్సు క్విజ్ పాస్ అవ్వడానికి కనీసం 70% స్కోర్ చేయండి.",
    quizPrev: "వెనుకకు",
    quizNext: "తదుపరి",
    quizSubmit: "సమర్పించండి",
    certPageHeading: "సర్టిఫికెట్లు",
    certPageSub: "మాస్టర్ సర్టిఫికెట్ పొందడానికి అన్ని 50 కోర్సులను పూర్తి చేయండి.",
    downloadCertBtn: "సర్టిఫికెట్ PDF డౌన్‌లోడ్",
    verifyHeading: "సర్టిఫికెట్ తనిఖీ చేయండి",
    certIdPh: "సర్టిఫికెట్ ID నమోదు చేయండి",
    verifyBtn: "తనిఖీ చేయండి",
    notifHeading: "నోటిఫికేషన్లు",
    calcPageHeading: "ఆర్థిక కాలిక్యులేటర్లు",
    calcPageSub: "ఆర్థిక లెక్కలను సులభంగా అభ్యాసం చేయండి.",
    safetyPageHeading: "ఆర్థిక భద్రత",
    safetyPageSub: "ఆర్థిక మోసాల నుండి మిమ్మల్ని మీరు రక్షించుకోవడం నేర్చుకోండి.",
    newsPageHeading: "ఆర్థిక అప్‌డేట్స్",
    newsPageSub: "బ్యాంకింగ్, UPI మరియు RBI అవగాహన అప్‌డేట్స్.",
    profileHeading: "నా ప్రొఫైల్",
    profileSub: "మీ వివరాలను నిర్వహించండి.",
    lblName: "విద్యార్థి పేరు",
    namePh: "మీ పేరు నమోదు చేయండి",
    lblEmail: "ఇమెయిల్",
    emailPh: "ఇమెయిల్ నమోదు చేయండి",
    lblLang: "భాష / Language",
    saveProfileBtn: "ప్రొఫైల్ సేవ్ చేయండి",
    clearDataBtn: "డేటా రీసెట్ చేయండి",
    settingsHeading: "సెట్టింగ్స్",
    settingsSub: "మీ TARA అనుభవాన్ని మార్చుకోండి.",
    lblTheme: "థీమ్",
    lblAppLang: "యాప్ భాష / App Language",
    helpHeading: "సహాయం",
    faqTitle: "తరచుగా అడిగే ప్రశ్నలు",
    faq1Q: "కోర్సును ఎలా పూర్తి చేయాలి?",
    faq1A: "ఐదు పాఠాలను పూర్తి చేసి, కోర్సు క్విజ్‌లో కనీసం 70% మార్కులు సాధించాలి.",
    faq2Q: "నా వాయిస్‌ను ఎలా రిజిస్టర్ చేయాలి?",
    faq2A: "TARA AI చాట్‌లో Voice Register నొక్కి మీ మాట చెప్పండి. Re-register తో ఎప్పుడైనా మార్చవచ్చు.",
    faq3Q: "నా పురోగతి ఎక్కడ సేవ్ అవుతుంది?",
    faq3A: "మీ డేటా మీ బ్రౌజర్ Local Storage లో సురక్షితంగా సేవ్ అవుతుంది.",
    feedbackTitle: "అభిప్రాయం పంపండి",
    feedbackPh: "మీ అభిప్రాయం రాయండి...",
    sendFeedbackBtn: "పంపండి",
    footerLeft: "© 2026 TARA 2.0 · ఆర్థిక విద్యా వేదిక",
    footerRight: "ఈరోజే నేర్చుకోండి. రేపటిని సురక్షితం చేసుకోండి.",
    aiTitle: "TARA AI సహాయకుడు",
    aiSub: "తెలుగు & ఇంగ్లీష్ వాయిస్ సహాయం",
    aiWelcomeMsg: "నమస్కారం! TARA 2.0 కు స్వాగతం. మీ వాయిస్ రిజిస్టర్ చేసి ప్రశ్నలు అడగండి.",
    chatPh: "ప్రశ్న అడగండి...",
    voiceUnreg: "వాయిస్ రిజిస్టర్ కాలేదు"
  },
  en: {
    htmlLang: "en",
    badge: "EN",
    loaderTagline: "Learn Today. Secure Tomorrow.",
    brandSub: "Financial Learning",
    menuLabel: "MENU",
    accountLabel: "ACCOUNT",
    nav_home: "Home",
    nav_courses: "My Courses",
    nav_progress: "My Progress",
    nav_quiz: "Quizzes & Exams",
    nav_cert: "Certificates",
    nav_awards: "Awards",
    nav_notif: "Notifications",
    nav_calc: "Calculators",
    nav_safety: "Financial Safety",
    nav_news: "Financial Updates",
    nav_profile: "My Profile",
    nav_settings: "Settings",
    nav_help: "Help & Support",
    promoTitle: "Keep Learning!",
    promoDesc: "Your financial future starts here.",
    versionTag: "TARA 2.0 · Telugu & English",
    homeEyebrow: "YOUR FINANCIAL JOURNEY",
    homeTitle: "Welcome to TARA 2.0",
    homeSubtitle: "Learn about money. Build better habits. Create a secure future.",
    homeExploreBtn: "Explore Courses →",
    overviewHeading: "Your Learning Overview",
    overviewSub: "Track your financial education journey.",
    lblAvailCourses: "Available Courses",
    lblCompCourses: "Completed Courses",
    lblOverallProg: "Learning Progress",
    lblAchievements: "Achievements",
    contHeading: "Continue Learning",
    contSub: "Pick up where you left off.",
    viewAllBtn: "View all →",
    certCardTitle: "Master Certificate",
    certCardDesc: "Complete all 50 courses to unlock your certificate.",
    topicsHeading: "Explore Financial Topics",
    topicsSub: "Build knowledge across important money topics.",
    coursesEyebrow: "LEARN & GROW",
    coursesHeading: "My Courses",
    coursesSub: "Explore 50 financial education courses.",
    courseSearchPh: "Search courses...",
    filterAll: "All Courses",
    filterNotStarted: "Not Started",
    filterInProgress: "In Progress",
    filterCompleted: "Completed",
    backToCoursesBtn: "← Back to Courses",
    progressHeading: "My Progress",
    progressSub: "See how far you have come.",
    lblProgComp: "Completed",
    lblProgAct: "In Progress",
    lblProgAtt: "Quiz Attempts",
    lblProgAvg: "Best Average",
    quizHeading: "Quizzes & Exams",
    quizSub: "Score at least 70% to pass each course quiz.",
    quizPrev: "Previous",
    quizNext: "Next",
    quizSubmit: "Submit Quiz",
    certPageHeading: "Certificates",
    certPageSub: "Complete all 50 courses to earn your Master Certificate.",
    downloadCertBtn: "Download Certificate PDF",
    verifyHeading: "Verify a Certificate",
    certIdPh: "Enter Certificate ID",
    verifyBtn: "Verify",
    notifHeading: "Notifications",
    calcPageHeading: "Financial Calculators",
    calcPageSub: "Practice financial concepts.",
    safetyPageHeading: "Financial Safety",
    safetyPageSub: "Learn to protect yourself from financial fraud.",
    newsPageHeading: "Financial Updates",
    newsPageSub: "Financial awareness, banking and RBI updates.",
    profileHeading: "My Profile",
    profileSub: "Manage your learning identity.",
    lblName: "Student Name",
    namePh: "Enter your name",
    lblEmail: "Email",
    emailPh: "Enter email",
    lblLang: "Language / భాష",
    saveProfileBtn: "Save Profile",
    clearDataBtn: "Delete Demo Data",
    settingsHeading: "Settings",
    settingsSub: "Personalize your TARA experience.",
    lblTheme: "Appearance",
    lblAppLang: "App Language / యాప్ భాష",
    helpHeading: "Help & Support",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "How do I complete a course?",
    faq1A: "Complete all five lessons and pass the course quiz with at least 70%.",
    faq2Q: "How do I register my voice?",
    faq2A: "Open TARA AI, click Voice Register and speak your passphrase. Use Re-register anytime.",
    faq3Q: "Where is my progress saved?",
    faq3A: "Your progress is saved in this browser's Local Storage.",
    feedbackTitle: "Send Feedback",
    feedbackPh: "Write your feedback...",
    sendFeedbackBtn: "Submit Feedback",
    footerLeft: "© 2026 TARA 2.0 · Financial Education Demo",
    footerRight: "Learn Today. Secure Tomorrow.",
    aiTitle: "TARA AI Assistant",
    aiSub: "Telugu & English Voice Support",
    aiWelcomeMsg: "Hello! Welcome to TARA 2.0. Register your voice and ask your question.",
    chatPh: "Ask a financial question...",
    voiceUnreg: "Voice not registered"
  }
};

const topicCategories = {
  te: [
    { icon: "🏦", title: "బ్యాంకింగ్ & ఖాతాలు", desc: "సేవింగ్స్, కరెంట్, FD, RD మరియు RBI నియమాలు.", filter: "Bank" },
    { icon: "📱", title: "డిజిటల్ పేమెంట్స్ & UPI", desc: "సురక్షిత UPI లావాదేవీలు, కార్డులు మరియు మొబైల్ బ్యాంకింగ్.", filter: "Digital" },
    { icon: "🛡️", title: "మోసాలు & సైబర్ భద్రత", desc: "ఫిషింగ్, నకిలీ కాల్స్ మరియు స్కామ్‌ల నుండి రక్షణ.", filter: "Safety" },
    { icon: "📊", title: "రుణాలు & క్రెడిట్ స్కోర్", desc: "EMIలు, వడ్డీ రేట్లు మరియు CIBIL స్కోర్ నిర్వహణ.", filter: "Loan" },
    { icon: "📈", title: "పెట్టుబడులు & SIP", desc: "మ్యూచువల్ ఫండ్స్, PPF, NPS మరియు సంపద వృద్ధి.", filter: "Investment" },
    { icon: "🧾", title: "పన్నులు & బీమా", desc: "ఆదాయపు పన్ను ప్రాథమికాలు, ఆరోగ్య మరియు టర్మ్ బీమా.", filter: "Insurance" }
  ],
  en: [
    { icon: "🏦", title: "Banking & Accounts", desc: "Savings, Current, FD, RD, and RBI banking rules.", filter: "Bank" },
    { icon: "📱", title: "Digital Payments & UPI", desc: "Safe UPI transactions, cards, and mobile banking.", filter: "Digital" },
    { icon: "🛡️", title: "Fraud & Cyber Safety", desc: "Protect yourself from phishing, fake calls, and scams.", filter: "Safety" },
    { icon: "📊", title: "Loans & Credit Score", desc: "Manage EMIs, interest rates, and CIBIL score.", filter: "Loan" },
    { icon: "📈", title: "Investments & SIP", desc: "Mutual funds, PPF, NPS, and wealth building.", filter: "Investment" },
    { icon: "🧾", title: "Tax & Insurance", desc: "Income tax basics, health, and term insurance.", filter: "Insurance" }
  ]
};

const achievementsData = [
  { id: "first_step", icon: "🌱", teTitle: "మొదటి అడుగు", enTitle: "First Step", teDesc: "మొదటి పాఠాన్ని పూర్తి చేయండి.", enDesc: "Complete your first lesson.", req: (s) => getTotalCompletedLessons(s) >= 1 },
  { id: "course_1", icon: "🏅", teTitle: "కోర్సు పూర్తి", enTitle: "Course Finisher", teDesc: "1 కోర్సు పూర్తి చేసి క్విజ్ పాస్ అవ్వండి.", enDesc: "Complete 1 course and pass its quiz.", req: (s) => s.completedCourses.length >= 1 },
  { id: "safety_pro", icon: "🛡️", teTitle: "సైబర్ స్మార్ట్", enTitle: "Cyber Smart", teDesc: "5 కోర్సులు పూర్తి చేయండి.", enDesc: "Complete 5 financial courses.", req: (s) => s.completedCourses.length >= 5 },
  { id: "quiz_ace", icon: "🎯", teTitle: "క్విజ్ మాస్టర్", enTitle: "Quiz Master", teDesc: "90% లేదా అంతకంటే ఎక్కువ స్కోర్ చేయండి.", enDesc: "Score 90% or above in any quiz.", req: (s) => Object.values(s.quizScores).some((v) => v >= 90) },
  { id: "halfway", icon: "🚀", teTitle: "సగం ప్రయాణం", enTitle: "Halfway Hero", teDesc: "25 కోర్సులు పూర్తి చేయండి.", enDesc: "Complete 25 financial courses.", req: (s) => s.completedCourses.length >= 25 },
  { id: "master", icon: "👑", teTitle: "తారా మాస్టర్", enTitle: "TARA Master", teDesc: "50 కోర్సులు పూర్తి చేసి మాస్టర్ సర్టిఫికెట్ పొందండి.", enDesc: "Complete all 50 courses.", req: (s) => s.completedCourses.length >= 50 }
];

const safetyGuides = {
  te: [
    { icon: "🔐", title: "OTP, PIN లేదా CVV ఎవరికీ చెప్పవద్దు", desc: "బ్యాంక్ లేదా RBI అధికారులు ఎప్పుడూ OTP, ATM PIN, UPI PIN లేదా CVV అడగరు." },
    { icon: "📲", title: "UPI కలెక్ట్ రిక్వెస్ట్ జాగ్రత్త", desc: "డబ్బు అందుకోవడానికి ఎప్పుడూ UPI PIN అవసరం లేదు. PIN ఎంటర్ చేస్తే ఖాతా నుండి డబ్బు కట్ అవుతుంది." },
    { icon: "🔗", title: "ఫిషింగ్ లింక్‌లపై క్లిక్ చేయవద్దు", desc: "KYC అప్‌డేట్ లేదా బహుమతి పేరుతో వచ్చే అనుమానాస్పద SMS/WhatsApp లింక్‌లను తెరవవద్దు." },
    { icon: "📞", title: "నకిలీ కాల్స్ జాగ్రత్త", desc: "వీడియో కాల్‌లో అరెస్ట్ లేదా డబ్బు డిమాండ్ చేసే కాల్స్‌ను వెంటనే కట్ చేయండి." },
    { icon: "🌐", title: "సురక్షిత నెట్‌వర్క్ వాడండి", desc: "పబ్లిక్ వై-ఫైలో బ్యాంకింగ్ చేయవద్దు. HTTPS ఉన్న సురక్షిత వెబ్‌సైట్‌లనే వాడండి." },
    { icon: "🚨", title: "సైబర్ హెల్ప్‌లైన్: 1930", desc: "ఆర్థిక మోసం జరిగితే వెంటనే 1930 కు కాల్ చేయండి లేదా cybercrime.gov.in లో ఫిర్యాదు చేయండి." }
  ],
  en: [
    { icon: "🔐", title: "Never Share OTP, PIN or CVV", desc: "Banks or RBI officials never ask for your OTP, ATM PIN, UPI PIN, or card CVV." },
    { icon: "📲", title: "UPI Collect Request Trap", desc: "You never need to enter your UPI PIN to receive money." },
    { icon: "🔗", title: "Beware of Phishing Links", desc: "Do not click suspicious SMS or WhatsApp links claiming KYC or prize updates." },
    { icon: "📞", title: "Fake Police / Digital Arrest Calls", desc: "Disconnect suspicious video or threat calls immediately." },
    { icon: "🌐", title: "Use Secure Networks & HTTPS", desc: "Avoid banking on public Wi-Fi and verify HTTPS before paying." },
    { icon: "🚨", title: "National Cyber Helpline: 1930", desc: "Call 1930 or visit cybercrime.gov.in immediately if fraud occurs." }
  ]
};

const newsUpdates = {
  te: [
    { tag: "RBI హెచ్చరిక", date: "2026 అప్‌డేట్", title: "డిజిటల్ చెల్లింపులకు అదనపు భద్రతా ధృవీకరణ", body: "ఆన్‌లైన్ లావాదేవీల భద్రత కోసం అదనపు ధృవీకరణ నియమాలు కఠినంగా అమలవుతున్నాయి." },
    { tag: "UPI అప్‌డేట్", date: "2026 అప్‌డేట్", title: "UPI లైట్ ద్వారా వేగవంతమైన చిన్న చెల్లింపులు", body: "చిన్న మొత్తాల చెల్లింపుల కోసం UPI లైట్ వాలెట్ వేగంగా మరియు సురక్షితంగా పనిచేస్తుంది." },
    { tag: "సైబర్ భద్రత", date: "అవగాహన", title: "మోసం జరిగితే వెంటనే 1930 ను సంప్రదించండి", body: "మొదటి గంటలోపు ఫిర్యాదు చేస్తే మోసగాళ్ల ఖాతాలను నిలిపివేసే అవకాశం ఉంటుంది." },
    { tag: "పొదుపు", date: "ఆర్థిక సూచన", title: "6 నెలల అత్యవసర నిధి సిద్ధం చేసుకోండి", body: "కనీసం 6 నెలల ఖర్చులకు సరిపడా అత్యవసర నిధిని సేవింగ్స్ లేదా లిక్విడ్ FDలో ఉంచాలి." }
  ],
  en: [
    { tag: "RBI ALERT", date: "2026 Update", title: "Additional Authentication for Digital Payments", body: "Domestic online payments follow strict multi-factor security guidelines." },
    { tag: "UPI UPDATE", date: "2026 Update", title: "Fast Small-Value Payments via UPI Lite", body: "UPI Lite enables quick daily small-value transactions." },
    { tag: "CYBER SAFETY", date: "Awareness", title: "Report Financial Fraud Immediately on 1930", body: "Prompt reporting helps freeze fraudulent fund transfers quickly." },
    { tag: "SAVINGS", date: "Financial Tip", title: "Maintain a 6-Month Emergency Fund", body: "Keep at least 6 months of essential expenses in liquid savings." }
  ]
};

let state = {
  profile: { name: "విద్యార్థి", email: "", language: "te" },
  theme: "dark",
  lessonProgress: {},
  completedCourses: [],
  quizScores: {},
  quizAttempts: 0,
  notifications: [
    { id: 1, teText: "TARA 2.0 కు స్వాగతం! మీ వాయిస్‌ను రిజిస్టర్ చేసి ప్రశ్నలు అడగండి.", enText: "Welcome to TARA 2.0! Register your voice and start learning.", time: "Now" },
    { id: 2, teText: "భద్రతా సూచన: మీ UPI PIN లేదా OTP ఎవరికీ చెప్పవద్దు.", enText: "Safety Tip: Never share your UPI PIN or OTP with anyone.", time: "Today" }
  ],
  certificateId: "TARA-2026-" + Math.floor(100000 + Math.random() * 900000),
  voiceProfile: {
    registered: false,
    passphrase: "",
    avgPitchScore: 0,
    registeredAt: null
  }
};

let currentPageId = "homePage";
let currentCourseIndex = 0;
let currentLessonIndex = 0;
let activeQuizCourse = null;
let quizQuestions = [];
let quizCurrentIdx = 0;
let quizUserAnswers = {};
let speechEnabled = true;

function getLang() {
  return state.profile.language === "en" ? "en" : "te";
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = {
        ...state,
        ...parsed,
        profile: { ...state.profile, ...(parsed.profile || {}) },
        voiceProfile: { ...state.voiceProfile, ...(parsed.voiceProfile || {}) }
      };
    }
  } catch (e) {
    console.warn("Storage load failed:", e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Storage save failed:", e);
  }
}

function showToast(msg) {
  const container = $("toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function getTotalCompletedLessons(s = state) {
  return Object.values(s.lessonProgress).reduce((sum, arr) => sum + (arr ? arr.length : 0), 0);
}

function getPageTitleText(pageId, lang = getLang()) {
  const map = {
    te: {
      homePage: "హోమ్",
      coursesPage: "నా కోర్సులు",
      lessonPage: "పాఠం",
      progressPage: "నా పురోగతి",
      quizPage: "క్విజ్‌లు & పరీక్షలు",
      certificatePage: "సర్టిఫికెట్లు",
      notificationsPage: "నోటిఫికేషన్లు",
      calculatorsPage: "ఆర్థిక కాలిక్యులేటర్లు",
      safetyPage: "ఆర్థిక భద్రత",
      newsPage: "ఆర్థిక అప్‌డేట్స్",
      profilePage: "నా ప్రొఫైల్",
      settingsPage: "సెట్టింగ్స్",
      helpPage: "సహాయం"
    },
    en: {
      homePage: "Home",
      coursesPage: "My Courses",
      lessonPage: "Lesson",
      progressPage: "My Progress",
      quizPage: "Quizzes & Exams",
      certificatePage: "Certificates",
      notificationsPage: "Notifications",
      calculatorsPage: "Financial Calculators",
      safetyPage: "Financial Safety",
      newsPage: "Financial Updates",
      profilePage: "My Profile",
      settingsPage: "Settings",
      helpPage: "Help & Support"
    }
  };
  return (map[lang] && map[lang][pageId]) || (lang === "en" ? "Home" : "హోమ్");
}

function applyLanguage(lang) {
  const cleanLang = lang === "en" ? "en" : "te";
  state.profile.language = cleanLang;
  const t = UI_STRINGS[cleanLang];
  document.documentElement.lang = t.htmlLang;

  if ($("languageToggle")) $("languageToggle").textContent = t.badge;
  if ($("languageSelect")) $("languageSelect").value = cleanLang;
  if ($("studentLanguage")) $("studentLanguage").value = cleanLang;

  const setText = (id, val) => { if ($(id)) $(id).textContent = val; };
  const setPh = (id, val) => { if ($(id)) $(id).placeholder = val; };

  setText("loaderTagline", t.loaderTagline);
  setText("brandSub", t.brandSub);
  setText("menuLabel", t.menuLabel);
  setText("accountLabel", t.accountLabel);
  setText("promoTitle", t.promoTitle);
  setText("promoDesc", t.promoDesc);
  setText("versionTag", t.versionTag);
  setText("homeEyebrow", t.homeEyebrow);
  if ($("homeTitle")) $("homeTitle").innerHTML = `${t.homeTitle} <span>✦</span>`;
  setText("homeSubtitle", t.homeSubtitle);
  setText("homeExploreBtn", t.homeExploreBtn);
  setText("overviewHeading", t.overviewHeading);
  setText("overviewSub", t.overviewSub);
  setText("lblAvailCourses", t.lblAvailCourses);
  setText("lblCompCourses", t.lblCompCourses);
  setText("lblOverallProg", t.lblOverallProg);
  setText("lblAchievements", t.lblAchievements);
  setText("contHeading", t.contHeading);
  setText("contSub", t.contSub);
  setText("viewAllBtn", t.viewAllBtn);
  setText("certCardTitle", t.certCardTitle);
  setText("certCardDesc", t.certCardDesc);
  setText("topicsHeading", t.topicsHeading);
  setText("topicsSub", t.topicsSub);
  setText("coursesEyebrow", t.coursesEyebrow);
  setText("coursesHeading", t.coursesHeading);
  setText("coursesSub", t.coursesSub);
  setPh("courseSearch", t.courseSearchPh);
  setText("backToCoursesBtn", t.backToCoursesBtn);
  setText("progressHeading", t.progressHeading);
  setText("progressSub", t.progressSub);
  setText("lblProgComp", t.lblProgComp);
  setText("lblProgAct", t.lblProgAct);
  setText("lblProgAtt", t.lblProgAtt);
  setText("lblProgAvg", t.lblProgAvg);
  setText("quizHeading", t.quizHeading);
  setText("quizSub", t.quizSub);
  setText("quizPrevious", t.quizPrev);
  setText("quizNext", t.quizNext);
  setText("quizSubmit", t.quizSubmit);
  setText("certPageHeading", t.certPageHeading);
  setText("certPageSub", t.certPageSub);
  setText("downloadCertBtn", t.downloadCertBtn);
  setText("verifyHeading", t.verifyHeading);
  setPh("certificateIdInput", t.certIdPh);
  setText("verifyCertificate", t.verifyBtn);
  setText("notifHeading", t.notifHeading);
  setText("calcPageHeading", t.calcPageHeading);
  setText("calcPageSub", t.calcPageSub);
  setText("safetyPageHeading", t.safetyPageHeading);
  setText("safetyPageSub", t.safetyPageSub);
  setText("newsPageHeading", t.newsPageHeading);
  setText("newsPageSub", t.newsPageSub);
  setText("profileHeading", t.profileHeading);
  setText("profileSub", t.profileSub);
  setText("lblName", t.lblName);
  setPh("studentName", t.namePh);
  setText("lblEmail", t.lblEmail);
  setPh("studentEmail", t.emailPh);
  setText("lblLang", t.lblLang);
  setText("saveProfileBtn", t.saveProfileBtn);
  setText("clearLocalData", t.clearDataBtn);
  setText("settingsHeading", t.settingsHeading);
  setText("settingsSub", t.settingsSub);
  setText("lblTheme", t.lblTheme);
  setText("lblAppLang", t.lblAppLang);
  setText("helpHeading", t.helpHeading);
  setText("faqTitle", t.faqTitle);
  setText("faq1Q", t.faq1Q);
  setText("faq1A", t.faq1A);
  setText("faq2Q", t.faq2Q);
  setText("faq2A", t.faq2A);
  setText("faq3Q", t.faq3Q);
  setText("faq3A", t.faq3A);
  setText("feedbackTitle", t.feedbackTitle);
  setPh("feedbackMessage", t.feedbackPh);
  setText("sendFeedbackBtn", t.sendFeedbackBtn);
  setText("footerLeft", t.footerLeft);
  setText("footerRight", t.footerRight);
  setText("aiTitle", t.aiTitle);
  setText("aiSub", t.aiSub);
  setText("aiWelcomeMsg", t.aiWelcomeMsg);
  setPh("chatInput", t.chatPh);
  if ($("pageTitle")) $("pageTitle").textContent = getPageTitleText(currentPageId, cleanLang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  if ($("courseFilter")) {
    const opts = $("courseFilter").options;
    if (opts[0]) opts[0].text = t.filterAll;
    if (opts[1]) opts[1].text = t.filterNotStarted;
    if (opts[2]) opts[2].text = t.filterInProgress;
    if (opts[3]) opts[3].text = t.filterCompleted;
  }

  updateVoiceStatusLabel();
  saveState();

  // Re-render active view in selected language
  if (currentPageId === "homePage") renderDashboard();
  if (currentPageId === "coursesPage") renderCourses();
  if (currentPageId === "lessonPage") renderLessonView();
  if (currentPageId === "progressPage") renderProgressPage();
  if (currentPageId === "quizPage") renderQuizList();
  if (currentPageId === "certificatePage") renderCertificatePage();
  if (currentPageId === "notificationsPage") renderNotifications();
  if (currentPageId === "calculatorsPage") renderCalculator($("calculatorType").value);
  if (currentPageId === "safetyPage") renderSafety();
  if (currentPageId === "newsPage") renderNews();
}

function navigateTo(pageId) {
  currentPageId = pageId;
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  const target = $(pageId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageId);
  });

  if ($("pageTitle")) $("pageTitle").textContent = getPageTitleText(pageId, getLang());
  if ($("sidebar")) $("sidebar").classList.remove("open");

  if (pageId === "homePage") renderDashboard();
  if (pageId === "coursesPage") renderCourses();
  if (pageId === "progressPage") renderProgressPage();
  if (pageId === "quizPage") renderQuizList();
  if (pageId === "certificatePage") renderCertificatePage();
  if (pageId === "notificationsPage") renderNotifications();
  if (pageId === "calculatorsPage") renderCalculator($("calculatorType").value);
  if (pageId === "safetyPage") renderSafety();
  if (pageId === "newsPage") renderNews();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function applyTheme(theme) {
  state.theme = theme;
  if (theme === "system") {
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    document.documentElement.setAttribute("data-theme", prefersLight ? "light" : "dark");
  } else {
    document.documentElement.setAttribute("data-theme", theme);
  }
  if ($("themeSelect")) $("themeSelect").value = theme;
  saveState();
}

function renderDashboard() {
  const lang = getLang();
  const total = coursesList.length;
  const completed = state.completedCourses.length;
  const doneLessons = getTotalCompletedLessons();
  const pct = Math.min(100, Math.round((doneLessons / (total * 5)) * 100));
  const unlockedBadges = achievementsData.filter((a) => a.req(state)).length;

  if ($("totalCourses")) $("totalCourses").textContent = total;
  if ($("completedCourses")) $("completedCourses").textContent = completed;
  if ($("overallProgress")) $("overallProgress").textContent = `${pct}%`;
  if ($("achievementCount")) $("achievementCount").textContent = `${unlockedBadges}/${achievementsData.length}`;

  if ($("certificateProgressBar")) $("certificateProgressBar").style.width = `${(completed / total) * 100}%`;
  if ($("certificateProgressText")) {
    $("certificateProgressText").textContent = lang === "en"
      ? `${completed} of ${total} courses completed`
      : `${completed} / ${total} కోర్సులు పూర్తయ్యాయి`;
  }

  const mini = document.querySelector(".profile-mini");
  if (mini && state.profile.name) mini.textContent = state.profile.name.charAt(0).toUpperCase();

  const contEl = $("continueLearning");
  if (contEl) {
    const activeIndices = Object.keys(state.lessonProgress)
      .map(Number)
      .filter((idx) => !state.completedCourses.includes(idx) && state.lessonProgress[idx].length > 0);

    if (activeIndices.length === 0) {
      contEl.innerHTML = lang === "en"
        ? `<div class="empty-state"><p>Start with <strong>${coursesList[0]}</strong>!</p><button class="primary-btn" style="margin-top:12px" onclick="openCourse(0)">Start Course 1 →</button></div>`
        : `<div class="empty-state"><p><strong>${coursesList[0]}</strong> తో మొదలుపెట్టండి!</p><button class="primary-btn" style="margin-top:12px" onclick="openCourse(0)">కోర్సు 1 ప్రారంభించండి →</button></div>`;
    } else {
      contEl.innerHTML = activeIndices.slice(0, 3).map((idx) => {
        const done = state.lessonProgress[idx].length;
        const p = Math.round((done / 5) * 100);
        return `
          <div class="course-card" style="padding:15px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong>${idx + 1}. ${coursesList[idx]}</strong>
              <span style="font-size:11px;color:var(--secondary)">${done}/5 ${lang === "en" ? "Lessons" : "పాఠాలు"}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
            <button class="secondary-btn" onclick="openCourse(${idx})">${lang === "en" ? "Continue →" : "కొనసాగించండి →"}</button>
          </div>`;
      }).join("");
    }
  }

  const topicGrid = $("topicGrid");
  if (topicGrid) {
    topicGrid.innerHTML = topicCategories[lang].map((t) => `
      <div class="topic-card" style="cursor:pointer" onclick="filterByTopic('${t.filter}')">
        <div class="course-icon">${t.icon}</div>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
      </div>
    `).join("");
  }
}

window.filterByTopic = function (keyword) {
  navigateTo("coursesPage");
  if ($("courseSearch")) {
    $("courseSearch").value = keyword;
    renderCourses();
  }
};

function getCourseStatus(idx) {
  if (state.completedCourses.includes(idx)) return "completed";
  if (state.lessonProgress[idx] && state.lessonProgress[idx].length > 0) return "inProgress";
  return "notStarted";
}

function renderCourses() {
  const lang = getLang();
  const grid = $("courseGrid");
  if (!grid) return;

  const query = ($("courseSearch")?.value || "").toLowerCase().trim();
  const filter = $("courseFilter")?.value || "all";

  const filtered = coursesList
    .map((title, idx) => ({ title, idx, status: getCourseStatus(idx) }))
    .filter((c) => {
      const matchesSearch = c.title.toLowerCase().includes(query) || `course ${c.idx + 1}`.includes(query);
      const matchesFilter = filter === "all" || c.status === filter;
      return matchesSearch && matchesFilter;
    });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">${lang === "en" ? "No matching courses found." : "సరిపోయే కోర్సులు ఏవీ లేవు."}</div>`;
    return;
  }

  grid.innerHTML = filtered.map((c) => {
    const lessonsDone = (state.lessonProgress[c.idx] || []).length;
    const pct = c.status === "completed" ? 100 : Math.round((lessonsDone / 5) * 100);
    const badgeColor = c.status === "completed" ? "var(--secondary)" : c.status === "inProgress" ? "var(--gold)" : "var(--muted)";
    const badgeText = lang === "en"
      ? (c.status === "completed" ? "✓ Completed" : c.status === "inProgress" ? "In Progress" : "Not Started")
      : (c.status === "completed" ? "✓ పూర్తయింది" : c.status === "inProgress" ? "కొనసాగుతోంది" : "ప్రారంభించలేదు");
    const btnText = lang === "en"
      ? (c.status === "completed" ? "Review Course" : lessonsDone > 0 ? "Continue Learning" : "Start Course")
      : (c.status === "completed" ? "మళ్లీ చూడండి" : lessonsDone > 0 ? "కొనసాగించండి" : "కోర్సు ప్రారంభించండి");

    return `
      <div class="course-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div class="course-icon">📘</div>
          <span style="font-size:11px;font-weight:700;color:${badgeColor}">${badgeText}</span>
        </div>
        <h3>${c.idx + 1}. ${c.title}</h3>
        <p>${lang === "en" ? `Learn core concepts and practical habits in ${c.title}.` : `${c.title} గురించి ముఖ్యమైన విషయాలు మరియు సురక్షిత ఆర్థిక అలవాట్లు నేర్చుకోండి.`}</p>
        <div class="course-meta">
          <span>${lang === "en" ? "5 Lessons · 1 Quiz" : "5 పాఠాలు · 1 క్విజ్"}</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <button class="primary-btn" onclick="openCourse(${c.idx})">${btnText}</button>
      </div>
    `;
  }).join("");
}

function generateLessonContent(courseTitle, lessonNum, lang = getLang()) {
  if (lang === "en") {
    const enTopics = [
      { heading: `Lesson 1: Introduction to ${courseTitle}`, body: `Understanding <strong>${courseTitle}</strong> helps you build strong financial habits and make safe money choices.` },
      { heading: `Lesson 2: Key Rules & Working`, body: `Always verify official guidelines, charges, and terms related to <strong>${courseTitle}</strong>.` },
      { heading: `Lesson 3: Practical Example`, body: `Consistent planning and budgeting help apply <strong>${courseTitle}</strong> in everyday life.` },
      { heading: `Lesson 4: Avoiding Mistakes & Fraud`, body: `Stay alert against unverified links, fake calls, and unrealistic return promises in <strong>${courseTitle}</strong>.` },
      { heading: `Lesson 5: Summary & Quiz`, body: `You have completed all lessons for <strong>${courseTitle}</strong>. Pass the quiz with 70% or above.` }
    ];
    return enTopics[lessonNum] || enTopics[0];
  }

  const teTopics = [
    { heading: `పాఠం 1: ${courseTitle} పరిచయం`, body: `<strong>${courseTitle}</strong> గురించి సరైన అవగాహన పొదుపు మరియు సురక్షిత ఆర్థిక నిర్ణయాలకు ఎంతో అవసరం.` },
    { heading: `పాఠం 2: నియమాలు మరియు పనితీరు`, body: `<strong>${courseTitle}</strong> కు సంబంధించిన నిబంధనలు, రుసుములు మరియు అధికారిక వివరాలను సరిచూసుకోవాలి.` },
    { heading: `పాఠం 3: ఆచరణాత్మక ఉదాహరణ`, body: `క్రమశిక్షణతో కూడిన పొదుపు ద్వారా <strong>${courseTitle}</strong> నియమాలను రోజువారీ జీవితంలో పాటించవచ్చు.` },
    { heading: `పాఠం 4: తప్పిదాలు మరియు మోసాల నివారణ`, body: `<strong>${courseTitle}</strong> విషయంలో అనధికార లింక్‌లు మరియు నకిలీ కాల్స్ పట్ల జాగ్రత్తగా ఉండాలి.` },
    { heading: `పాఠం 5: సారాంశం మరియు క్విజ్`, body: `<strong>${courseTitle}</strong> పాఠాలు పూర్తయ్యాయి. క్విజ్‌లో కనీసం 70% మార్కులు సాధించండి.` }
  ];
  return teTopics[lessonNum] || teTopics[0];
}

window.openCourse = function (courseIdx, lessonIdx = 0) {
  currentCourseIndex = courseIdx;
  currentLessonIndex = lessonIdx;
  navigateTo("lessonPage");
  renderLessonView();
};

function renderLessonView() {
  const lang = getLang();
  const container = $("lessonContent");
  if (!container) return;

  const title = coursesList[currentCourseIndex];
  const doneArr = state.lessonProgress[currentCourseIndex] || [];
  const lessonData = generateLessonContent(title, currentLessonIndex, lang);
  const isLessonDone = doneArr.includes(currentLessonIndex);

  container.innerHTML = `
    <div class="lesson-layout">
      <div class="lesson-sidebar">
        <span class="eyebrow">${lang === "en" ? `COURSE ${currentCourseIndex + 1} OF 50` : `కోర్సు ${currentCourseIndex + 1} / 50`}</span>
        <h3 style="margin:8px 0 15px">${title}</h3>
        ${[0, 1, 2, 3, 4].map((i) => `
          <button class="lesson-item ${i === currentLessonIndex ? "active" : ""}" onclick="openCourse(${currentCourseIndex}, ${i})">
            ${doneArr.includes(i) ? "✓" : "○"} ${lang === "en" ? `Lesson ${i + 1}` : `పాఠం ${i + 1}`}
          </button>
        `).join("")}
        <button class="primary-btn" style="width:100%;margin-top:18px;background:var(--secondary)" onclick="startQuiz(${currentCourseIndex})">
          ✎ ${lang === "en" ? "Take Quiz" : "క్విజ్ రాయండి"}
        </button>
      </div>
      <div class="lesson-reading">
        <span class="eyebrow">${lang === "en" ? `LESSON ${currentLessonIndex + 1} OF 5` : `పాఠం ${currentLessonIndex + 1} / 5`}</span>
        <h2>${lessonData.heading}</h2>
        <p>${lessonData.body}</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:30px">
          <button class="primary-btn" onclick="completeCurrentLesson()">
            ${isLessonDone
              ? (lang === "en" ? "✓ Lesson Completed" : "✓ పాఠం పూర్తయింది")
              : (lang === "en" ? "Mark Lesson Complete" : "పాఠం పూర్తయినట్లు గుర్తించండి")}
          </button>
          ${currentLessonIndex < 4
            ? `<button class="secondary-btn" onclick="openCourse(${currentCourseIndex}, ${currentLessonIndex + 1})">${lang === "en" ? "Next Lesson →" : "తదుపరి పాఠం →"}</button>`
            : `<button class="primary-btn" style="background:var(--secondary)" onclick="startQuiz(${currentCourseIndex})">${lang === "en" ? "Proceed to Quiz →" : "క్విజ్‌కు వెళ్లండి →"}</button>`
          }
        </div>
      </div>
    </div>
  `;
}

window.completeCurrentLesson = function () {
  if (!state.lessonProgress[currentCourseIndex]) state.lessonProgress[currentCourseIndex] = [];
  if (!state.lessonProgress[currentCourseIndex].includes(currentLessonIndex)) {
    state.lessonProgress[currentCourseIndex].push(currentLessonIndex);
    saveState();
    showToast(getLang() === "en" ? `Lesson ${currentLessonIndex + 1} completed!` : `పాఠం ${currentLessonIndex + 1} పూర్తయింది!`);
  }
  renderLessonView();
};

function buildQuestionsForCourse(courseIdx, lang = getLang()) {
  const title = coursesList[courseIdx];
  if (lang === "en") {
    return [
      { q: `What is the goal of learning "${title}"?`, options: ["Making safe, informed financial decisions", "Sharing PINs with strangers", "Spending without a budget", "Ignoring bank alerts"], ans: 0 },
      { q: "Which institution regulates banking and payment systems in India?", options: ["TRAI", "Reserve Bank of India (RBI)", "IRCTC", "FSSAI"], ans: 1 },
      { q: "Should you ever share your OTP or UPI PIN?", options: ["Yes on phone call", "When asked on WhatsApp", "Never share OTP or PIN", "Via public chat"], ans: 2 },
      { q: "Do you need to enter UPI PIN to receive money?", options: ["Yes", "No, entering PIN deducts money", "Sometimes", "Not sure"], ans: 1 },
      { q: "What is India's cyber crime helpline number for financial fraud?", options: ["100", "108", "1930", "101"], ans: 2 }
    ];
  }
  return [
    { q: `"${title}" నేర్చుకోవడం వల్ల ప్రధాన ప్రయోజనం ఏమిటి?`, options: ["సురక్షితమైన మరియు తెలివైన ఆర్థిక నిర్ణయాలు తీసుకోవడం", "పాస్‌వర్డ్‌లు ఇతరులకు చెప్పడం", "బడ్జెట్ లేకుండా ఖర్చు చేయడం", "బ్యాంక్ అలర్ట్‌లను పట్టించుకోకపోవడం"], ans: 0 },
    { q: "భారతదేశంలో బ్యాంకులు మరియు చెల్లింపు వ్యవస్థలను నియంత్రించే సంస్థ ఏది?", options: ["TRAI", "రిజర్వ్ బ్యాంక్ ఆఫ్ ఇండియా (RBI)", "IRCTC", "FSSAI"], ans: 1 },
    { q: "OTP లేదా UPI PIN ఎవరికైనా చెప్పవచ్చా?", options: ["అవును, కాల్ చేస్తే చెప్పాలి", "అవసరమైనప్పుడు చెప్పాలి", "ఎప్పుడూ చెప్పకూడదు", "SMS ద్వారా పంపాలి"], ans: 2 },
    { q: "డబ్బు అందుకోవడానికి UPI PIN ఎంటర్ చేయాల్సిన అవసరం ఉందా?", options: ["అవును", "లేదు, PIN ఎంటర్ చేస్తే డబ్బు కట్ అవుతుంది", "కొన్నిసార్లు అవసరం", "తెలియదు"], ans: 1 },
    { q: "ఆర్థిక మోసం జరిగితే వెంటనే సంప్రదించాల్సిన హెల్ప్‌లైన్ నంబర్ ఏది?", options: ["100", "108", "1930", "101"], ans: 2 }
  ];
}

function renderQuizList() {
  const lang = getLang();
  const list = $("quizList");
  const container = $("quizContainer");
  if (container) container.classList.add("hidden");
  if (!list) return;
  list.classList.remove("hidden");

  list.innerHTML = coursesList.map((title, idx) => {
    const best = state.quizScores[idx];
    const passed = best !== undefined && best >= 70;
    const statusLabel = best !== undefined
      ? (lang === "en" ? `Best: ${best}%` : `గరిష్ట స్కోర్: ${best}%`)
      : (lang === "en" ? "Not Attempted" : "రాయలేదు");
    const btnLabel = passed
      ? (lang === "en" ? "Retake Quiz" : "మళ్లీ రాయండి")
      : (lang === "en" ? "Start Quiz" : "క్విజ్ ప్రారంభించండి");

    return `
      <div class="course-card">
        <div style="display:flex;justify-content:space-between">
          <div class="course-icon">✎</div>
          <span style="font-size:11px;font-weight:700;color:${passed ? "var(--secondary)" : "var(--muted)"}">${statusLabel}</span>
        </div>
        <h3>${idx + 1}. ${title}</h3>
        <p>${lang === "en" ? "5 Questions · Pass Mark: 70%" : "5 ప్రశ్నలు · ఉత్తీర్ణత: 70%"}</p>
        <button class="primary-btn" onclick="startQuiz(${idx})">${btnLabel}</button>
      </div>
    `;
  }).join("");
}

window.startQuiz = function (courseIdx) {
  navigateTo("quizPage");
  activeQuizCourse = courseIdx;
  quizQuestions = buildQuestionsForCourse(courseIdx, getLang());
  quizCurrentIdx = 0;
  quizUserAnswers = {};

  if ($("quizList")) $("quizList").classList.add("hidden");
  if ($("quizContainer")) $("quizContainer").classList.remove("hidden");
  if ($("quizResult")) $("quizResult").innerHTML = "";
  if ($("quizTitle")) $("quizTitle").textContent = `${coursesList[courseIdx]} - ${getLang() === "en" ? "Quiz" : "క్విజ్"}`;

  renderQuizQuestion();
};

function renderQuizQuestion() {
  const lang = getLang();
  const qObj = quizQuestions[quizCurrentIdx];
  const total = quizQuestions.length;

  if ($("quizCounter")) {
    $("quizCounter").textContent = lang === "en"
      ? `Question ${quizCurrentIdx + 1} of ${total}`
      : `ప్రశ్న ${quizCurrentIdx + 1} / ${total}`;
  }
  if ($("quizProgress")) $("quizProgress").style.width = `${((quizCurrentIdx + 1) / total) * 100}%`;
  if ($("quizQuestion")) $("quizQuestion").innerHTML = `<div class="quiz-question">${quizCurrentIdx + 1}. ${qObj.q}</div>`;

  if ($("quizOptions")) {
    $("quizOptions").innerHTML = qObj.options.map((opt, i) => `
      <div class="quiz-option ${quizUserAnswers[quizCurrentIdx] === i ? "selected" : ""}" onclick="selectQuizOption(${i})">
        <strong>${String.fromCharCode(65 + i)}.</strong> <span>${opt}</span>
      </div>
    `).join("");
  }

  if ($("quizPrevious")) $("quizPrevious").disabled = quizCurrentIdx === 0;
  if ($("quizNext")) $("quizNext").classList.toggle("hidden", quizCurrentIdx === total - 1);
  if ($("quizSubmit")) $("quizSubmit").classList.toggle("hidden", quizCurrentIdx !== total - 1);
}

window.selectQuizOption = function (optIdx) {
  quizUserAnswers[quizCurrentIdx] = optIdx;
  renderQuizQuestion();
};

function renderProgressPage() {
  const lang = getLang();
  const completed = state.completedCourses.length;
  const inProg = Object.keys(state.lessonProgress).filter(
    (k) => !state.completedCourses.includes(Number(k)) && state.lessonProgress[k].length > 0
  ).length;

  const scores = Object.values(state.quizScores);
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

  if ($("progressCompleted")) $("progressCompleted").textContent = completed;
  if ($("progressActive")) $("progressActive").textContent = inProg;
  if ($("progressAttempts")) $("progressAttempts").textContent = state.quizAttempts;
  if ($("progressAverage")) $("progressAverage").textContent = `${avg}%`;

  if ($("progressDetails")) {
    const pct = Math.round((completed / coursesList.length) * 100);
    $("progressDetails").innerHTML = lang === "en"
      ? `<h2>Overall Completion: ${pct}%</h2><p>Completed <strong>${completed}</strong> of <strong>${coursesList.length}</strong> courses and <strong>${getTotalCompletedLessons()}</strong> lessons.</p><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>`
      : `<h2>మొత్తం పూర్తి శాతం: ${pct}%</h2><p><strong>${completed}</strong> / <strong>${coursesList.length}</strong> కోర్సులు మరియు <strong>${getTotalCompletedLessons()}</strong> పాఠాలు పూర్తయ్యాయి.</p><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>`;
  }

  if ($("achievementGrid")) {
    $("achievementGrid").innerHTML = achievementsData.map((a) => {
      const unlocked = a.req(state);
      const title = lang === "en" ? a.enTitle : a.teTitle;
      const desc = lang === "en" ? a.enDesc : a.teDesc;
      const badge = unlocked ? (lang === "en" ? "UNLOCKED" : "అన్‌లాక్ అయింది") : (lang === "en" ? "LOCKED" : "లాక్ అయింది");
      return `
        <div class="achievement-card" style="opacity:${unlocked ? 1 : 0.45}">
          <span>${unlocked ? a.icon : "🔒"}</span>
          <h3>${title}</h3>
          <p>${desc}</p>
          <p style="margin-top:8px;font-weight:700;color:${unlocked ? "var(--secondary)" : "var(--muted)"}">${badge}</p>
        </div>
      `;
    }).join("");
  }
}

function renderCertificatePage() {
  const lang = getLang();
  const completed = state.completedCourses.length;
  const total = coursesList.length;
  const isUnlocked = completed >= total;

  if ($("certificateStatus")) {
    $("certificateStatus").innerHTML = isUnlocked
      ? (lang === "en"
        ? `<h2>🎉 Master Certificate Unlocked!</h2><p>Congratulations ${state.profile.name}! All 50 courses completed.</p>`
        : `<h2>🎉 మాస్టర్ సర్టిఫికెట్ అన్‌లాక్ అయింది!</h2><p>అభినందనలు ${state.profile.name}! అన్ని 50 కోర్సులు పూర్తయ్యాయి.</p>`)
      : (lang === "en"
        ? `<h2>Certificate Progress: ${completed} / ${total}</h2><p>Complete all ${total} courses to unlock your certificate.</p><div class="progress-track"><div class="progress-fill" style="width:${(completed / total) * 100}%"></div></div><p style="margin-top:10px">Certificate ID: <strong>${state.certificateId}</strong></p>`
        : `<h2>సర్టిఫికెట్ పురోగతి: ${completed} / ${total}</h2><p>అన్ని ${total} కోర్సులు పూర్తి చేస్తే సర్టిఫికెట్ వస్తుంది.</p><div class="progress-track"><div class="progress-fill" style="width:${(completed / total) * 100}%"></div></div><p style="margin-top:10px">సర్టిఫికెట్ ID: <strong>${state.certificateId}</strong></p>`);
  }

  if ($("certificateUnlocked")) {
    $("certificateUnlocked").classList.toggle("hidden", !isUnlocked);
    if (isUnlocked && $("certificateDesign")) {
      $("certificateDesign").innerHTML = lang === "en"
        ? `<p style="letter-spacing:3px;font-size:11px">TARA 2.0 FINANCIAL EDUCATION</p><h2>CERTIFICATE OF MASTERY</h2><p>Awarded to</p><h1 style="margin:12px 0;font-size:30px">${state.profile.name}</h1><p>ID: <strong>${state.certificateId}</strong></p>`
        : `<p style="letter-spacing:3px;font-size:11px">TARA 2.0 ఆర్థిక విద్యా వేదిక</p><h2>మాస్టర్ సర్టిఫికెట్</h2><p>అందుకున్నవారు</p><h1 style="margin:12px 0;font-size:30px">${state.profile.name}</h1><p>ID: <strong>${state.certificateId}</strong></p>`;
    }
  }
}

function renderCalculator(type) {
  const lang = getLang();
  const panel = $("calculatorPanel");
  if (!panel) return;

  if (type === "emi" || type === "loan") {
    panel.innerHTML = lang === "en"
      ? `<h2>EMI Calculator</h2><div style="display:grid;gap:12px;max-width:480px;margin-top:15px"><label>Loan Amount (₹)</label><input id="calcAmount" type="number" value="500000"><label>Interest Rate (%)</label><input id="calcRate" type="number" value="8.5" step="0.1"><label>Tenure (Years)</label><input id="calcYears" type="number" value="5"><button class="primary-btn" onclick="calculateEMI()">Calculate EMI</button></div><div id="calcOutput" style="margin-top:20px;padding:16px;background:var(--surface-2);border-radius:12px"></div>`
      : `<h2>EMI కాలిక్యులేటర్</h2><div style="display:grid;gap:12px;max-width:480px;margin-top:15px"><label>రుణ మొత్తం (₹)</label><input id="calcAmount" type="number" value="500000"><label>వార్షిక వడ్డీ రేటు (%)</label><input id="calcRate" type="number" value="8.5" step="0.1"><label>కాలపరిమితి (సంవత్సరాలు)</label><input id="calcYears" type="number" value="5"><button class="primary-btn" onclick="calculateEMI()">EMI లెక్కించండి</button></div><div id="calcOutput" style="margin-top:20px;padding:16px;background:var(--surface-2);border-radius:12px"></div>`;
    calculateEMI();
  } else if (type === "savings") {
    panel.innerHTML = lang === "en"
      ? `<h2>Savings Calculator</h2><div style="display:grid;gap:12px;max-width:480px;margin-top:15px"><label>Monthly Savings (₹)</label><input id="savMonthly" type="number" value="5000"><label>Annual Return (%)</label><input id="savRate" type="number" value="7.5" step="0.1"><label>Years</label><input id="savYears" type="number" value="10"><button class="primary-btn" onclick="calculateSavings()">Calculate</button></div><div id="calcOutput" style="margin-top:20px;padding:16px;background:var(--surface-2);border-radius:12px"></div>`
      : `<h2>పొదుపు కాలిక్యులేటర్</h2><div style="display:grid;gap:12px;max-width:480px;margin-top:15px"><label>నెలవారీ పొదుపు (₹)</label><input id="savMonthly" type="number" value="5000"><label>అంచనా వార్షిక రాబడి (%)</label><input id="savRate" type="number" value="7.5" step="0.1"><label>సంవత్సరాలు</label><input id="savYears" type="number" value="10"><button class="primary-btn" onclick="calculateSavings()">లెక్కించండి</button></div><div id="calcOutput" style="margin-top:20px;padding:16px;background:var(--surface-2);border-radius:12px"></div>`;
    calculateSavings();
  } else if (type === "budget") {
    panel.innerHTML = lang === "en"
      ? `<h2>50-30-20 Budget Planner</h2><div style="display:grid;gap:12px;max-width:480px;margin-top:15px"><label>Monthly Income (₹)</label><input id="budIncome" type="number" value="40000"><button class="primary-btn" onclick="calculateBudget()">Calculate</button></div><div id="calcOutput" style="margin-top:20px;padding:16px;background:var(--surface-2);border-radius:12px"></div>`
      : `<h2>50-30-20 బడ్జెట్ ప్లానర్</h2><div style="display:grid;gap:12px;max-width:480px;margin-top:15px"><label>నెలవారీ ఆదాయం (₹)</label><input id="budIncome" type="number" value="40000"><button class="primary-btn" onclick="calculateBudget()">బడ్జెట్ విభజించండి</button></div><div id="calcOutput" style="margin-top:20px;padding:16px;background:var(--surface-2);border-radius:12px"></div>`;
    calculateBudget();
  } else if (type === "compound") {
    panel.innerHTML = lang === "en"
      ? `<h2>Compound Interest Calculator</h2><div style="display:grid;gap:12px;max-width:480px;margin-top:15px"><label>Principal (₹)</label><input id="ciPrincipal" type="number" value="100000"><label>Annual Rate (%)</label><input id="ciRate" type="number" value="10" step="0.1"><label>Years</label><input id="ciYears" type="number" value="10"><button class="primary-btn" onclick="calculateCompound()">Calculate</button></div><div id="calcOutput" style="margin-top:20px;padding:16px;background:var(--surface-2);border-radius:12px"></div>`
      : `<h2>చక్రవడ్డీ కాలిక్యులేటర్</h2><div style="display:grid;gap:12px;max-width:480px;margin-top:15px"><label>అసలు మొత్తం (₹)</label><input id="ciPrincipal" type="number" value="100000"><label>వార్షిక వడ్డీ రేటు (%)</label><input id="ciRate" type="number" value="10" step="0.1"><label>సంవత్సరాలు</label><input id="ciYears" type="number" value="10"><button class="primary-btn" onclick="calculateCompound()">ఫలితం చూడండి</button></div><div id="calcOutput" style="margin-top:20px;padding:16px;background:var(--surface-2);border-radius:12px"></div>`;
    calculateCompound();
  }
}

window.calculateEMI = function () {
  const lang = getLang();
  const P = parseFloat($("calcAmount").value) || 0;
  const r = (parseFloat($("calcRate").value) || 0) / 12 / 100;
  const n = (parseFloat($("calcYears").value) || 1) * 12;
  const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPay = emi * n;
  const totalInt = totalPay - P;

  $("calcOutput").innerHTML = lang === "en"
    ? `<p>Monthly EMI: <strong style="font-size:20px;color:var(--secondary)">₹${Math.round(emi).toLocaleString("en-IN")}</strong></p><p style="margin-top:8px">Principal: ₹${Math.round(P).toLocaleString("en-IN")}</p><p>Total Interest: ₹${Math.round(totalInt).toLocaleString("en-IN")}</p><p>Total Payment: <strong>₹${Math.round(totalPay).toLocaleString("en-IN")}</strong></p>`
    : `<p>నెలవారీ EMI: <strong style="font-size:20px;color:var(--secondary)">₹${Math.round(emi).toLocaleString("en-IN")}</strong></p><p style="margin-top:8px">అసలు: ₹${Math.round(P).toLocaleString("en-IN")}</p><p>మొత్తం వడ్డీ: ₹${Math.round(totalInt).toLocaleString("en-IN")}</p><p>మొత్తం చెల్లింపు: <strong>₹${Math.round(totalPay).toLocaleString("en-IN")}</strong></p>`;
};

window.calculateSavings = function () {
  const lang = getLang();
  const pmt = parseFloat($("savMonthly").value) || 0;
  const r = (parseFloat($("savRate").value) || 0) / 12 / 100;
  const n = (parseFloat($("savYears").value) || 1) * 12;
  const fv = r === 0 ? pmt * n : pmt * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  const invested = pmt * n;

  $("calcOutput").innerHTML = lang === "en"
    ? `<p>Maturity Value: <strong style="font-size:20px;color:var(--secondary)">₹${Math.round(fv).toLocaleString("en-IN")}</strong></p><p style="margin-top:8px">Invested: ₹${Math.round(invested).toLocaleString("en-IN")}</p><p>Returns: <strong>₹${Math.round(fv - invested).toLocaleString("en-IN")}</strong></p>`
    : `<p>అంచనా మొత్తం: <strong style="font-size:20px;color:var(--secondary)">₹${Math.round(fv).toLocaleString("en-IN")}</strong></p><p style="margin-top:8px">పెట్టిన మొత్తం: ₹${Math.round(invested).toLocaleString("en-IN")}</p><p>వచ్చిన లాభం: <strong>₹${Math.round(fv - invested).toLocaleString("en-IN")}</strong></p>`;
};

window.calculateBudget = function () {
  const lang = getLang();
  const inc = parseFloat($("budIncome").value) || 0;
  $("calcOutput").innerHTML = lang === "en"
    ? `<p>🏠 <strong>50% Needs:</strong> ₹${Math.round(inc * 0.5).toLocaleString("en-IN")}</p><p style="margin-top:8px">🎯 <strong>30% Wants:</strong> ₹${Math.round(inc * 0.3).toLocaleString("en-IN")}</p><p style="margin-top:8px">💰 <strong>20% Savings:</strong> <span style="color:var(--secondary);font-weight:700">₹${Math.round(inc * 0.2).toLocaleString("en-IN")}</span></p>`
    : `<p>🏠 <strong>50% అవసరాలు:</strong> ₹${Math.round(inc * 0.5).toLocaleString("en-IN")}</p><p style="margin-top:8px">🎯 <strong>30% కోరికలు:</strong> ₹${Math.round(inc * 0.3).toLocaleString("en-IN")}</p><p style="margin-top:8px">💰 <strong>20% పొదుపు & పెట్టుబడి:</strong> <span style="color:var(--secondary);font-weight:700">₹${Math.round(inc * 0.2).toLocaleString("en-IN")}</span></p>`;
};

window.calculateCompound = function () {
  const lang = getLang();
  const P = parseFloat($("ciPrincipal").value) || 0;
  const r = (parseFloat($("ciRate").value) || 0) / 100;
  const t = parseFloat($("ciYears").value) || 1;
  const A = P * Math.pow(1 + r, t);

  $("calcOutput").innerHTML = lang === "en"
    ? `<p>Future Value: <strong style="font-size:20px;color:var(--secondary)">₹${Math.round(A).toLocaleString("en-IN")}</strong></p><p style="margin-top:8px">Principal: ₹${Math.round(P).toLocaleString("en-IN")}</p><p>Compound Interest: <strong>₹${Math.round(A - P).toLocaleString("en-IN")}</strong></p>`
    : `<p>భవిష్యత్తు విలువ: <strong style="font-size:20px;color:var(--secondary)">₹${Math.round(A).toLocaleString("en-IN")}</strong></p><p style="margin-top:8px">అసలు: ₹${Math.round(P).toLocaleString("en-IN")}</p><p>చక్రవడ్డీ: <strong>₹${Math.round(A - P).toLocaleString("en-IN")}</strong></p>`;
};

function renderSafety() {
  const lang = getLang();
  const el = $("safetyContent");
  if (!el) return;
  el.innerHTML = safetyGuides[lang].map((s) => `
    <div class="topic-card">
      <div class="course-icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </div>
  `).join("");
}

function renderNews() {
  const lang = getLang();
  const el = $("newsContent");
  if (!el) return;
  el.innerHTML = newsUpdates[lang].map((n) => `
    <div style="padding:16px 0;border-bottom:1px solid var(--border)">
      <span class="eyebrow">${n.tag} · ${n.date}</span>
      <h3 style="margin:6px 0">${n.title}</h3>
      <p style="color:var(--muted);font-size:13px">${n.body}</p>
    </div>
  `).join("");
}

function renderNotifications() {
  const lang = getLang();
  const el = $("notificationList");
  if (!el) return;
  if (!state.notifications.length) {
    el.innerHTML = `<div class="empty-state">${lang === "en" ? "No notifications." : "నోటిఫికేషన్లు ఏవీ లేవు."}</div>`;
    return;
  }
  el.innerHTML = state.notifications.map((n) => {
    const text = lang === "en" ? (n.enText || n.teText) : (n.teText || n.enText);
    return `
      <div style="padding:14px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;gap:12px">
        <span>🔔 ${text}</span>
        <small style="color:var(--muted)">${n.time}</small>
      </div>
    `;
  }).join("");
}

/* ================= VOICE REGISTRATION & ONLY-OWNER RESPONSE ================= */
function captureAudioEnergyAndTranscript(onDone) {
  const lang = getLang();
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    showToast(lang === "en" ? "Voice recognition unsupported in this browser." : "ఈ బ్రౌజర్‌లో వాయిస్ సదుపాయం లేదు.");
    return;
  }

  let audioCtx = null;
  let analyser = null;
  let micStream = null;
  let energySamples = [];
  let rafId = null;

  const stopAudioMonitor = () => {
    if (rafId) cancelAnimationFrame(rafId);
    if (micStream) micStream.getTracks().forEach((t) => t.stop());
    if (audioCtx) audioCtx.close().catch(() => {});
  };

  navigator.mediaDevices?.getUserMedia({ audio: true })
    .then((stream) => {
      micStream = stream;
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const src = audioCtx.createMediaStreamSource(stream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      const sampleLoop = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 4) energySamples.push(avg);
        rafId = requestAnimationFrame(sampleLoop);
      };
      sampleLoop();
    })
    .catch(() => {});

  const rec = new SpeechRec();
  rec.lang = lang === "en" ? "en-IN" : "te-IN";
  rec.interimResults = false;
  rec.maxAlternatives = 1;

  if ($("voiceStatus")) $("voiceStatus").textContent = lang === "en" ? "Listening..." : "మాట్లాడండి...";

  rec.onresult = (e) => {
    stopAudioMonitor();
    const transcript = (e.results[0][0].transcript || "").trim().toLowerCase();
    const avgEnergy = energySamples.length ? energySamples.reduce((a, b) => a + b, 0) / energySamples.length : 0;
    updateVoiceStatusLabel();
    onDone({ transcript, avgEnergy });
  };

  rec.onerror = () => {
    stopAudioMonitor();
    updateVoiceStatusLabel();
    showToast(lang === "en" ? "Voice capture failed. Try again." : "వాయిస్ రికార్డింగ్ విఫలమైంది.");
  };

  rec.onend = () => stopAudioMonitor();
  rec.start();
}

function registerOrReRegisterVoice(isReRegister = false) {
  const lang = getLang();
  captureAudioEnergyAndTranscript(({ transcript, avgEnergy }) => {
    if (!transcript) {
      showToast(lang === "en" ? "No speech detected. Try again." : "స్పష్టమైన మాట వినిపించలేదు.");
      return;
    }
    state.voiceProfile = {
      registered: true,
      passphrase: transcript,
      avgPitchScore: Math.round(avgEnergy),
      registeredAt: new Date().toISOString()
    };
    saveState();
    updateVoiceStatusLabel();
    showToast(
      lang === "en"
        ? (isReRegister ? "Voice re-registered!" : "Voice registered!")
        : (isReRegister ? "మీ వాయిస్ మళ్లీ రిజిస్టర్ అయింది!" : "మీ వాయిస్ రిజిస్టర్ అయింది!")
    );
    appendBotMessage(
      lang === "en"
        ? (isReRegister ? `Voice re-registered ("${transcript}"). I will respond only to your voice.` : `Voice registered ("${transcript}"). I will respond only to your voice.`)
        : (isReRegister ? `మీ వాయిస్ రీ-రిజిస్టర్ అయింది ("${transcript}"). ఇకపై మీ వాయిస్‌కే స్పందిస్తాను.` : `మీ వాయిస్ రిజిస్టర్ అయింది ("${transcript}"). ఇకపై మీ వాయిస్‌కు మాత్రమే స్పందిస్తాను.`)
    );
  });
}

function isAuthorizedVoice({ transcript, avgEnergy }) {
  if (!state.voiceProfile.registered) return true;
  const savedPhrase = (state.voiceProfile.passphrase || "").toLowerCase();
  const savedEnergy = state.voiceProfile.avgPitchScore || 0;

  const phraseMatch =
    transcript === savedPhrase ||
    (savedPhrase && transcript.includes(savedPhrase)) ||
    (transcript && savedPhrase.includes(transcript));

  const energyDiff = savedEnergy > 0 && avgEnergy > 0
    ? Math.abs(avgEnergy - savedEnergy) / savedEnergy
    : 0;

  return phraseMatch && energyDiff <= 0.65;
}

function updateVoiceStatusLabel() {
  if (!$("voiceStatus")) return;
  const lang = getLang();
  if (state.voiceProfile.registered) {
    $("voiceStatus").textContent = lang === "en"
      ? `Voice registered ("${state.voiceProfile.passphrase}")`
      : `వాయిస్ రిజిస్టర్ అయింది ("${state.voiceProfile.passphrase}")`;
  } else {
    $("voiceStatus").textContent = UI_STRINGS[lang].voiceUnreg;
  }
}

/* ================= AI ASSISTANT RESPONSE ================= */
function getAIResponse(input) {
  const lang = getLang();
  const q = input.toLowerCase().trim();

  if (q === "hi" || q === "hii" || q === "hello" || q.includes("హాయ్") || q.includes("హలో") || q.includes("నమస్కారం")) {
    return lang === "en"
      ? "Hello! Welcome to TARA 2.0. Which financial topic would you like to ask about?"
      : "నమస్కారం! TARA 2.0 కు స్వాగతం. మీకు ఏ ఆర్థిక విషయం గురించి సమాధానం కావాలి?";
  }

  if (q.includes("emi") || q.includes("ఈఎంఐ") || q.includes("వాయిదా")) {
    return lang === "en"
      ? "EMI stands for Equated Monthly Installment. Keep total EMIs within 35–40% of your monthly income."
      : "EMI అంటే రుణాన్ని ప్రతి నెల నిర్ణీత తేదీలో చెల్లించే నెలవారీ వాయిదా. మీ నెలవారీ ఆదాయంలో 35–40% మించకుండా EMI ఉండాలి.";
  }

  if (q.includes("upi") || q.includes("యూపీఐ")) {
    return lang === "en"
      ? "UPI enables instant digital payments. You never need a UPI PIN to receive money."
      : "UPI ద్వారా తక్షణమే డిజిటల్ చెల్లింపులు చేయవచ్చు. డబ్బు పంపడానికి మాత్రమే UPI PIN అవసరం; డబ్బు అందుకోవడానికి PIN అవసరం లేదు.";
  }

  if (q.includes("fraud") || q.includes("scam") || q.includes("otp") || q.includes("pin") || q.includes("మోసం") || q.includes("ఓటీపీ") || q.includes("పిన్") || q.includes("1930")) {
    return lang === "en"
      ? "Never share OTP, PIN, or CVV. In case of fraud in India, call 1930 immediately."
      : "OTP, PIN లేదా CVV ఎవరికీ చెప్పవద్దు. మోసం జరిగితే వెంటనే 1930 కు కాల్ చేయండి లేదా cybercrime.gov.in లో ఫిర్యాదు చేయండి.";
  }

  if (q.includes("sip") || q.includes("ఎస్ఐపీ") || q.includes("mutual") || q.includes("మ్యూచువల్") || q.includes("invest") || q.includes("పెట్టుబడి")) {
    return lang === "en"
      ? "SIP lets you invest a fixed amount regularly in mutual funds for long-term wealth building."
      : "SIP ద్వారా ప్రతి నెల కొంత మొత్తం మ్యూచువల్ ఫండ్స్‌లో క్రమం తప్పకుండా పెట్టుబడి పెట్టి దీర్ఘకాలంలో సంపద పెంచుకోవచ్చు.";
  }

  if (q.includes("emergency") || q.includes("అత్యవసర")) {
    return lang === "en"
      ? "An emergency fund should cover at least 6 months of essential expenses in a liquid account."
      : "అత్యవసర నిధిలో కనీసం 6 నెలల ఖర్చులకు సరిపడా డబ్బు సురక్షిత బ్యాంక్ ఖాతా లేదా లిక్విడ్ FDలో ఉంచుకోవాలి.";
  }

  if (q.includes("savings") || q.includes("పొదుపు") || q.includes("సేవింగ్స్")) {
    return lang === "en"
      ? "Saving at least 20% of your monthly income is a strong financial habit."
      : "నెలవారీ ఆదాయం వచ్చిన వెంటనే కనీసం 20% పొదుపు చేయడం మంచి అలవాటు.";
  }

  if (q.includes("cibil") || q.includes("credit") || q.includes("క్రెడిట్") || q.includes("సిబిల్")) {
    return lang === "en"
      ? "A credit score of 750 or above is generally considered strong. Pay bills and EMIs on time."
      : "750 లేదా అంతకంటే ఎక్కువ క్రెడిట్ స్కోర్ మంచిది. వాయిదాలు మరియు బిల్లులు సకాలంలో చెల్లిస్తే స్కోర్ పెరుగుతుంది.";
  }

  if (q.includes("certificate") || q.includes("సర్టిఫికెట్")) {
    return lang === "en"
      ? `Complete all 50 courses and quizzes to earn your Master Certificate (ID: ${state.certificateId}).`
      : `అన్ని 50 కోర్సులు మరియు క్విజ్‌లు పూర్తి చేస్తే మాస్టర్ సర్టిఫికెట్ వస్తుంది (ID: ${state.certificateId}).`;
  }

  if (q.includes("course") || q.includes("కోర్సు")) {
    return lang === "en"
      ? `TARA 2.0 offers 50 courses. You have completed ${state.completedCourses.length} courses so far.`
      : `TARA 2.0 లో మొత్తం 50 ఆర్థిక కోర్సులు ఉన్నాయి. మీరు ఇప్పటివరకు ${state.completedCourses.length} కోర్సులు పూర్తి చేశారు.`;
  }

  return lang === "en"
    ? `No specific answer found for "${input}". Ask about EMI, UPI, savings, SIP, credit score, or cyber safety.`
    : `"${input}" గురించి ప్రత్యేక సమాచారం ఇక్కడ లేదు. దయచేసి EMI, UPI, పొదుపు, పెట్టుబడి, క్రెడిట్ స్కోర్ లేదా సైబర్ భద్రత గురించి అడగండి.`;
}

function appendBotMessage(reply, speak = true) {
  const lang = getLang();
  const box = $("aiMessages");
  if (!box) return;
  const botDiv = document.createElement("div");
  botDiv.className = "ai-message";
  botDiv.textContent = reply;
  box.appendChild(botDiv);
  box.scrollTop = box.scrollHeight;

  if (speak && speechEnabled && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(reply);
    utter.lang = lang === "en" ? "en-IN" : "te-IN";
    window.speechSynthesis.speak(utter);
  }
}

function sendAIMessage(text) {
  const msg = text.trim();
  if (!msg) return;

  const box = $("aiMessages");
  const userDiv = document.createElement("div");
  userDiv.className = "ai-message";
  userDiv.style.alignSelf = "flex-end";
  userDiv.style.background = "var(--primary)";
  userDiv.style.color = "#fff";
  userDiv.textContent = msg;
  box.appendChild(userDiv);

  const reply = getAIResponse(msg);
  setTimeout(() => appendBotMessage(reply, true), 250);
  box.scrollTop = box.scrollHeight;
}

/* ================= INIT ================= */
document.addEventListener("DOMContentLoaded", () => {
  loadState();

  setTimeout(() => {
    const loader = $("appLoader");
    if (loader) {
      loader.style.opacity = "0";
      setTimeout(() => loader.remove(), 400);
    }
  }, 500);

  applyTheme(state.theme);
  if ($("studentName")) $("studentName").value = state.profile.name || "";
  if ($("studentEmail")) $("studentEmail").value = state.profile.email || "";

  applyLanguage(getLang());

  document.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.page));
  });

  if ($("menuToggle")) $("menuToggle").addEventListener("click", () => $("sidebar").classList.add("open"));
  if ($("closeSidebar")) $("closeSidebar").addEventListener("click", () => $("sidebar").classList.remove("open"));

  if ($("themeToggle")) {
    $("themeToggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
    });
  }
  if ($("themeSelect")) $("themeSelect").addEventListener("change", (e) => applyTheme(e.target.value));

  if ($("languageToggle")) {
    $("languageToggle").addEventListener("click", () => {
      const next = getLang() === "te" ? "en" : "te";
      applyLanguage(next);
      showToast(next === "en" ? "Switched to English" : "తెలుగు భాషలోకి మారింది");
    });
  }
  if ($("languageSelect")) $("languageSelect").addEventListener("change", (e) => applyLanguage(e.target.value));

  if ($("courseSearch")) $("courseSearch").addEventListener("input", renderCourses);
  if ($("courseFilter")) $("courseFilter").addEventListener("change", renderCourses);

  if ($("quizPrevious")) {
    $("quizPrevious").addEventListener("click", () => {
      if (quizCurrentIdx > 0) {
        quizCurrentIdx--;
        renderQuizQuestion();
      }
    });
  }
  if ($("quizNext")) {
    $("quizNext").addEventListener("click", () => {
      if (quizUserAnswers[quizCurrentIdx] === undefined) {
        showToast(getLang() === "en" ? "Please select an option." : "ముందు సమాధానం ఎంచుకోండి.");
        return;
      }
      quizCurrentIdx++;
      renderQuizQuestion();
    });
  }
  if ($("quizSubmit")) {
    $("quizSubmit").addEventListener("click", () => {
      const lang = getLang();
      if (quizUserAnswers[quizCurrentIdx] === undefined) {
        showToast(lang === "en" ? "Please select an option." : "సమర్పించే ముందు సమాధానం ఎంచుకోండి.");
        return;
      }
      let correct = 0;
      quizQuestions.forEach((q, i) => {
        if (quizUserAnswers[i] === q.ans) correct++;
      });
      const score = Math.round((correct / quizQuestions.length) * 100);
      state.quizAttempts++;
      const prevBest = state.quizScores[activeQuizCourse] || 0;
      if (score > prevBest) state.quizScores[activeQuizCourse] = score;

      const passed = score >= 70;
      if (passed) {
        state.lessonProgress[activeQuizCourse] = [0, 1, 2, 3, 4];
        if (!state.completedCourses.includes(activeQuizCourse)) {
          state.completedCourses.push(activeQuizCourse);
          state.notifications.unshift({
            id: Date.now(),
            teText: `కోర్సు పూర్తయింది: ${coursesList[activeQuizCourse]} (${score}%)`,
            enText: `Completed Course: ${coursesList[activeQuizCourse]} (${score}%)`,
            time: "Now"
          });
        }
      }
      saveState();

      $("quizResult").innerHTML = `
        <div style="margin-top:20px;padding:18px;border-radius:12px;background:var(--surface-2);border:1px solid ${passed ? "var(--secondary)" : "var(--danger)"}">
          <h3>${passed ? (lang === "en" ? "🎉 Passed!" : "🎉 అభినందనలు! ఉత్తీర్ణులయ్యారు!") : (lang === "en" ? "❌ Try Again!" : "❌ మళ్లీ ప్రయత్నించండి!")}</h3>
          <p style="margin:8px 0">${lang === "en" ? "Score" : "స్కోర్"}: <strong>${score}%</strong> (${correct}/${quizQuestions.length})</p>
          <button class="secondary-btn" onclick="renderQuizList()">${lang === "en" ? "Back to Quizzes" : "క్విజ్ జాబితాకు వెళ్లండి"}</button>
        </div>
      `;
    });
  }

  if ($("calculatorType")) $("calculatorType").addEventListener("change", (e) => renderCalculator(e.target.value));

  if ($("verifyCertificate")) {
    $("verifyCertificate").addEventListener("click", () => {
      const lang = getLang();
      const val = ($("certificateIdInput")?.value || "").trim().toUpperCase();
      const res = $("verificationResult");
      if (!val) return;
      if (val === state.certificateId && state.completedCourses.length >= coursesList.length) {
        res.innerHTML = `<p style="color:var(--secondary);margin-top:10px">${lang === "en" ? "✓ Valid Master Certificate for" : "✓ సరైన సర్టిఫికెట్ ID:"} <strong>${state.profile.name}</strong>.</p>`;
      } else if (val === state.certificateId) {
        res.innerHTML = `<p style="color:var(--gold);margin-top:10px">${lang === "en" ? "⏳ Registered ID" : "⏳ ID నమోదైంది"} (${state.completedCourses.length}/50).</p>`;
      } else {
        res.innerHTML = `<p style="color:var(--danger);margin-top:10px">${lang === "en" ? "✕ Invalid Certificate ID." : "✕ తప్పుడు సర్టిఫికెట్ ID."}</p>`;
      }
    });
  }
  if ($("downloadCertificate")) $("downloadCertificate").addEventListener("click", () => window.print());

  if ($("profileForm")) {
    $("profileForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.profile.name = $("studentName").value.trim() || (getLang() === "en" ? "Student" : "విద్యార్థి");
      state.profile.email = $("studentEmail").value.trim();
      applyLanguage($("studentLanguage").value);
      saveState();
      renderDashboard();
      showToast(getLang() === "en" ? "Profile saved!" : "ప్రొఫైల్ సేవ్ అయింది!");
    });
  }
  if ($("clearLocalData")) {
    $("clearLocalData").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    });
  }
  if ($("feedbackForm")) {
    $("feedbackForm").addEventListener("submit", (e) => {
      e.preventDefault();
      $("feedbackMessage").value = "";
      showToast(getLang() === "en" ? "Feedback submitted!" : "మీ అభిప్రాయం అందింది!");
    });
  }

  if ($("aiFloatingButton")) $("aiFloatingButton").addEventListener("click", () => $("aiChatWindow").classList.toggle("hidden"));
  if ($("closeAIChat")) $("closeAIChat").addEventListener("click", () => $("aiChatWindow").classList.add("hidden"));
  if ($("sendChatButton")) {
    $("sendChatButton").addEventListener("click", () => {
      sendAIMessage($("chatInput").value);
      $("chatInput").value = "";
    });
  }
  if ($("chatInput")) {
    $("chatInput").addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        sendAIMessage($("chatInput").value);
        $("chatInput").value = "";
      }
    });
  }
  if ($("speakToggle")) {
    $("speakToggle").addEventListener("click", () => {
      speechEnabled = !speechEnabled;
      $("speakToggle").textContent = speechEnabled ? "🔊" : "🔇";
    });
  }
  if ($("registerVoiceBtn")) $("registerVoiceBtn").addEventListener("click", () => registerOrReRegisterVoice(false));
  if ($("reregisterVoiceBtn")) $("reregisterVoiceBtn").addEventListener("click", () => registerOrReRegisterVoice(true));

  if ($("voiceInputButton")) {
    $("voiceInputButton").addEventListener("click", () => {
      captureAudioEnergyAndTranscript((sample) => {
        if (!sample.transcript) return;
        if (!isAuthorizedVoice(sample)) {
          appendBotMessage(
            getLang() === "en"
              ? "Voice did not match your registered voice."
              : "మీ వాయిస్ రిజిస్టర్ అయిన వాయిస్‌తో సరిపోలలేదు.",
            false
          );
          return;
        }
        sendAIMessage(sample.transcript);
      });
    });
  }

  renderDashboard();
});