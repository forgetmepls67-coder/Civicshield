export type Lang = 'en' | 'hi' | 'kn' | 'te';

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'te', label: 'తెలుగు' },
];

export interface FaqContent {
  title: string;
  explanation: string;
  steps: string[];
  whenLawyer: string;
}

export interface OfficialSource {
  label: string;
  url: string;
}

export interface Faq {
  id: string;
  strongKeywords: string[];
  weakKeywords: string[];
  stateMatters?: boolean;
  emergency?: boolean;
  /** Verified legal citations (kept in official English citation form) */
  provisions: string[];
  sources: OfficialSource[];
  prompt: Record<Lang, string>;
  content: Record<Lang, FaqContent>;
}

export interface UiStrings {
  welcome: string;
  welcomePrivacy: string;
  inputPlaceholder: string;
  send: string;
  clear: string;
  demoMode: string;
  suggestionsTitle: string;
  thinking: string;
  noMatch: string;
  noMatchSub: string;
  disclaimer: string;
  privacyNote: string;
  emergencyNote: string;
  stateNote: string;
  goToRights: string;
  explanationLabel: string;
  provisionsLabel: string;
  stepsLabel: string;
  sourcesLabel: string;
  lawyerLabel: string;
  copy: string;
  copied: string;
  retry: string;
  liveAiLabel: string;
  faqLabel: string;
  errorNote: string;
  uncertainNote: string;
  bannerLive: string;
  kbGroundedLabel: string;
}

export const UI_STRINGS: Record<Lang, UiStrings> = {
  en: {
    welcome:
      'Namaste! I am the CivicShield Legal Assistant. Ask your question in simple words — I will explain the relevant law, practical steps and official sources.',
    welcomePrivacy:
      'Please do not share confidential details like Aadhaar numbers, OTPs, passwords or bank details.',
    inputPlaceholder: 'Type your legal question here...',
    send: 'Send',
    clear: 'Clear conversation',
    demoMode: 'Demonstration mode — answers come from a curated set of verified FAQs, not a live AI.',
    suggestionsTitle: 'Try asking',
    thinking: 'Preparing your answer...',
    noMatch: 'I could not find a verified answer for this question.',
    noMatchSub: 'Pick a topic below, or try asking in different words.',
    disclaimer:
      'This is general legal information, not professional legal advice. Laws change and may differ from state to state.',
    privacyNote: 'Never share confidential personal information here.',
    emergencyNote: 'Emergency: Police 112 · Women Helpline 181 · Cyber Fraud 1930',
    stateNote:
      'Could you tell me which state you are in? Some rules, like tenancy and wage rates, vary by state.',
    goToRights: 'Know Your Rights',
    explanationLabel: 'In simple words',
    provisionsLabel: 'Relevant legal provisions',
    stepsLabel: 'What can I do?',
    sourcesLabel: 'Official sources',
    lawyerLabel: 'When to seek a lawyer',
    copy: 'Copy answer',
    copied: 'Copied',
    retry: 'Retry',
    liveAiLabel: 'LIVE AI',
    faqLabel: 'Curated FAQ',
    errorNote: 'The AI service is currently unavailable. You can retry, or explore the curated answers below.',
    uncertainNote: 'I am not fully certain about the legal details here — please verify with an official source or a qualified lawyer.',
    bannerLive: 'Live AI connected — answers are generated in real time. General legal information, not professional advice.',
    kbGroundedLabel: 'Grounded in the CivicShield verified knowledge base',
  },
  hi: {
    welcome:
      'नमस्ते! मैं CivicShield कानूनी सहायक हूँ। अपना सवाल सरल शब्दों में पूछें — मैं संबंधित कानून, व्यावहारिक कदम और आधिकारिक स्रोत समझाऊँगा।',
    welcomePrivacy:
      'कृपया आधार नंबर, OTP, पासवर्ड या बैंक विवरण जैसी गोपनीय जानकारी साझा न करें।',
    inputPlaceholder: 'अपना कानूनी सवाल यहाँ लिखें...',
    send: 'भेजें',
    clear: 'बातचीत साफ़ करें',
    demoMode: 'डेमो मोड — उत्तर सत्यापित अक्सर-पूछे-जाने-वाले सवालों से हैं, लाइव AI से नहीं।',
    suggestionsTitle: 'ये पूछें',
    thinking: 'उत्तर तैयार हो रहा है...',
    noMatch: 'इस सवाल का सत्यापित उत्तर मुझे नहीं मिला।',
    noMatchSub: 'नीचे दिए विषय चुनें, या दूसरे शब्दों में पूछें।',
    disclaimer:
      'यह सामान्य कानूनी जानकारी है, पेशेवर कानूनी सलाह नहीं। कानून बदलते हैं और राज्य के अनुसार अलग हो सकते हैं।',
    privacyNote: 'यहाँ कोई गोपनीय व्यक्तिगत जानकारी साझा न करें।',
    emergencyNote: 'आपातकाल: पुलिस 112 · महिला हेल्पलाइन 181 · साइबर धोखाधड़ी 1930',
    stateNote:
      'क्या आप बता सकते हैं कि आप किस राज्य में हैं? किराया और मज़दूरी जैसे कुछ नियम राज्य के अनुसार बदलते हैं।',
    goToRights: 'अपने अधिकार जानें',
    explanationLabel: 'सरल शब्दों में',
    provisionsLabel: 'संबंधित कानूनी प्रावधान',
    stepsLabel: 'आप क्या कर सकते हैं?',
    sourcesLabel: 'आधिकारिक स्रोत',
    lawyerLabel: 'वकील से कब मिलें',
    copy: 'उत्तर कॉपी करें',
    copied: 'कॉपी हो गया',
    retry: 'पुनः प्रयास',
    liveAiLabel: 'लाइव AI',
    faqLabel: 'चयनित अक्सर-पूछे सवाल',
    errorNote: 'AI सेवा इस समय उपलब्ध नहीं है। आप पुनः प्रयास कर सकते हैं या नीचे चयनित उत्तर देख सकते हैं।',
    uncertainNote: 'यहाँ कानूनी विवरण को लेकर मुझे पूर्ण निश्चितता नहीं है — कृपया आधिकारिक स्रोत या योग्य वकील से पुष्टि करें।',
    bannerLive: 'लाइव AI जुड़ा है — उत्तर वास्तविक समय में बनते हैं। यह सामान्य कानूनी जानकारी है, पेशेवर सलाह नहीं।',
    kbGroundedLabel: 'CivicShield सत्यापित ज्ञान-आधार पर आधारित उत्तर',
  },
  kn: {
    welcome:
      'ನಮಸ್ಕಾರ! ನಾನು CivicShield ಕಾನೂನು ಸಹಾಯಕ. ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಸರಳ ಶಬ್ದಗಳಲ್ಲಿ ಕೇಳಿ — ಸಂಬಂಧಿಸಿದ ಕಾನೂನು, ಪ್ರಾಯೋಗಿಕ ಹಂತಗಳು ಮತ್ತು ಅಧಿಕೃತ ಮೂಲಗಳನ್ನು ವಿವರಿಸುತ್ತೇನೆ.',
    welcomePrivacy:
      'ಆಧಾರ್ ಸಂಖ್ಯೆ, OTP, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳಂತಹ ರಹಸ್ಯ ಮಾಹಿತಿ ಹಂಚಬೇಡಿ.',
    inputPlaceholder: 'ನಿಮ್ಮ ಕಾನೂನು ಪ್ರಶ್ನೆ ಇಲ್ಲಿ ಬರೆಯಿರಿ...',
    send: 'ಕಳುಹಿಸಿ',
    clear: 'ಸಂಭಾಷಣೆ ಅಳಿಸಿ',
    demoMode: 'ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮೋಡ್ — ಉತ್ತರಗಳು ಪರಿಶೀಲಿತ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳಿಂದ, ನೇರ AI ಅಲ್ಲ.',
    suggestionsTitle: 'ಇವುಗಳನ್ನು ಕೇಳಿ',
    thinking: 'ಉತ್ತರ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...',
    noMatch: 'ಈ ಪ್ರಶ್ನೆಗೆ ಪರಿಶೀಲಿತ ಉತ್ತರ ಸಿಗಲಿಲ್ಲ.',
    noMatchSub: 'ಕೆಳಗಿನ ವಿಷಯ ಆಯ್ಕೆ ಮಾಡಿ, ಅಥವಾ ಬೇರೆ ಶಬ್ದಗಳಲ್ಲಿ ಕೇಳಿ.',
    disclaimer:
      'ಇದು ಸಾಮಾನ್ಯ ಕಾನೂನು ಮಾಹಿತಿ, ವೃತ್ತಿಪರ ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ. ಕಾನೂನುಗಳು ಬದಲಾಗಬಹುದು ಮತ್ತು ರಾಜ್ಯದಿಂದ ರಾಜ್ಯ ಭಿನ್ನವಾಗಬಹುದು.',
    privacyNote: 'ಇಲ್ಲಿ ರಹಸ್ಯ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಹಂಚಬೇಡಿ.',
    emergencyNote: 'ತುರ್ತು: ಪೊಲೀಸ್ 112 · ಮಹಿಳಾ ಹೆಲ್ಪ್‌ಲೈನ್ 181 · ಸೈಬರ್ ವಂಚನೆ 1930',
    stateNote:
      'ನೀವು ಯಾವ ರಾಜ್ಯದಲ್ಲಿದ್ದೀರಿ ಎಂದು ತಿಳಿಸಬಹುದೇ? ಬಾಡಿಗೆ ಮತ್ತು ವೇತನದಂತಹ ಕೆಲವು ನಿಯಮಗಳು ರಾಜ್ಯದಿಂದ ಬದಲಾಗುತ್ತವೆ.',
    goToRights: 'ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ',
    explanationLabel: 'ಸರಳ ಶಬ್ದಗಳಲ್ಲಿ',
    provisionsLabel: 'ಸಂಬಂಧಿತ ಕಾನೂನು ನಿಬಂಧನೆಗಳು',
    stepsLabel: 'ನೀವು ಏನು ಮಾಡಬಹುದು?',
    sourcesLabel: 'ಅಧಿಕೃತ ಮೂಲಗಳು',
    lawyerLabel: 'ವಕೀಲರನ್ನು ಯಾವಾಗ ಸಂಪರ್ಕಿಸಬೇಕು',
    copy: 'ಉತ್ತರ ನಕಲಿಸಿ',
    copied: 'ನಕಲಾಗಿದೆ',
    retry: 'ಮರುಪ್ರಯತ್ನಿಸಿ',
    liveAiLabel: 'ನೇರ AI',
    faqLabel: 'ಪರಿಶೀಲಿತ FAQ',
    errorNote: 'AI ಸೇವೆ ಈಗ ಲಭ್ಯವಿಲ್ಲ. ಮರುಪ್ರಯತ್ನಿಸಬಹುದು ಅಥವಾ ಕೆಳಗಿನ ಪರಿಶೀಲಿತ ಉತ್ತರಗಳನ್ನು ನೋಡಬಹುದು.',
    uncertainNote: 'ಇಲ್ಲಿನ ಕಾನೂನು ವಿವರಗಳ ಬಗ್ಮೆ ನನಗೆ ಪೂರ್ಣ ಖಚಿತವಿಲ್ಲ — ದಯವಿಟ್ಟು ಅಧಿಕೃತ ಮೂಲ ಅಥವಾ ಅರ್ಹ ವಕೀಲರಿಂದ ದೃಢೀಕರಿಸಿ.',
    bannerLive: 'ನೇರ AI ಸಂಪರ್ಕಿಸಲಾಗಿದೆ — ಉತ್ತರಗಳು ತಕ್ಷಣ ಸೃಷ್ಟಿಸಲ್ಪಡುತ್ತವೆ. ಇದು ಸಾಮಾನ್ಯ ಕಾನೂನು ಮಾಹಿತಿ, ವೃತ್ತಿಪರ ಸಲಹೆ ಅಲ್ಲ.',
    kbGroundedLabel: 'CivicShield ಪರಿಶೀಲಿತ ಜ್ಞಾನ ಸಂಗ್ರಹದ ಮೇಲೆ ಆಧಾರಿತ ಉತ್ತರ',
  },
  te: {
    welcome:
      'నమస్కారం! నేను CivicShield చట్టపరమైన సహాయకుడిని. మీ ప్రశ్నను సరళ పదాల్లో అడగండి — సంబంధిత చట్టం, ఆచరణాత్మక చర్యలు మరియు అధికారిక మూలాలను వివరిస్తాను.',
    welcomePrivacy:
      'ఆధార్ నంబర్, OTP, పాస్‌వర్డ్ లేదా బ్యాంక్ వివరాల వంటి గోప్య సమాచారం పంచవద్దు.',
    inputPlaceholder: 'మీ చట్టపరమైన ప్రశ్న ఇక్కడ రాయండి...',
    send: 'పంపండి',
    clear: 'సంభాషణ తొలగించు',
    demoMode: 'డెమో మోడ్ — సమాధానాలు సరిచూచిన సాధారణ ప్రశ్నల నుండి, ప్రత్యక్ష AI కాదు.',
    suggestionsTitle: 'ఇవి అడగండి',
    thinking: 'సమాధానం సిద్ధమవుతోంది...',
    noMatch: 'ఈ ప్రశ్నకు సరిచూచిన సమాధానం దొరకలేదు.',
    noMatchSub: 'క్రింది అంశాలను ఎంచుకోండి, లేదా వేరే పదాల్లో అడగండి.',
    disclaimer:
      'ఇది సాధారణ చట్టపరమైన సమాచారం, వృత్తిపరమైన చట్టపరమైన సలహా కాదు. చట్టాలు మారవచ్చు మరియు రాష్ట్రాన్ని బట్టి భిన్నంగా ఉండవచ్చు.',
    privacyNote: 'ఇక్కడ గోప్యమైన వ్యక్తిగత సమాచారం పంచవద్దు.',
    emergencyNote: 'అత్యవసరం: పోలీస్ 112 · మహిళా హెల్ప్‌లైన్ 181 · సైబర్ మోసం 1930',
    stateNote:
      'మీరు ఏ రాష్ట్రంలో ఉన్నారో చెప్పగలరా? అద్దె, వేతనాల వంటి కొన్ని నియమాలు రాష్ట్రాన్ని బట్టి మారతాయి.',
    goToRights: 'మీ హక్కులు తెలుసుకోండి',
    explanationLabel: 'సరళ పదాల్లో',
    provisionsLabel: 'సంబంధిత చట్టపరమైన నిబంధనలు',
    stepsLabel: 'మీరు ఏమి చేయగలరు?',
    sourcesLabel: 'అధికారిక మూలాలు',
    lawyerLabel: 'న్యాయవాదిని ఎప్పుడు సంప్రదించాలి',
    copy: 'సమాధానం కాపీ చేయండి',
    copied: 'కాపీ అయింది',
    retry: 'మళ్లీ ప్రయత్నించండి',
    liveAiLabel: 'ప్రత్యక్ష AI',
    faqLabel: 'సరిచూచిన FAQ',
    errorNote: 'AI సేవ ప్రస్తుతం అందుబాటులో లేదు. మళ్లీ ప్రయత్నించవచ్చు లేదా క్రింద సరిచూచిన సమాధానాలు చూడవచ్చు.',
    uncertainNote: 'ఇక్కడ చట్టపరమైన వివరాలపై నాకు పూర్తి ఖచ్చితత్వం లేదు — దయచేసి అధికారిక మూలం లేదా అర్హులైన న్యాయవాదితో నిర్ధారించుకోండి.',
    bannerLive: 'ప్రత్యక్ష AI అనుసంధానమైంది — సమాధానాలు తక్షణమే సృష్టించబడతాయి. ఇది సాధారణ చట్టపరమైన సమాచారం, వృత్తిపరమైన సలహా కాదు.',
    kbGroundedLabel: 'CivicShield సరిచూచిన జ్ఞాన భాండాగారంపై ఆధారిత సమాధానం',
  },
};

export const FAQS: Faq[] = [
  {
    id: 'fundamental-rights',
    strongKeywords: [
      'fundamental',
      'rights',
      'constitution',
      'equality',
      'freedom',
      'मौलिक',
      'अधिकार',
      'संविधान',
      'समानता',
      'ಮೂಲಭೂತ',
      'ಹಕ್ಕುಗಳು',
      'ಸಂವಿಧಾನ',
      'ప్రాథమిక',
      'హక్కులు',
      'రాజ్యాంగ',
    ],
    weakKeywords: ['right', 'freedoms', 'अधिकारों', 'ಹಕ್ಕು', 'హక్కు'],
    provisions: [
      'Articles 12–35, Constitution of India',
      'Article 21A — right to education (children aged 6–14)',
    ],
    sources: [
      { label: 'India Code — Constitution of India', url: 'https://www.indiacode.nic.in' },
      { label: 'National Legal Services Authority (NALSA)', url: 'https://nalsa.gov.in' },
    ],
    prompt: {
      en: 'What are my fundamental rights?',
      hi: 'मेरे मौलिक अधिकार क्या हैं?',
      kn: 'ನನ್ನ ಮೂಲಭೂತ ಹಕ್ಕುಗಳು ಯಾವುವು?',
      te: 'నా ప్రాథమిక హక్కులు ఏమిటి?',
    },
    content: {
      en: {
        title: 'Your Fundamental Rights',
        explanation:
          'The Constitution of India guarantees basic protections to every person: equality before the law, freedom of speech and movement, protection from forced labour and child labour, freedom of religion, and the right to approach the courts if any of these are violated. Children aged 6 to 14 also have the right to free education.',
        steps: [
          'Identify which right is affected — equality, freedom, exploitation or education.',
          'Collect any letters, messages or records connected to the problem.',
          'Raise the issue in writing with the department or authority concerned.',
          'If it is not resolved, visit your District Legal Services Authority (DLSA) or approach the High Court.',
        ],
        whenLawyer:
          'If a public authority has violated your rights and written complaints have not worked, a writ petition in the High Court may be needed — a lawyer or free legal aid can help you file it.',
      },
      hi: {
        title: 'आपके मौलिक अधिकार',
        explanation:
          'भारत का संविधान हर व्यक्ति को बुनियादी सुरक्षा देता है: कानून के सामने समानता, बोलने और घूमने की आज़ादी, ज़बरदस्ती मज़दूरी और बाल मज़दूरी से सुरक्षा, धर्म की आज़ादी, और अधिकार टूटने पर अदालत जाने का अधिकार। 6 से 14 साल के बच्चों को मुफ्त शिक्षा का अधिकार भी है।',
        steps: [
          'पहचानें कि कौन-सा अधिकार प्रभावित हुआ है — समानता, आज़ादी, शोषण या शिक्षा।',
          'समस्या से जुड़े पत्र, संदेश या रिकॉर्ड संभालकर रखें।',
          'संबंधित विभाग या अधिकारी को लिखित रूप में शिकायत करें।',
          'हल न मिले तो ज़िला विधिक सेवा प्राधिकरण (DLSA) जाएँ या हाई कोर्ट का रुख करें।',
        ],
        whenLawyer:
          'अगर किसी सरकारी अधिकारी ने आपका अधिकार छीना है और लिखित शिकायतों से समाधान नहीं मिला, तो हाई कोर्ट में रिट याचिका लग सकती है — वकील या मुफ्त विधिक सहायता इसमें मदद करेगी।',
      },
      kn: {
        title: 'ನಿಮ್ಮ ಮೂಲಭೂತ ಹಕ್ಕುಗಳು',
        explanation:
          'ಭಾರತದ ಸಂವಿಧಾನ ಪ್ರತಿಯೊಬ್ಬ ವ್ಯಕ್ತಿಗೂ ಮೂಲಭೂತ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ: ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆ, ಮಾತನಾಡುವ ಮತ್ತು ಚಲಿಸುವ ಸ್ವಾತಂತ್ರ್ಯ, ಬಲವಂತದ ದುಡಿಮೆ ಮತ್ತು ಬಾಲಕಾರ್ಮಿಕ ಪದ್ಧತಿಯಿಂದ ರಕ್ಷಣೆ, ಧರ್ಮದ ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ಹಕ್ಕು ಉಲ್ಲಂಘನೆಯಾದಾಗ ನ್ಯಾಯಾಲಯ ಉದ್ದೇಶಿಸುವ ಹಕ್ಕು. 6–14 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಶಿಕ್ಷಣದ ಹಕ್ಕೂ ಇದೆ.',
        steps: [
          'ಯಾವ ಹಕ್ಕು ಪರಿಣಾಮ ಬೀರಿದೆ ಎಂದು ಗುರುತಿಸಿ — ಸಮಾನತೆ, ಸ್ವಾತಂತ್ರ್ಯ, ದೋಷ ಅಥವಾ ಶಿಕ್ಷಣ.',
          'ಸಮಸ್ಯೆಗೆ ಸಂಬಂಧಿಸಿದ ಪತ್ರಗಳು, ಸಂದೇಶಗಳು ಅಥವಾ ದಾಖಲೆಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ.',
          'ಸಂಬಂಧಿಸಿದ ಇಲಾಖೆ ಅಥವಾ ಅಧಿಕಾರಿಗೆ ಬರವಣಿಗೆಯಲ್ಲಿ ದೂರು ನೀಡಿ.',
          'ಪರಿಹಾರವಿಲ್ಲದಿದ್ದರೆ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ (DLSA) ಭೇಟಿ ಮಾಡಿ ಅಥವಾ ಹೈಕೋರ್ಟ್ ಸಂಪರ್ಕಿಸಿ.',
        ],
        whenLawyer:
          'ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ ನಿಮ್ಮ ಹಕ್ಕನ್ನು ಉಲ್ಲಂಘಿಸಿದ್ದರೆ ಮತ್ತು ಬರವಣಿಗೆಯ ದೂರುಗಳಿಂದ ಪರಿಹಾರ ಸಿಗದಿದ್ದರೆ, ಹೈಕೋರ್ಟ್‌ನಲ್ಲಿ ರಿಟ್ ಯಾಚಿಕೆ ಬೇಕಾಗಬಹುದು — ವಕೀಲರು ಅಥವಾ ಉಚಿತ ಕಾನೂನು ಸಹಾಯ ಇದರಲ್ಲಿ ನೆರವಾಗುತ್ತದೆ.',
      },
      te: {
        title: 'మీ ప్రాథమిక హక్కులు',
        explanation:
          'భారత రాజ్యాంగం ప్రతి వ్యక్తికి ప్రాథమిక రక్షణలు కల్పిస్తుంది: చట్టం ముందు సమానత్వం, మాట్లాడే మరియు సంచరించే స్వేచ్ఛ, బలవంతపు శ్రామిక మరియు బాల కార్మిక నుండి రక్షణ, మత స్వేచ్ఛ మరియు హక్కులు ఉల్లంఘించబడితే న్యాయస్థానాలను ఆశ్రయించే హక్కు. 6–14 ఏళ్ల పిల్లలకు ఉచిత విద్యా హక్కు కూడా ఉంది.',
        steps: [
          'ఏ హక్కు ప్రభావితమైందో గుర్తించండి — సమానత్వం, స్వేచ్ఛ, దోపిడీ లేదా విద్య.',
          'సమస్యకు సంబంధించిన ఉత్తరప్రత్తరాలు, సందేశాలు లేదా రికార్డులను భద్రపరచండి.',
          'సంబంధిత శాఖ లేదా అధికారికి లిఖితరూపంలో ఫిర్యాదు చేయండి.',
          'పరిష్కారం లేకపోతే జిల్లా చట్టసేవల సంస్థ (DLSA) సందర్శించండి లేదా హైకోర్టును సంప్రదించండి.',
        ],
        whenLawyer:
          'ప్రభుత్వ అధికారి మీ హక్కును ఉల్లంఘించి, లిఖిత ఫిర్యాదులతో పరిష్కారం లేకపోతే, హైకోర్టులో రిట్ పిటిషన్ అవసరం కావచ్చు — న్యాయవాది లేదా ఉచిత చట్టసేవలు సహాయపడతాయి.',
      },
    },
  },
  {
    id: 'security-deposit',
    strongKeywords: [
      'landlord',
      'deposit',
      'tenant',
      'rent',
      'security',
      'eviction',
      'मकान',
      'मालिक',
      'जमा',
      'किराया',
      'किरायेदार',
      'ಮಾಲೀಕ',
      'ಠೇವಣಿ',
      'ಬಾಡಿಗೆ',
      'ಬಾಡಿಗೆದಾರ',
      'యజమాని',
      'డిపాజిట్',
      'అద్దె',
    ],
    weakKeywords: ['house', 'flat', 'vacate', 'घर', 'ಮನೆ', 'ಗೃಹ', 'ఇల్లు'],
    stateMatters: true,
    provisions: [
      'Model Tenancy Act, 2019 (a model law — applies in a state only after it is adopted there)',
      'Applicable state Rent Control Act / tenancy law',
    ],
    sources: [
      { label: 'India Code — central and state laws', url: 'https://www.indiacode.nic.in' },
      { label: 'NALSA — free legal aid', url: 'https://nalsa.gov.in' },
    ],
    prompt: {
      en: 'My landlord is refusing to return my security deposit. What can I do?',
      hi: 'मकान मालिक सुरक्षा जमा नहीं लौटा रहा। मैं क्या करूँ?',
      kn: 'ಮನೆಯ ಮಾಲೀಕ ಠೇವಣಿ ವಾಪಸ್ ನೀಡುತ್ತಿಲ್ಲ. ನಾನು ಏನು ಮಾಡಬಹುದು?',
      te: 'యజమాని డిపాజిట్ తిరిగి ఇవ్వడం లేదు. నేను ఏమి చేయాలి?',
    },
    content: {
      en: {
        title: 'Security Deposit Not Returned',
        explanation:
          'Your security deposit is your own money, held by the landlord as protection against damage. Ordinary wear and tear from living in the home cannot be deducted. Many states are adopting rules based on the Model Tenancy Act, 2019, which caps home deposits at two months\u2019 rent — but the exact rule for your city depends on your state\u2019s law.',
        steps: [
          'Give the landlord a written demand for the refund, with a forwarding address and a deadline.',
          'Attach proof: the rent agreement, receipts, bank/UPI statements and photos of the home\u2019s condition.',
          'If refused, file a complaint with the rent authority of your city (where it exists), or a civil claim in court.',
          'Free legal aid (DLSA) can help you draft and file the claim at no cost.',
        ],
        whenLawyer:
          'If the amount is large or the landlord has filed a case against you, consult a lawyer — the DLSA provides one free if you qualify.',
      },
      hi: {
        title: 'सुरक्षा जमा राशि नहीं लौटाई जा रही',
        explanation:
          'सुरक्षा जमा आपका ही पैसा है, जिसे मकान मालिक नुक़सान की आशंका में रखता है। घर में रहने से होने वाली सामान्य मरम्मत-से-पहनाव की कटौती नहीं की जा सकती। कई राज्य आदर्श किराया कानून (Model Tenancy Act), 2019 आधारित नियम अपना रहे हैं, जो घर की जमा को दो महीने के किराये तक सीमित करता है — पर आपके शहर का सटीक नियम आपके राज्य के कानून पर निर्भर करता है।',
        steps: [
          'मकान मालिक को जमा वापसी की लिखित मांग करें — नया पता और समय-सीमा देकर।',
          'प्रमाण संलग्न करें: किराया करार, रसीदें, बैंक/UPI विवरण और घर की स्थिति की तस्वीरें।',
          'मना करने पर अपने शहर के किराया प्राधिकरण (जहाँ हो) में शिकायत करें, या अदालत में दावा दायर करें।',
          'मुफ्त विधिक सहायता (DLSA) दावा लिखने और दायर करने में नि:शुल्क मदद कर सकती है।',
        ],
        whenLawyer:
          'राशि अधिक हो या मकान मालिक ने आपके विरुद्ध केस कर दिया हो, तो वकील से सलाह लें — योग्यता होने पर DLSA मुफ्त वकील देता है।',
      },
      kn: {
        title: 'ಠೇವಣಿ ಹಣ ವಾಪಸ್ ಆಗುತ್ತಿಲ್ಲ',
        explanation:
          'ಠೇವಣಿ ಹಣ ನಿಮ್ಮದೇ; ಮನೆಯ ಮಾಲೀಕ ಅದನ್ನು ಹಾನಿ ಭದ್ರತೆಗಾಗಿ ಇಟ್ಟಿರುತ್ತಾನೆ. ಮನೆಯಲ್ಲಿ ವಾಸಿಸುವುದರಿಂದ ಆಗುವ ಸಾಮಾನ್ಯ ಸವೆತಕ್ಕೆ ಕಡಿತ ಮಾಡಲಾಗುವುದಿಲ್ಲ. ಅನೇಕ ರಾಜ್ಯಗಳು ಮಾದರಿ ಬಾಡಿಗೆ ಕಾಯ್ದೆ (Model Tenancy Act), 2019 ಆಧಾರಿತ ನಿಯಮಗಳನ್ನು ಅಳವಡಿಸಿಕೊಳ್ಳುತ್ತಿವೆ — ಇದು ಮನೆ ಠೇವಣಿಯನ್ನು ಎರಡು ತಿಂಗಳ ಬಾಡಿಗೆಗೆ ಮಿತಿಗೊಳಿಸುತ್ತದೆ; ಆದರೆ ನಿಮ್ಮ ನಗರದ ನಿಯಮ ನಿಮ್ಮ ರಾಜ್ಯದ ಕಾನೂನನ್ನು ಅವಲಂಬಿಸಿದೆ.',
        steps: [
          'ಮಾಲೀಕರಿಗೆ ಠೇವಣಿ ವಾಪಸ್ ಬರವಣಿಗೆಯಲ್ಲಿ ಕೇಳಿ — ಹೊಸ ವಿಳಾಸ ಮತ್ತು ಗಡುವಿನೊಂದಿಗೆ.',
          'ಪುರಾವೆ ಸೇರಿಸಿ: ಬಾಡಿಗೆ ಒಪ್ಪಂದ, ರಶೀದಿಗಳು, ಬ್ಯಾಂಕ್/UPI ವಿವರಗಳು ಮತ್ತು ಮನೆಯ ಸ್ಥಿತಿಯ ಫೋಟೋಗಳು.',
          'ನಿರಾಕರಿಸಿದರೆ ನಗರದ ಬಾಡಿಗೆ ಪ್ರಾಧಿಕಾರಕ್ಕೆ ದೂರು ನೀಡಿ (ಇದ್ದಲ್ಲಿ), ಅಥವಾ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಕ್ಲೈಮ್ ಸಲ್ಲಿಸಿ.',
          'ಉಚಿತ ಕಾನೂನು ಸಹಾಯ (DLSA) ಕ್ಲೈಮ್ ಬರೆಯಲು ಮತ್ತು ಸಲ್ಲಿಸಲು ಉಚಿತವಾಗಿ ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
        ],
        whenLawyer:
          'ಮೊತ್ತ ದೊಡ್ಡದಾಗಿದ್ದರೆ ಅಥವಾ ಮಾಲೀಕ ಪ್ರಕರಣ ಹೂಡಿದ್ದರೆ ವಕೀಲರನ್ನು ಸಂಪರ್ಕಿಸಿ — ಅರ್ಹತೆ ಇದ್ದರೆ DLSA ಉಚಿತ ವಕೀಲ ನೀಡುತ್ತದೆ.',
      },
      te: {
        title: 'డిపాజిట్ తిరిగి ఇవ్వడం లేదు',
        explanation:
          'డిపాజిట్ మీ డబ్బే; యజమాని దాన్ని నష్ట భద్రతగా ఉంచుతాడు. ఇంట్లో నివసించడం వల్ల కలిగే సాధారణ ధరింపుకు కటౌట్ చేయకూడదు. అనేక రాష్ట్రాలు మోడల్ టెనెన్సీ చట్టం (Model Tenancy Act), 2019 ఆధారిత నియమాలు అమలు చేస్తున్నాయి — ఇది ఇంటి డిపాజిట్‌ను రెండు నెలల అద్దెకు పరిమితం చేస్తుంది; అయితే మీ నగరపు నియమం మీ రాష్ట్ర చట్టంపై ఆధారపడి ఉంటుంది.',
        steps: [
          'యజమానికి డిపాజిట్ రీఫండ్ కోసం లిఖితపూర్వక డిమాండ్ చేయండి — కొత్త చిరునామా మరియు గడువుతో.',
          'రుజువులు జోడించండి: అద్దె ఒప్పందం, రసీదులు, బ్యాంక్/UPI వివరాలు మరియు ఇంటి స్థితి ఫోటోలు.',
          'తిరస్కరిస్తే మీ నగర అద్దె ప్రాధికార సంస్థలో ఫిర్యాదు చేయండి (ఉన్నచోట), లేదా కోర్టులో క్లెయిమ్ దాఖలు చేయండి.',
          'ఉచిత చట్టసేవలు (DLSA) క్లెయిమ్ రాయడంలో మరియు దాఖలు చేయడంలో ఉచితంగా సహాయపడతాయి.',
        ],
        whenLawyer:
          'మొత్తం ఎక్కువగా ఉంటే లేదా యజమాని మీపై కేసు వేస్తే న్యాయవాదిని సంప్రదించండి — అర్హత ఉంటే DLSA ఉచిత న్యాయవాదిని ఇస్తుంది.',
      },
    },
  },
  {
    id: 'cybercrime-fraud',
    strongKeywords: [
      'cyber',
      'fraud',
      'scam',
      'otp',
      'hacking',
      'hacked',
      'upi',
      'साइबर',
      'धोखाधड़ी',
      'ऑनलाइन',
      'ठगी',
      'ಸೈಬರ್',
      'ವಂಚನೆ',
      'ಆನ್‌ಲೈನ್',
      'సైబర్',
      'మోసం',
      'ఆన్‌లైన్',
    ],
    weakKeywords: ['online', 'money', 'bank', 'report', 'पैसा', 'बैंक', 'ಹಣ', 'డబ్బు'],
    provisions: [
      'Sections 66C and 66D, Information Technology Act, 2000',
      'Cheating provisions of the Bharatiya Nyaya Sanhita, 2023 (formerly Sections 415–420, IPC)',
      'RBI circulars limiting a customer\u2019s liability for unauthorised transactions',
    ],
    sources: [
      { label: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in' },
      { label: 'Cyber Helpline (financial fraud)', url: 'tel:1930' },
    ],
    prompt: {
      en: 'How can I report online financial fraud?',
      hi: 'ऑनलाइन आर्थिक धोखाधड़ी की शिकायत कैसे करें?',
      kn: 'ಆನ್‌ಲೈನ್ ಆರ್ಥಿಕ ವಂಚನೆಯನ್ನು ಹೇಗೆ ದೂರು ಮಾಡುವುದು?',
      te: 'ఆన్‌లైన్ ఆర్థిక మోసాన్ని ఎలా ఫిర్యాదు చేయాలి?',
    },
    content: {
      en: {
        title: 'Reporting Online Fraud and Cybercrime',
        explanation:
          'If money is stolen through UPI, net banking or a fake app, act within the first hour — quick reporting gives the best chance of freezing the money before it is moved on. Cybercrime can be reported online from anywhere in India, without visiting a police station first.',
        steps: [
          'Call helpline 1930 immediately, or file on cybercrime.gov.in with the transaction ID.',
          'Inform your bank\u2019s fraud desk and ask them to flag the transaction.',
          'Keep screenshots, transaction IDs, phone numbers and links as evidence.',
          'Also file a written complaint at the local police station and keep the acknowledgement number.',
        ],
        whenLawyer:
          'For large losses, frozen accounts or repeated harassment, a lawyer\u2019s notice or a court complaint may be needed — the DLSA can guide you free of cost.',
      },
      hi: {
        title: 'ऑनलाइन धोखाधड़ी और साइबर अपराध की शिकायत',
        explanation:
          'अगर UPI, नेट बैंकिंग या नकली ऐप से आपका पैसा निकाल लिया गया है, तो पहले एक घंटे के अंदर काम करें — जल्दी शिकायत से पैसा आगे जाने से पहले रोकने की सबसे अच्छी संभावना रहती है। साइबर अपराध की शिकायत पूरे भारत से ऑनलाइन की जा सकती है, पहले थाने जाने की ज़रूरत नहीं।',
        steps: [
          'तुरंत हेल्पलाइन 1930 पर कॉल करें, या cybercrime.gov.in पर लेन-देन नंबर के साथ शिकायत दर्ज करें।',
          'अपने बैंक के फ्रॉड डेस्क को सूचित करें और लेन-देन रोकने को कहें।',
          'स्क्रीनशॉट, लेन-देन नंबर, फ़ोन नंबर और लिंक सबूत के रूप में रखें।',
          'स्थानीय थाने में भी लिखित शिकायत दर्ज कराएँ और पावती नंबर संभालकर रखें।',
        ],
        whenLawyer:
          'बड़े नुक़सान, फ्रीज़ खाते या बार-बार उत्पीड़न की स्थिति में वकील का नोटिस या अदालती शिकायत ज़रूरी हो सकती है — DLSA नि:शुल्क मार्गदर्शन देता है।',
      },
      kn: {
        title: 'ಆನ್‌ಲೈನ್ ವಂಚನೆ ಮತ್ತು ಸೈಬರ್ ಅಪರಾಧ ದೂರು',
        explanation:
          'UPI, ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಅಥವಾ ನಕಲಿ ಆ್ಯಪ್ ಮೂಲಕ ಹಣ ಕಳೆದುಕೊಂಡರೆ ಮೊದಲ ಗಂಟೆಯೊಳಗೆ ಕ್ರಮ ತೆಗೆದುಕೊಳ್ಳಿ — ಬೇಗ ದೂರು ನೀಡಿದರೆ ಹಣ ವರ್ಗವಾಗುವ ಮೊದಲೇ ಸ್ಥಗಿತಗೊಳಿಸುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು. ಸೈಬರ್ ಅಪರಾಧದ ದೂರು ಭಾರತದ ಎಲ್ಲಿಂದಲೇ ಆನ್‌ಲೈನ್ ನೀಡಬಹುದು, ಮೊದಲು ಪೊಲೀಸ್ ಠಾಣೆಗೆ ಹೋಗುವ ಅಗತ್ಯವಿಲ್ಲ.',
        steps: [
          'ತಕ್ಷಣ ಹೆಲ್ಪ್‌ಲೈನ್ 1930 ಗೆ ಕರೆ ಮಾಡಿ, ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ವ್ಯವಹಾರ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ದೂರು ನೋಂದಣಿ ಮಾಡಿ.',
          'ನಿಮ್ಮ ಬ್ಯಾಂಕಿನ ಫ್ರಾಡ್ ಡೆಸ್ಕ್‌ಗೆ ತಿಳಿಸಿ ವ್ಯವಹಾರ ಗುರುತಿಸಲು ಕೇಳಿ.',
          'ಸ್ಕ್ರೀನ್‌ಶಾಟ್, ವ್ಯವಹಾರ ಸಂಖ್ಯೆ, ದೂರವಾಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ಲಿಂಕ್‌ಗಳನ್ನು ಸಾಕ್ಷ್ಯವಾಗಿ ಉಳಿಸಿ.',
          'ಸ್ಥಳೀಯ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿಯೂ ಬರವಣಿಗೆಯ ದೂರು ನೀಡಿ ಮತ್ತು ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆ ಇಟ್ಟುಕೊಳ್ಳಿ.',
        ],
        whenLawyer:
          'ದೊಡ್ಡ ನಷ್ಟ, ಸ್ಥಗಿತ ಖಾತೆ ಅಥವಾ ಪದೇ ಪದೇ ಕಿರುಕುಳದ ಸಂದರ್ಭದಲ್ಲಿ ವಕೀಲರ ನೋಟಿಸ್ ಅಥವಾ ನ್ಯಾಯಾಲಯದ ದೂರು ಬೇಕಾಗಬಹುದು — DLSA ಉಚಿತವಾಗಿ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.',
      },
      te: {
        title: 'ఆన్‌లైన్ మోసం మరియు సైబర్ నేర ఫిర్యాదు',
        explanation:
          'UPI, నెట్ బ్యాంకింగ్ లేదా నకిలీ యాప్ ద్వారా డబ్బు కాజేయబడితే మొదటి గంటలోనే చర్య తీసుకోండి — త్వరగా ఫిర్యాదు చేస్తే డబ్బు వెళ్లడానికి ముందే స్తంభింపజేసే అవకాశం ఎక్కువ. సైబర్ నేరాలను భారతం మొత్తం నుండి ఆన్‌లైన్‌లో ఫిర్యాదు చేయవచ్చు, మొదట పోలీస్ స్టేషన్ వెళ్లాల్సిన అవసరం లేదు.',
        steps: [
          'వెంటనే హెల్ప్‌లైన్ 1930కు కాల్ చేయండి, లేదా cybercrime.gov.in లో లావాదేవీ నంబర్‌తో ఫిర్యాదు నమోదు చేయండి.',
          'మీ బ్యాంక్ ఫ్రాడ్ డెస్క్‌కు తెలియజేసి లావాదేవీ గుర్తించమనండి.',
          'స్క్రీన్‌షాట్‌లు, లావాదేవీ నంబర్లు, ఫోన్ నంబర్లు మరియు లింక్‌లను సాక్ష్యంగా ఉంచండి.',
          'స్థానిక పోలీస్ స్టేషన్‌లో కూడా లిఖిత ఫిర్యాదు చేసి, రసీదు నంబర్ ఉంచుకోండి.',
        ],
        whenLawyer:
          'పెద్ద నష్టం, స్తంభించిన ఖాతాలు లేదా వారం వారం వేధింపుల సందర్భంలో న్యాయవాది నోటీసు లేదా కోర్టు ఫిర్యాదు అవసరం కావచ్చు — DLSA ఉచితంగా మార్గదర్శకత్వం ఇస్తుంది.',
      },
    },
  },
  {
    id: 'free-legal-aid',
    strongKeywords: [
      'aid',
      'lawyer',
      'advocate',
      'निःशुल्क',
      'मुफ्त',
      'वकील',
      'ಉಚಿತ',
      'ವಕೀಲ',
      'ఉచిత',
      'న్యాయవాది',
    ],
    weakKeywords: [
      'free',
      'legal',
      'help',
      'assistance',
      'कानूनी',
      'सहायता',
      'ಕಾನೂನು',
      'ಸಹಾಯ',
      'చట్టపరమైన',
      'సహాయం',
    ],
    provisions: [
      'Article 39A, Constitution of India',
      'Legal Services Authorities Act, 1987',
    ],
    sources: [
      { label: 'NALSA — apply for free legal aid', url: 'https://nalsa.gov.in' },
      { label: 'NALSA Helpline', url: 'tel:15100' },
    ],
    prompt: {
      en: 'How can I obtain free legal assistance in India?',
      hi: 'भारत में मुफ्त कानूनी सहायता कैसे पाएँ?',
      kn: 'ಭಾರತದಲ್ಲಿ ಉಚಿತ ಕಾನೂನು ಸಹಾಯ ಹೇಗೆ ಪಡೆಯುವುದು?',
      te: 'భారతదేశంలో ఉచిత చట్టసేవలు ఎలా పొందాలి?',
    },
    content: {
      en: {
        title: 'Getting Free Legal Aid',
        explanation:
          'Every citizen who cannot afford a lawyer is entitled to free legal services, and every woman is entitled regardless of income. This covers a free lawyer, help with documents and court fee exemptions — provided by the Legal Services Authorities in every district.',
        steps: [
          'Visit the District Legal Services Authority (DLSA) office in your district court, or call NALSA helpline 15100.',
          'Carry an ID proof; women and eligible categories do not need income proof.',
          'You can also apply online through NALSA\u2019s website (nalsa.gov.in).',
          'Explain your problem — the DLSA lawyer will advise you and can represent you in court.',
        ],
        whenLawyer:
          'Free legal aid itself provides a qualified lawyer, so you do not need to pay anyone. If someone demands money for \u201cfree\u201d aid, report it to NALSA.',
      },
      hi: {
        title: 'मुफ्त कानूनी सहायता कैसे पाएँ',
        explanation:
          'जो नागरिक वकील का खर्च नहीं उठा सकते, उन्हें मुफ्त कानूनी सेवाओं का अधिकार है, और सभी महिलाओं को आय देखे बिना यह अधिकार मिलता है। इसमें मुफ्त वकील, दस्तावेज़ में मदद और कोर्ट फीस में छूट शामिल है — हर ज़िले का विधिक सेवा प्राधिकरण यह उपलब्ध कराता है।',
        steps: [
          'अपने ज़िला अदालत परिसर में ज़िला विधिक सेवा प्राधिकरण (DLSA) कार्यालय जाएँ, या NALSA हेल्पलाइन 15100 पर कॉल करें।',
          'पहचान पत्र साथ लाएँ; महिलाओं और योग्य वर्गों को आय प्रमाण की ज़रूरत नहीं।',
          'NALSA की वेबसाइट (nalsa.gov.in) से ऑनलाइन भी आवेदन कर सकते हैं।',
          'अपनी समस्या बताएँ — DLSA वकील सलाह देगा और अदालत में आपका प्रतिनिधित्व कर सकता है।',
        ],
        whenLawyer:
          'मुफ्त विधिक सहायता में ही योग्य वकील मिलता है, इसलिए किसी को पैसा देने की ज़रूरत नहीं। अगर कोई \u201cमुफ्त\u201d सहायता के नाम पर पैसा मांगे, तो NALSA को सूचित करें।',
      },
      kn: {
        title: 'ಉಚಿತ ಕಾನೂನು ಸಹಾಯ ಪಡೆಯುವುದು',
        explanation:
          'ವಕೀಲರ ವೆಚ್ಚ ಭರಿಸಲಾಗದ ಪ್ರತಿ ನಾಗರಿಕರಿಗೆ ಉಚಿತ ಕಾನೂನು ಸೇವೆಗಳ ಹಕ್ಕು ಇದೆ, ಮತ್ತು ಆದಾಯ ಲೆಕ್ಕಿಸದೆ ಎಲ್ಲಾ ಮಹಿಳೆಯರಿಗೂ ಈ ಹಕ್ಕು ಇದೆ. ಇದರಲ್ಲಿ ಉಚಿತ ವಕೀಲ, ದಾಖಲೆ ಸಹಾಯ ಮತ್ತು ನ್ಯಾಯಾಲಯ ಶುಲ್ಕ ವಿನಾಯಿತಿ ಸೇರಿವೆ — ಪ್ರತಿ ಜಿಲ್ಲೆಯ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ ಇದನ್ನು ಒದಗಿಸುತ್ತದೆ.',
        steps: [
          'ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯದ ಆವರಣದಲ್ಲಿರುವ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ (DLSA) ಕಚೇರಿ ಭೇಟಿ ಮಾಡಿ, ಅಥವಾ NALSA ಹೆಲ್ಪ್‌ಲೈನ್ 15100 ಗೆ ಕರೆ ಮಾಡಿ.',
          'ಗುರುತಿನ ಚೀಟಿ ತನ್ನಿ; ಮಹಿಳೆಯರು ಮತ್ತು ಅರ್ಹ ವರ್ಗಗಳಿಗೆ ಆದಾಯ ಪ್ರಮಾಣ ಬೇಡ.',
          'NALSA ವೆಬ್‌ಸೈಟ್ (nalsa.gov.in) ಮೂಲಕ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
          'ನಿಮ್ಮ ಸಮಸ್ಯೆ ವಿವರಿಸಿ — DLSA ವಕೀಲರು ಸಲಹೆ ನೀಡುತ್ತಾರೆ ಮತ್ತು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಪ್ರತಿನಿಧಿಸಬಹುದು.',
        ],
        whenLawyer:
          'ಉಚಿತ ಕಾನೂನು ಸಹಾಯದಲ್ಲೇ ಅರ್ಹ ವಕೀಲರು ಸಿಗುತ್ತಾರೆ, ಆದ್ದರಿಂದ ಯಾರಿಗೂ ಹಣ ಕೊಡಬೇಕಾಗಿಲ್ಲ. \u201cಉಚಿತ\u201d ಸಹಾಯ ಹೆಸರಿನಲ್ಲಿ ಯಾರಾದರೂ ಹಣ ಕೇಳಿದರೆ NALSA ಗೆ ದೂರು ನೀಡಿ.',
      },
      te: {
        title: 'ఉచిత చట్టసేవలు పొందడం',
        explanation:
          'న్యాయవాది ఖర్చు భరించలేని పౌరులందరికీ ఉచిత చట్టసేవల హక్కు ఉంది, ఆదాయం చూసకుండా అందరు మహిళలకు కూడా ఈ హక్కు ఉంది. ఇందులో ఉచిత న్యాయవాది, పత్రాల సహాయం మరియు కోర్టు రుసుము మినహాయింపు ఉంటాయి — ప్రతి జిల్లా చట్టసేవల సంస్థ ఇవి అందిస్తుంది.',
        steps: [
          'మీ జిల్లా కోర్టు ఆవరణలోని జిల్లా చట్టసేవల సంస్థ (DLSA) కార్యాలయం సందర్శించండి, లేదా NALSA హెల్ప్‌లైన్ 15100కు కాల్ చేయండి.',
          'గుర్తింపు కార్డు తీసుకరండి; మహిళలకు మరియు అర్హ వర్గాలకు ఆదాయ ప్రమాణపత్రం అవసరం లేదు.',
          'NALSA వెబ్‌సైట్ (nalsa.gov.in) ద్వారా ఆన్‌లైన్‌లో కూడా దరఖాస్తు చేయవచ్చు.',
          'మీ సమస్య వివరించండి — DLSA న్యాయవాది సలహా ఇస్తారు, కోర్టులో ప్రాతినిధ్యం వహించగలరు.',
        ],
        whenLawyer:
          'ఉచిత చట్టసేవల్లోనే అర్హులైన న్యాయవాది లభిస్తారు కాబట్టి ఎవరికీ డబ్బు చెల్లించాల్సిన అవసరం లేదు. \u201cఉచిత\u201d సహాయం పేరుతో ఎవరైనా డబ్బు అడిగితే NALSAకు ఫిర్యాదు చేయండి.',
      },
    },
  },
  {
    id: 'unpaid-salary',
    strongKeywords: [
      'salary',
      'wage',
      'wages',
      'employer',
      'unpaid',
      'वेतन',
      'तनख्वाह',
      'मज़दूरी',
      'मालिक',
      'ಸಂಬಳ',
      'ವೇತನ',
      'ಉದ್ಯೋಗದಾತ',
      'జీతం',
      'వేతనం',
      'యజమాని',
    ],
    weakKeywords: ['salary', 'job', 'work', 'pay', 'paid', 'नौकरी', 'ಕೆಲಸ', 'ಉದ್ಯೋಗ', 'పని', 'ఉద్యోగం'],
    stateMatters: true,
    provisions: [
      'Payment of Wages Act, 1936 (Sections 4–7)',
      'Minimum Wages Act, 1948 — paying below the notified minimum is illegal',
      'Code on Wages, 2019 (as states implement it)',
    ],
    sources: [
      { label: 'Ministry of Labour & Employment', url: 'https://labour.gov.in' },
      { label: 'NALSA — free legal aid', url: 'https://nalsa.gov.in' },
    ],
    prompt: {
      en: 'What should I do if my employer does not pay my salary?',
      hi: 'मालिक वेतन न दे तो मुझे क्या करना चाहिए?',
      kn: 'ಉದ್ಯೋಗದಾತ ಸಂಬಳ ನೀಡದಿದ್ದರೆ ನಾನು ಏನು ಮಾಡಬೇಕು?',
      te: 'యజమాని జీతం చెల్లించకపోతే నేను ఏం చేయాలి?',
    },
    content: {
      en: {
        title: 'Employer Not Paying Salary',
        explanation:
          'Wages must be paid on time and without unauthorised deductions — a wage period cannot exceed one month, and payment is due by a fixed date after it ends. Deducting money as a \u201cfine\u201d, keeping a month\u2019s salary as \u201cdeposit\u201d, or paying late is illegal.',
        steps: [
          'Demand your wages in writing (an SMS or email also counts) and keep the reply.',
          'Collect proof of work: appointment letter, attendance record, ID card, bank statements.',
          'File a claim with the labour commissioner\u2019s office — the authority under the Payment of Wages Act hears these matters quickly.',
          'If you are paid below your state\u2019s notified minimum wage, you can claim the difference too.',
        ],
        whenLawyer:
          'Labour courts and the labour commissioner handle these matters even without a lawyer. For termination disputes or large claims, free legal aid can connect you to one.',
      },
      hi: {
        title: 'मालिक वेतन नहीं दे रहा',
        explanation:
          'वेतन समय पर और बिना अनधिकृत कटौती के देना ज़रूरी है — वेतन अवधि एक महीने से ज़्यादा नहीं हो सकती और उसके बाद तय तारीख तक भुगतान होना चाहिए। \u201cजुर्माना\u201d के नाम पर कटौती, एक महीने का वेतन \u201cजमा\u201d रखना, या देर से भुगतान — सब ग़ैरक़ानूनी है।',
        steps: [
          'वेतन की लिखित मांग करें (SMS या ईमेल भी चलेगा) और जवाब संभालकर रखें।',
          'काम के सबूत जमा करें: नियुक्ति पत्र, हाज़िरी, आईडी कार्ड, बैंक विवरण।',
          'श्रम आयुक्त कार्यालय में दावा दर्ज करें — Payment of Wages Act का प्राधिकरण ये मामले जल्दी सुनता है।',
          'अगर राज्य की तय न्यूनतम मज़दूरी से कम दिया जा रहा है, तो अंतर का दावा भी कर सकते हैं।',
        ],
        whenLawyer:
          'श्रम न्यायालय और श्रम आयुक्त ये मामले बिना वकील के भी निपटाते हैं। नौकरी से निकालने या बड़े दावों में मुफ्त विधिक सहायता वकील से जोड़ सकती है।',
      },
      kn: {
        title: 'ಉದ್ಯೋಗದಾತ ಸಂಬಳ ನೀಡುತ್ತಿಲ್ಲ',
        explanation:
          'ಸಂಬಳ ಸಮಯಕ್ಕೆ ಮತ್ತು ಅನಧಿಕೃತ ಕಡಿತವಿಲ್ಲದೆ ನೀಡಬೇಕು — ವೇತನ ಅವಧಿ ಒಂದು ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚಾಗಬಾರದು ಮತ್ತು ಅದರ ನಂತರ ನಿಗದಿ ದಿನದಂದು ಪಾವತಿ ಆಗಬೇಕು. \u201cದಂಡ\u201d ಹೆಸರಲ್ಲಿ ಕಡಿತ, ಒಂದು ತಿಂಗಳ ಸಂಬಳ \u201cಠೇವಣಿ\u201d ಇಡುವುದು, ತಡವಾಗಿ ಪಾವತಿ — ಇವೆಲ್ಲವೂ ಕಾನೂನುಬಾಹಿರ.',
        steps: [
          'ಸಂಬಳ ಬರವಣಿಗೆಯಲ್ಲಿ ಕೇಳಿ (SMS ಅಥವಾ ಇ-ಮೇಲ್ ಸಾಲದು) ಉತ್ತರ ಉಳಿಸಿಕೊಳ್ಳಿ.',
          'ಕೆಲಸದ ಪುರಾವೆ ಸಂಗ್ರಹಿಸಿ: ನೇಮಕಾತಿ ಪತ್ರ, ಹಾಜರಾತಿ, ಗುರುತಿನ ಚೀಟಿ, ಬ್ಯಾಂಕ್ ವಿವರ.',
          'ಕಾರ್ಮಿಕ ಆಯುಕ್ತರ ಕಚೇರಿಯಲ್ಲಿ ಕ್ಲೈಮ್ ದಾಖಲಿಸಿ — Payment of Wages Act ಪ್ರಾಧಿಕಾರ ಇವನ್ನು ಬೇಗ ವಿಚಾರಣೆ ಮಾಡುತ್ತದೆ.',
          'ರಾಜ್ಯದ ನಿಗದಿ ಕನಿಷ್ಠ ವೇತನಕ್ಕಿಂತ ಕಡಿಮೆ ನೀಡಿದ್ದರೆ ವ್ಯತ್ಯಾಸದ ಕ್ಲೈಮ್ ಕೂಡ ಸಲ್ಲಿಸಬಹುದು.',
        ],
        whenLawyer:
          'ಕಾರ್ಮಿಕ ನ್ಯಾಯಾಲಯ ಮತ್ತು ಕಾರ್ಮಿಕ ಆಯುಕ್ತರು ಇವನ್ನು ವಕೀಲರಿಲ್ಲದೆಯೇ ನಿರ್ವಹಿಸುತ್ತಾರೆ. ಉದ್ಯೋಗ ರದ್ದತಿ ಅಥವಾ ದೊಡ್ಡ ಕ್ಲೈಮ್‌ಗಳಿಗೆ ಉಚಿತ ಕಾನೂನು ಸಹಾಯ ವಕೀಲರನ್ನು ಜೋಡಿಸುತ್ತದೆ.',
      },
      te: {
        title: 'యజమాని జీతం చెల్లించడం లేదు',
        explanation:
          'జీతం సకాలంలో, అనధికారిక కటౌట్లు లేకుండా చెల్లించాలి — వేతన కాలం ఒక నెల మించకూడదు, అనంతరం నిర్ణీత తేదీలోపు చెల్లింపు జరగాలి. \u201cజరిమానా\u201d పేరుతో కటౌట్, ఒక నెల జీతం \u201cడిపాజిట్\u201dగా ఉంచడం, ఆలస్యంగా చెల్లింపు — ఇవన్నీ చట్టవిరుద్ధం.',
        steps: [
          'జీతం కోసం లిఖితపూర్వకంగా కోరండి (SMS లేదా ఇమెయిల్ చాలుతుంది), స్పందన భద్రపరచండి.',
          'పనికి సంబంధించిన రుజువులు సేకరించండి: నియామక లేఖ, హాజరు, ఐడి కార్డు, బ్యాంక్ వివరాలు.',
          'లేబర్ కమిషనర్ కార్యాలయంలో క్లెయిమ్ దాఖలు చేయండి — Payment of Wages Act సంస్థ ఇవి త్వరగా విచారిస్తుంది.',
          'రాష్ట్ర నిర్ణీత కనిష్ఠ వేతనం కంటే తక్కువ ఇస్తే వ్యత్యాసానికి కూడా క్లెయిమ్ చేయవచ్చు.',
        ],
        whenLawyer:
          'లేబర్ కోర్టులు మరియు లేబర్ కమిషనర్ ఇవి న్యాయవాది లేకుండానే నిర్వహిస్తారు. ఉద్యోగం నుండి తొలగింపు లేదా పెద్ద క్లెయిమ్‌లకు ఉచిత చట్టసేవలు న్యాయవాదిని కలుపుతాయి.',
      },
    },
  },
  {
    id: 'domestic-violence',
    strongKeywords: [
      'domestic',
      'violence',
      'husband',
      'abuse',
      'wife',
      'in-laws',
      'harassment',
      'घरेलू',
      'हिंसा',
      'पति',
      'पीट',
      'उत्पीड़न',
      'ಕೌಟುಂಬಿಕ',
      'ಹಿಂಸೆ',
      'ಗಂಡ',
      'ದೌರ್ಜನ್ಯ',
      'గృహ',
      'హింస',
      'భర్త',
      'వేధింపు',
    ],
    weakKeywords: ['protection', 'marriage', 'family', 'सुरक्षा', 'परिवार', 'ರಕ್ಷಣೆ', 'రక్షణ'],
    emergency: true,
    provisions: [
      'Protection of Women from Domestic Violence Act, 2005',
      'Section 85, Bharatiya Nyaya Sanhita, 2023 (formerly Section 498A, IPC)',
    ],
    sources: [
      { label: 'National Commission for Women', url: 'https://ncw.gov.in' },
      { label: 'Women Helpline', url: 'tel:181' },
    ],
    prompt: {
      en: 'What protections are available against domestic violence?',
      hi: 'घरेलू हिंसा से बचाव के लिए क्या उपाय हैं?',
      kn: 'ಕೌಟುಂಬಿಕ ಹಿಂಸೆಯ ವಿರುದ್ಧ ಯಾವ ರಕ್ಷಣೆಗಳಿವೆ?',
      te: 'గృహ హింసకు వ్యతిరేకంగా ఏ రక్షణలు అందుబాటులో ఉన్నాయి?',
    },
    content: {
      en: {
        title: 'Protection from Domestic Violence',
        explanation:
          'The law protects women against physical, sexual, verbal, emotional and economic abuse by a husband, partner or their relatives. A woman can seek protection orders, the right to stay in the shared household, maintenance and compensation — without first leaving the home.',
        steps: [
          'If you are in immediate danger, call police 112 or the women\u2019s helpline 181.',
          'Contact the Protection Officer of your district (via the District Programme Office or DLSA) — they file the application for you.',
          'A One Stop Centre in every district offers free medical, legal and police help in one place.',
          'Preserve evidence: medical reports, photographs, messages and names of witnesses.',
        ],
        whenLawyer:
          'You can file through the Protection Officer free of cost. For divorce, custody or property matters later on, a lawyer is advisable — the DLSA provides one free to women.',
      },
      hi: {
        title: 'घरेलू हिंसा से सुरक्षा',
        explanation:
          'कानून महिलाओं को पति, साथी या उनके रिश्तेदारों द्वारा शारीरिक, यौनिक, मौखिक, मानसिक और आर्थिक शोषण से बचाता है। महिला सुरक्षा आदेश, साझा घर में रहने का अधिकार, भरण-पोषण और मुआवज़ा मांग सकती है — पहले घर छोड़ने की ज़रूरत नहीं।',
        steps: [
          'तुरंत ख़तरा हो तो पुलिस 112 या महिला हेल्पलाइन 181 पर कॉल करें।',
          'अपने ज़िले के सुरक्षा अधिकारी (Protection Officer) से संपर्क करें — वे आपके लिए आवेदन दायर करते हैं।',
          'हर ज़िले का वन स्टॉप सेंटर एक ही जगह मुफ्त चिकित्सा, कानूनी और पुलिस सहायता देता है।',
          'सबूत संभालकर रखें: चिकित्सा रिपोर्ट, तस्वीरें, संदेश और गवाहों के नाम।',
        ],
        whenLawyer:
          'सुरक्षा अधिकारी के ज़रिए आप नि:शुल्क आवेदन कर सकती हैं। बाद में तलाक़, संरक्षण या संपत्ति के मामलों में वकील बेहतर है — महिलाओं को DLSA मुफ्त वकील देता है।',
      },
      kn: {
        title: 'ಕೌಟುಂಬಿಕ ಹಿಂಸೆಯಿಂದ ರಕ್ಷಣೆ',
        explanation:
          'ಕಾನೂನು ಮಹಿಳೆಯರನ್ನು ಗಂಡ, ಸಂಗಾತಿ ಅಥವಾ ಅವರ ಸಂಬಂಧಿಕರ ದೈಹಿಕ, ಲೈಂಗಿಕ, ಮೌಖಿಕ, ಮಾನಸಿಕ ಮತ್ತು ಆರ್ಥಿಕ ದೌರ್ಜನ್ಯದಿಂದ ರಕ್ಷಿಸುತ್ತದೆ. ಮಹಿಳೆ ರಕ್ಷಣಾ ಆದೇಶ, ಸಹವಾಸದ ಮನೆಯಲ್ಲಿ ಉಳಿಯುವ ಹಕ್ಕು, ನಿರ್ವಹಣಾ ವೇತನ ಮತ್ತು ಪರಿಹಾರ ಕೇಳಬಹುದು — ಮೊದಲು ಮನೆ ಬಿಡುವ ಅಗತ್ಯವಿಲ್ಲ.',
        steps: [
          'ತಕ್ಷಣ ಅಪಾಯವಿದ್ದರೆ ಪೊಲೀಸ್ 112 ಅಥವಾ ಮಹಿಳಾ ಹೆಲ್ಪ್‌ಲೈನ್ 181 ಗೆ ಕರೆ ಮಾಡಿ.',
          'ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ರಕ್ಷಣಾ ಅಧಿಕಾರಿ (Protection Officer) ಸಂಪರ್ಕಿಸಿ — ಅವರು ನಿಮ್ಮ ಪರವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸುತ್ತಾರೆ.',
          'ಪ್ರತಿ ಜಿಲ್ಲೆಯ ಒನ್ ಸ್ಟಾಪ್ ಸೆಂಟರ್ ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಉಚಿತ ವೈದ್ಯಕೀಯ, ಕಾನೂನು ಮತ್ತು ಪೊಲೀಸ್ ಸಹಾಯ ನೀಡುತ್ತದೆ.',
          'ಪುರಾವೆ ಉಳಿಸಿಕೊಳ್ಳಿ: ವೈದ್ಯಕೀಯ ವರದಿ, ಫೋಟೋಗಳು, ಸಂದೇಶಗಳು ಮತ್ತು ಸಾಕ್ಷಿಗಳ ಹೆಸರುಗಳು.',
        ],
        whenLawyer:
          'ರಕ್ಷಣಾ ಅಧಿಕಾರಿ ಮೂಲಕ ಉಚಿತವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು. ನಂತರ ವಿಚ್ಛೇದನ, ಪಾಲನೆ ಅಥವಾ ಆಸ್ತಿ ವಿಷಯಗಳಿಗೆ ವಕೀಲರು ಸೂಕ್ತ — ಮಹಿಳೆಯರಿಗೆ DLSA ಉಚಿತ ವಕೀಲರನ್ನು ನೀಡುತ್ತಾರೆ.',
      },
      te: {
        title: 'గృహ హింస నుండి రక్షణ',
        explanation:
          'చట్టం మహిళలను భర్త, భాగస్వామి లేదా వారి బంధువుల శారీరక, లైంగిక, పద, మానసిక మరియు ఆర్థిక వేధింపుల నుండి రక్షిస్తుంది. మహిళ రక్షణ ఉత్తర్వులు, సంయుక్త గృహంలో నివసించే హక్కు, భరణం మరియు పరిహారం కోరవచ్చు — ముందుగా ఇల్లు వదిలే అవసరం లేదు.',
        steps: [
          'తక్షణ ప్రమాదం ఉంటే పోలీస్ 112 లేదా మహిళా హెల్ప్‌లైన్ 181కి కాల్ చేయండి.',
          'మీ జిల్లా రక్షణ అధికారిని (Protection Officer) సంప్రదించండి — వారు మీ తరపున దరఖాస్తు దాఖలు చేస్తారు.',
          'ప్రతి జిల్లా వన్ స్టాప్ సెంటర్ ఒకే చోట ఉచిత వైద్య, చట్టపరమైన మరియు పోలీస్ సహాయం అందిస్తుంది.',
          'రుజువులు భద్రపరచండి: వైద్య నివేదికలు, ఫోటోలు, సందేశాలు మరియు సాక్షుల పేర్లు.',
        ],
        whenLawyer:
          'రక్షణ అధికారి ద్వారా ఉచితంగా దరఖాస్తు చేయవచ్చు. తర్వాత విడాకులు, సంరక్షణ లేదా ఆస్తి విషయాలకు న్యాయవాది సరైనది — మహిళలకు DLSA ఉచిత న్యాయవాదిని ఇస్తుంది.',
      },
    },
  },
];
