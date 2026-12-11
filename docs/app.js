/* Mitti — hyperlocal farm investing prototype (hackathon demo build) */

const KEY = "mitti-demo-v4";

/* Fixed farm coordinates used by the map pin and the geotagged photo captions. */
const GEO = {
  f1: [17.42, 78.96], f2: [17.53, 78.35], f3: [17.59, 78.56],
  f4: [17.63, 78.48], f5: [17.31, 78.13], f6: [17.34, 77.90]
};

const INSURANCE = {
  f1: { status: "Active", scheme: "PMFBY", cover: 100 },
  f2: { status: "Active", scheme: "PMFBY", cover: 100 },
  f3: { status: "Active", scheme: "PMFBY", cover: 100 },
  f4: { status: "Under review", scheme: "PMFBY", cover: 75 },
  f5: { status: "Active", scheme: "WBCIS", cover: 100 },
  f6: { status: "Active", scheme: "PMFBY", cover: 100 }
};

/* Farmer-console strings. English is the base; the regional packs cover every
   label, button and milestone instruction on the farmer side. */
const I18N = {
  en: {
    nav_home: "Home", nav_explore: "Explore farms", nav_portfolio: "My investments", nav_farm: "Farmer console",
    nav_community: "Community hub", nav_admin: "Admin verification", nav_trust: "Trust & policy",
    role_investor: "Investor", role_farmer: "Farmer", role_admin: "Admin",
    greeting: "Namaste, {name}", console_sub: "Update your farm, post proof, and unlock the next escrow stage.",
    verified_farmer: "Verified farmer", funded_of: "of {total} funded", left_amount: "{amount} left", fully_funded: "Fully funded",
    post_update: "Post an update to investors", post_update_sub: "Write in any language. Investors see a clean English version.",
    stage_label: "Stage", note_label: "What happened?", note_placeholder: "Sowing done on 1.6 acres, seed drill used, drip started.",
    voice_btn: "Speak in native language · తెలుగు / हिंदी / தமிழ்", voice_listening: "Listening… speak now", voice_badge: "Translated from {lang} via Mitti Voice AI",
    attach_geo: "Photos carry a geotag and a GPS pin",
    proof_title: "Submit proof & request escrow release", proof_sub: "Attach a geotagged photo and confirm your GPS pin. Mitti verifies before any money moves.",
    choose_photo: "Attach farm photo", photo_done: "Photo attached · GPS tagged", gps_ok: "GPS pin confirmed at this farm",
    submit_proof: "Submit proof & request escrow release", proof_sent: "Proof sent to Mitti. Escrow stays locked until verification.",
    already_pending: "Your proof for this stage is with Mitti for verification.",
    escrow_stages: "Escrow stages synced to the ledger", escrow_sub: "Post proof for stage {n} to unlock {amount}.",
    escrow_note: "If you report a problem early, escrow stops but your badge stays. Hiding a problem blocks the next release.",
    status_released: "Released", status_locked: "Locked", status_pending: "Pending Mitti verification", status_flagged: "Flagged for review",
    insurance_on: "Crop insurance · {scheme} active", stage_verified: "Stage {n} verified", proof_running: "Proof submitted · checks running",
    held_review: "Held for review", proof_when_passed: "Releases when proof passes",
    escrow_ledger: "Escrow ledger", escrow_ledger_sub: "The same entries investors see in the ticker.",
    released_so_far: "Released so far", still_in_escrow: "Still in escrow", reserve: "Protected harvest reserve",
    delivery: "Delivery & cold crates", mandi_rate: "Live mandi rate",
    view_as_investor: "View as investor", your_investors: "Your investors",
    your_investors_sub: "{n} investors · about {kg} kg promised at harvest.",
    updates_title: "Updates on your farm", updates_sub: "Investors see these instantly.", money_title: "Money for this season",
    stage_sowing: "Sowing & seed prep", stage_growth: "Growth & inputs", stage_harvest: "Harvest & delivery",
    stage_sowing_short: "Sowing", stage_growth_short: "Growth", stage_harvest_short: "Harvest",
    soil_report: "Land & soil health report", download: "Download report", language: "Language"
  },
  te: {
    nav_home: "హోమ్", nav_explore: "పొలాలు", nav_portfolio: "నా పెట్టుబడులు", nav_farm: "రైతు కన్సోల్",
    nav_community: "సముదాయం", nav_admin: "అడ్మిన్ ధృవీకరణ", nav_trust: "విశ్వాసం & విధానం",
    role_investor: "పెట్టుబడిదారు", role_farmer: "రైతు", role_admin: "అడ్మిన్",
    greeting: "నమస్తే, {name}", console_sub: "మీ పొలం వివరాలు నవీకరించండి, రుజువు పంపండి, తదుపరి ఎస్క్రో దశను తెరవండి.",
    verified_farmer: "ధృవీకరించిన రైతు", funded_of: "{total} లో నిధులు", left_amount: "{amount} మిగిలింది", fully_funded: "పూర్తిగా నిధులు",
    post_update: "పెట్టుబడిదారులకు నవీకరణ పంపండి", post_update_sub: "మీ భాషలో రాయండి. పెట్టుబడిదారులకు ఆంగ్లంలో కనిపిస్తుంది.",
    stage_label: "దశ", note_label: "ఏం జరిగింది?", note_placeholder: "1.6 ఎకరాలలో విత్తనం పూర్తయింది, డ్రిప్ మొదలైంది.",
    voice_btn: "మీ భాషలో మాట్లాడండి", voice_listening: "వింటున్నాము… మాట్లాడండి", voice_badge: "{lang} నుండి Mitti Voice AI ద్వారా అనువదించబడింది",
    attach_geo: "ఫోటోలకు జియోట్యాగ్ మరియు GPS పిన్ ఉంటాయి",
    proof_title: "రుజువు పంపి ఎస్క్రో విడుదల కోరండి", proof_sub: "జియోట్యాగ్ ఫోటో జోడించి GPS పిన్ నిర్ధారించండి. డబ్బు విడుదలకు ముందు Mitti ధృవీకరిస్తుంది.",
    choose_photo: "పొలం ఫోటో జోడించండి", photo_done: "ఫోటో జోడించబడింది · GPS ట్యాగ్", gps_ok: "ఈ పొలం వద్ద GPS పిన్ నిర్ధారించబడింది",
    submit_proof: "రుజువు పంపి ఎస్క్రో విడుదల కోరండి", proof_sent: "రుజువు Mittiకి పంపబడింది. ధృవీకరణ వరకు ఎస్క్రో లాక్‌లో ఉంటుంది.",
    already_pending: "ఈ దశ రుజువు Mitti ధృవీకరణలో ఉంది.",
    escrow_stages: "ఎస్క్రో దశలు లెడ్జర్‌తో సింక్", escrow_sub: "దశ {n} రుజువు పంపి {amount} తెరవండి.",
    escrow_note: "సమస్యను ముందుగా తెలిపితే ఎస్క్రో ఆగుతుంది కానీ మీ బ్యాడ్జ్ ఉంటుంది. దాచితే తదుపరి విడుదల ఆగుతుంది.",
    status_released: "విడుదలైంది", status_locked: "లాక్ చేయబడింది", status_pending: "Mitti ధృవీకరణ పెండింగ్", status_flagged: "సమీక్ష కోసం ఫ్లాగ్",
    insurance_on: "పంట బీమా · {scheme} యాక్టివ్", stage_verified: "దశ {n} ధృవీకరించబడింది", proof_running: "రుజువు పంపబడింది · తనిఖీలు జరుగుతున్నాయి",
    held_review: "సమీక్ష కోసం ఆపబడింది", proof_when_passed: "రుజువు ఆమోదించిన తర్వాత విడుదల",
    escrow_ledger: "ఎస్క్రో లెడ్జర్", escrow_ledger_sub: "పెట్టుబడిదారులు చూసే అదే నమోదులు.",
    released_so_far: "ఇప్పటివరకు విడుదల", still_in_escrow: "ఎస్క్రోలో మిగిలింది", reserve: "రక్షిత పంట నిధి",
    delivery: "డెలివరీ & కోల్డ్ క్రేట్లు", mandi_rate: "ప్రస్తుత మండి ధర",
    view_as_investor: "పెట్టుబడిదారుగా చూడండి", your_investors: "మీ పెట్టుబడిదారులు",
    your_investors_sub: "{n} పెట్టుబడిదారులు · పంటకోతలో సుమారు {kg} కిలోలు.",
    updates_title: "మీ పొలం నవీకరణలు", updates_sub: "పెట్టుబడిదారులకు వెంటనే కనిపిస్తాయి.", money_title: "ఈ సీజన్ డబ్బు",
    stage_sowing: "విత్తనం & నేల సిద్ధం", stage_growth: "పెరుగుదల & ఎరువులు", stage_harvest: "పంట కోత & డెలివరీ",
    stage_sowing_short: "విత్తనం", stage_growth_short: "పెరుగుదల", stage_harvest_short: "కోత",
    soil_report: "భూమి & నేల ఆరోగ్య నివేదిక", download: "నివేదిక డౌన్‌లోడ్", language: "భాష"
  },
  hi: {
    nav_home: "होम", nav_explore: "खेत खोजें", nav_portfolio: "मेरे निवेश", nav_farm: "किसान कंसोल",
    nav_community: "समुदाय", nav_admin: "एडमिन सत्यापन", nav_trust: "भरोसा और नीति",
    role_investor: "निवेशक", role_farmer: "किसान", role_admin: "एडमिन",
    greeting: "नमस्ते, {name}", console_sub: "अपने खेत की जानकारी भरें, सबूत भेजें और अगली एस्क्रो किस्त खोलें।",
    verified_farmer: "सत्यापित किसान", funded_of: "{total} में से जुटाया", left_amount: "{amount} बाकी", fully_funded: "पूरी तरह फंडेड",
    post_update: "निवेशकों को अपडेट भेजें", post_update_sub: "अपनी भाषा में लिखें। निवेशकों को साफ़ अंग्रेज़ी में दिखेगा।",
    stage_label: "चरण", note_label: "क्या हुआ?", note_placeholder: "1.6 एकड़ में बुवाई हो गई, ड्रिप शुरू हो गई।",
    voice_btn: "अपनी भाषा में बोलें", voice_listening: "सुन रहे हैं… बोलिए", voice_badge: "{lang} से Mitti Voice AI द्वारा अनुवादित",
    attach_geo: "फोटो में जियोटैग और GPS पिन होता है",
    proof_title: "सबूत भेजें और एस्क्रो रिलीज़ मांगें", proof_sub: "जियोटैग फोटो जोड़ें और GPS पिन की पुष्टि करें। पैसा जारी होने से पहले Mitti सत्यापित करता है।",
    choose_photo: "खेत की फोटो जोड़ें", photo_done: "फोटो जुड़ी · GPS टैग", gps_ok: "इस खेत पर GPS पिन की पुष्टि हुई",
    submit_proof: "सबूत भेजें और एस्क्रो रिलीज़ मांगें", proof_sent: "सबूत Mitti को भेजा गया। सत्यापन तक एस्क्रो लॉक रहेगा।",
    already_pending: "इस चरण का सबूत Mitti के सत्यापन में है।",
    escrow_stages: "एस्क्रो चरण लेजर से जुड़े", escrow_sub: "चरण {n} का सबूत भेजकर {amount} खोलें।",
    escrow_note: "समस्या पहले बताएँ तो एस्क्रो रुकता है पर बैज रहता है। छिपाने पर अगली रिलीज़ रुक जाती है।",
    status_released: "जारी", status_locked: "लॉक", status_pending: "Mitti सत्यापन लंबित", status_flagged: "समीक्षा के लिए फ्लैग",
    insurance_on: "फसल बीमा · {scheme} सक्रिय", stage_verified: "चरण {n} सत्यापित", proof_running: "सबूत भेजा गया · जाँच चल रही है",
    held_review: "समीक्षा के लिए रोका", proof_when_passed: "सबूत पास होने पर जारी",
    escrow_ledger: "एस्क्रो लेजर", escrow_ledger_sub: "वही प्रविष्टियाँ जो निवेशक देखते हैं।",
    released_so_far: "अब तक जारी", still_in_escrow: "एस्क्रो में बाकी", reserve: "सुरक्षित फसल रिज़र्व",
    delivery: "डिलीवरी और कोल्ड क्रेट", mandi_rate: "आज का मंडी भाव",
    view_as_investor: "निवेशक के रूप में देखें", your_investors: "आपके निवेशक",
    your_investors_sub: "{n} निवेशक · कटाई पर लगभग {kg} किलो।",
    updates_title: "आपके खेत के अपडेट", updates_sub: "निवेशक इन्हें तुरंत देखते हैं।", money_title: "इस सीज़न का पैसा",
    stage_sowing: "बुवाई और बीज तैयारी", stage_growth: "वृद्धि और इनपुट", stage_harvest: "कटाई और डिलीवरी",
    stage_sowing_short: "बुवाई", stage_growth_short: "वृद्धि", stage_harvest_short: "कटाई",
    soil_report: "भूमि और मिट्टी स्वास्थ्य रिपोर्ट", download: "रिपोर्ट डाउनलोड करें", language: "भाषा"
  },
  ta: {
    nav_home: "முகப்பு", nav_explore: "பண்ணைகள்", nav_portfolio: "என் முதலீடுகள்", nav_farm: "விவசாயி பலகை",
    nav_community: "சமூகம்", nav_admin: "நிர்வாக சரிபார்ப்பு", nav_trust: "நம்பிக்கை & கொள்கை",
    role_investor: "முதலீட்டாளர்", role_farmer: "விவசாயி", role_admin: "நிர்வாகம்",
    greeting: "வணக்கம், {name}", console_sub: "உங்கள் நில விவரங்களைப் புதுப்பிக்கவும், ஆதாரம் அனுப்பவும், அடுத்த எஸ்க்ரோ தவணையைத் திறக்கவும்.",
    verified_farmer: "சரிபார்க்கப்பட்ட விவசாயி", funded_of: "{total} இல் திரட்டப்பட்டது", left_amount: "{amount} மீதம்", fully_funded: "முழுமையாக நிதி",
    post_update: "முதலீட்டாளர்களுக்கு புதுப்பிப்பு அனுப்புங்கள்", post_update_sub: "உங்கள் மொழியில் எழுதுங்கள். முதலீட்டாளர்களுக்கு தெளிவான ஆங்கிலத்தில் தெரியும்.",
    stage_label: "நிலை", note_label: "என்ன நடந்தது?", note_placeholder: "1.6 ஏக்கரில் விதைப்பு முடிந்தது, சொட்டுநீர் தொடங்கியது.",
    voice_btn: "உங்கள் மொழியில் பேசுங்கள்", voice_listening: "கேட்கிறோம்… பேசுங்கள்", voice_badge: "{lang} இலிருந்து Mitti Voice AI மூலம் மொழிபெயர்க்கப்பட்டது",
    attach_geo: "புகைப்படங்களில் ஜியோடேக் மற்றும் GPS இருப்பிடம் உண்டு",
    proof_title: "ஆதாரம் அனுப்பி எஸ்க்ரோ விடுவிப்பைக் கோரவும்", proof_sub: "ஜியோடேக் புகைப்படம் இணைத்து GPS இருப்பிடத்தை உறுதி செய்யுங்கள். பணம் விடுவிக்கும் முன் Mitti சரிபார்க்கும்.",
    choose_photo: "பண்ணை புகைப்படம் இணைக்கவும்", photo_done: "புகைப்படம் இணைக்கப்பட்டது · GPS குறி", gps_ok: "இந்த பண்ணையில் GPS இருப்பிடம் உறுதி",
    submit_proof: "ஆதாரம் அனுப்பி எஸ்க்ரோ விடுவிப்பைக் கோரவும்", proof_sent: "ஆதாரம் Mittiக்கு அனுப்பப்பட்டது. சரிபார்ப்பு வரை எஸ்க்ரோ பூட்டப்பட்டிருக்கும்.",
    already_pending: "இந்த நிலைக்கான ஆதாரம் Mitti சரிபார்ப்பில் உள்ளது.",
    escrow_stages: "எஸ்க்ரோ நிலைகள் லெட்ஜருடன் இணைந்துள்ளன", escrow_sub: "நிலை {n} ஆதாரம் அனுப்பி {amount} திறக்கவும்.",
    escrow_note: "பிரச்சனையை முன்கூட்டியே தெரிவித்தால் எஸ்க்ரோ நிற்கும், ஆனால் பேட்ஜ் இருக்கும். மறைத்தால் அடுத்த விடுவிப்பு நிற்கும்.",
    status_released: "விடுவிக்கப்பட்டது", status_locked: "பூட்டப்பட்டது", status_pending: "Mitti சரிபார்ப்பு நிலுவையில்", status_flagged: "மதிப்பாய்வுக்கு கொடியிடப்பட்டது",
    insurance_on: "பயிர் காப்பீடு · {scheme} செயலில்", stage_verified: "நிலை {n} சரிபார்க்கப்பட்டது", proof_running: "ஆதாரம் அனுப்பப்பட்டது · சரிபார்ப்பு நடக்கிறது",
    held_review: "மதிப்பாய்வுக்காக நிறுத்தப்பட்டது", proof_when_passed: "ஆதாரம் தேர்ச்சி பெற்றதும் விடுவிக்கப்படும்",
    escrow_ledger: "எஸ்க்ரோ லெட்ஜர்", escrow_ledger_sub: "முதலீட்டாளர்கள் பார்க்கும் அதே பதிவுகள்.",
    released_so_far: "இதுவரை விடுவிக்கப்பட்டது", still_in_escrow: "எஸ்க்ரோவில் மீதம்", reserve: "பாதுகாக்கப்பட்ட அறுவடை இருப்பு",
    delivery: "விநியோகம் & குளிர் பெட்டிகள்", mandi_rate: "இன்றைய மண்டி விலை",
    view_as_investor: "முதலீட்டாளராக பார்க்க", your_investors: "உங்கள் முதலீட்டாளர்கள்",
    your_investors_sub: "{n} முதலீட்டாளர்கள் · அறுவடையில் சுமார் {kg} கிலோ.",
    updates_title: "உங்கள் பண்ணை புதுப்பிப்புகள்", updates_sub: "முதலீட்டாளர்கள் உடனே பார்ப்பார்கள்.", money_title: "இந்த பருவத்திற்கான பணம்",
    stage_sowing: "விதைப்பு & நிலத் தயாரிப்பு", stage_growth: "வளர்ச்சி & உள்ளீடுகள்", stage_harvest: "அறுவடை & விநியோகம்",
    stage_sowing_short: "விதைப்பு", stage_growth_short: "வளர்ச்சி", stage_harvest_short: "அறுவடை",
    soil_report: "நிலம் & மண் ஆரோக்கிய அறிக்கை", download: "அறிக்கையை பதிவிறக்கு", language: "மொழி"
  }
};

/* Sample voice notes for the demo voice logger, one per regional language and
   per escrow stage, so the translated note always matches the stage being proven. */
const VOICE_SAMPLES = {
  te: [
    { label: "Telugu", original: "తేలికపాటి వర్షం తర్వాత 2 ఎకరాలలో విత్తనం పూర్తయింది. నేల తేమ బాగుంది, డ్రిప్ లైన్లు వేశాము.", english: "Sowing completed across 2 acres after light rain. Soil moisture is optimal and the drip lines are laid." },
    { label: "Telugu", original: "ఈ వారం 2.5 ఎకరాలలో రెండోసారి ఎరువులు వేశాము. డ్రిప్ లైన్లు బాగా పని చేస్తున్నాయి, మొక్కలు పూతకు వచ్చాయి.", english: "This week I applied the second dose of fertiliser across 2.5 acres. The drip lines are working well and the plants have started flowering." },
    { label: "Telugu", original: "కోత పూర్తయింది. 2 ఎకరాల నుండి 3,050 కిలోల దిగుబడి వచ్చింది, క్రేట్లలో నింపి గోదాముకు పంపాము.", english: "Harvest is complete. 3,050 kg came from 2 acres, packed into crates and moved to the cold store." }
  ],
  hi: [
    { label: "Hindi", original: "हल्की बारिश के बाद 2 एकड़ में बुवाई पूरी हो गई। मिट्टी में नमी बढ़िया है और ड्रिप लाइन बिछा दी है।", english: "Sowing completed across 2 acres after light rain. Soil moisture is optimal and the drip lines are laid." },
    { label: "Hindi", original: "इस हफ्ते 2.5 एकड़ में दूसरी बार खाद डाली। ड्रिप लाइनें ठीक चल रही हैं और पौधों में फूल आ गए हैं।", english: "This week I applied the second dose of fertiliser across 2.5 acres. The drip lines are running well and the plants have started flowering." },
    { label: "Hindi", original: "कटाई पूरी हो गई। 2 एकड़ से 3,050 किलो उपज मिली, क्रेट में भरकर कोल्ड स्टोर भेज दिया।", english: "Harvest is complete. 3,050 kg came from 2 acres, packed into crates and sent to the cold store." }
  ],
  ta: [
    { label: "Tamil", original: "லேசான மழைக்குப் பிறகு 2 ஏக்கரில் விதைப்பு முடிந்தது. மண் ஈரப்பதம் சரியாக உள்ளது, சொட்டுநீர் குழாய் அமைத்துள்ளோம்.", english: "Sowing completed across 2 acres after light rain. Soil moisture is optimal and the drip lines are laid." },
    { label: "Tamil", original: "இந்த வாரம் 2.5 ஏக்கரில் இரண்டாவது முறை உரம் இட்டோம். சொட்டுநீர் குழாய்கள் நன்றாக வேலை செய்கின்றன, செடிகள் பூக்கத் தொடங்கியுள்ளன.", english: "This week I applied the second dose of fertiliser across 2.5 acres. The drip lines are working well and the plants have started flowering." },
    { label: "Tamil", original: "அறுவடை முடிந்தது. 2 ஏக்கரில் 3,050 கிலோ கிடைத்தது, பெட்டிகளில் அடுக்கி குளிர் கிடங்குக்கு அனுப்பியுள்ளோம்.", english: "Harvest is complete. 3,050 kg came from 2 acres, packed into crates and moved to the cold store." }
  ]
};

/* Language used by the voice logger: Telugu, Hindi or Tamil depending on the UI language. */
const voiceLang = () => (state.lang === "en" ? "te" : state.lang);
const proof = { photo: null, voice: null };

/* Budget split shown on every farm: direct farm inputs + farmer fee, last-mile logistics, ring-fenced harvest reserve. */
const BUDGET = { inputs: 80, logistics: 10, reserve: 10 };

const SEED = {
  rateTick: 0,
  rateAt: "Today, 7:40 am",
  farmers: [
    {
      id: "f1", name: "Ramesh Patil", crop: "Tomatoes", emoji: "🍅",
      village: "Bhuvanagiri", distance: 12, land: 2.5,
      total: 120000, fundedBase: 105600, sowingIn: 4, harvestIn: 96, yieldKg: 3200,
      verified: true, rating: 4.8, reviews: 23, following: true,
      benchmarkPerAcre: 45000,
      market: { yard: "Bhuvanagiri mandi", crop: "Tomato", low: 40, high: 46, retail: 62 },
      health: { ndvi: 0.79, trend: 0.04, rain: [0, 0, 4, 12, 18, 2, 0], alert: "Heavy rain Wed–Thu. Ramesh has cleared the field drains." },
      soil: { type: "Red loam", ph: "6.8", n: "Medium", p: "High", k: "Medium", oc: "0.62%", lab: "NABL lab, Hyderabad", tested: "45 days ago" },
      climate: { rain: "680 mm / year", water: "Borewell + drip irrigation", temp: "22–34 °C" },
      past: [
        { year: "2025", crop: "Tomato", area: "2.5 acres", yield: "3,100 kg" },
        { year: "2024", crop: "Tomato", area: "2 acres", yield: "2,900 kg" },
        { year: "2023", crop: "Maize", area: "2 acres", yield: "2,200 kg" }
      ],
      updates: [
        { daysAgo: 2, stage: "Sowing prep", note: "Land tilled, drip lines checked, seed trays ready.", geotag: "Bhuvanagiri · 17.42, 78.96", satellite: true },
        { daysAgo: 11, stage: "Soil test", note: "Fresh NABL soil sample collected with the village officer present.", geotag: "Bhuvanagiri · 17.41, 78.95", satellite: false }
      ],
      reviewList: [
        { name: "Priya M.", text: "Photos every week, and my tomatoes arrived on time. Will invest again.", stars: 5, when: "3 months ago" },
        { name: "Arjun K.", text: "Small delay at harvest, but he called me himself and explained. Trust stays.", stars: 4, when: "8 months ago" }
      ]
    },
    {
      id: "f2", name: "Lakshmi Devi", crop: "Sona Masuri paddy", emoji: "🌾",
      village: "Nizampet", distance: 26, land: 4,
      total: 180000, fundedBase: 81000, sowingIn: 11, harvestIn: 128, yieldKg: 9000,
      verified: true, rating: 4.6, reviews: 17, following: false,
      benchmarkPerAcre: 46000,
      market: { yard: "Nizampet mandi", crop: "Paddy", low: 22, high: 26, retail: 44 },
      health: { ndvi: 0.72, trend: 0.01, rain: [2, 0, 0, 6, 9, 4, 0], alert: "Light rain mid-week. Canal release on schedule." },
      soil: { type: "Black cotton", ph: "7.4", n: "Low", p: "Medium", k: "High", oc: "0.48%", lab: "Agri university lab, Rajendranagar", tested: "60 days ago" },
      climate: { rain: "740 mm / year", water: "Canal + borewell", temp: "20–36 °C" },
      past: [
        { year: "2025", crop: "Paddy", area: "4 acres", yield: "8,800 kg" },
        { year: "2024", crop: "Paddy", area: "3.5 acres", yield: "7,600 kg" }
      ],
      updates: [
        { daysAgo: 4, stage: "Land prep", note: "Paddy nursery beds raised, canal water released this week.", geotag: "Nizampet · 17.53, 78.35", satellite: true }
      ],
      reviewList: [
        { name: "Sneha R.", text: "Rice came milled and packed. Very smooth first investment.", stars: 5, when: "5 months ago" }
      ]
    },
    {
      id: "f3", name: "Anil Reddy", crop: "Sweet corn", emoji: "🌽",
      village: "Shamirpet", distance: 18, land: 3,
      total: 90000, fundedBase: 84600, sowingIn: 2, harvestIn: 88, yieldKg: 4500,
      verified: true, rating: 4.9, reviews: 31, following: false,
      benchmarkPerAcre: 29000,
      market: { yard: "Shamirpet mandi", crop: "Sweet corn", low: 24, high: 30, retail: 45 },
      health: { ndvi: 0.81, trend: 0.06, rain: [0, 3, 0, 0, 5, 7, 0], alert: "Dry spell this week. Sprinklers are running on schedule." },
      soil: { type: "Sandy loam", ph: "6.5", n: "High", p: "Medium", k: "Medium", oc: "0.71%", lab: "NABL lab, Secunderabad", tested: "22 days ago" },
      climate: { rain: "700 mm / year", water: "Borewell", temp: "23–35 °C" },
      past: [
        { year: "2025", crop: "Sweet corn", area: "3 acres", yield: "4,400 kg" },
        { year: "2024", crop: "Sweet corn", area: "2.5 acres", yield: "3,700 kg" }
      ],
      updates: [
        { daysAgo: 1, stage: "Irrigation", note: "Sprinklers tested end to end, sowing scheduled for Friday.", geotag: "Shamirpet · 17.59, 78.56", satellite: true },
        { daysAgo: 8, stage: "Seed purchase", note: "Hybrid seed bags bought with a bill uploaded to the app.", geotag: "Shamirpet · 17.58, 78.55", satellite: false }
      ],
      reviewList: [
        { name: "Vikram T.", text: "Two seasons with Anil. The satellite check on his page is accurate.", stars: 5, when: "2 months ago" }
      ]
    },
    {
      id: "f4", name: "Fatima Bi", crop: "Brinjal & okra", emoji: "🍆",
      village: "Medchal", distance: 34, land: 1.8,
      total: 70000, fundedBase: 21000, sowingIn: 16, harvestIn: 104, yieldKg: 2800,
      verified: true, rating: 4.4, reviews: 9, following: false,
      benchmarkPerAcre: 33000,
      market: { yard: "Medchal mandi", crop: "Brinjal", low: 28, high: 34, retail: 52 },
      health: { ndvi: 0.68, trend: -0.02, rain: [0, 0, 2, 8, 11, 0, 0], alert: "NDVI slightly below the block average. Field visit scheduled." },
      soil: { type: "Red sandy", ph: "7.1", n: "Medium", p: "Low", k: "Medium", oc: "0.39%", lab: "Krishi Vigyan Kendra", tested: "75 days ago" },
      climate: { rain: "660 mm / year", water: "Farm pond + drip", temp: "21–35 °C" },
      past: [
        { year: "2025", crop: "Brinjal", area: "1.8 acres", yield: "2,600 kg" },
        { year: "2024", crop: "Okra", area: "1.5 acres", yield: "1,900 kg" }
      ],
      updates: [
        { daysAgo: 6, stage: "Land records", note: "Pahani copy verified by the village level entrepreneur.", geotag: "Medchal · 17.63, 78.48", satellite: false }
      ],
      reviewList: [
        { name: "Nadia S.", text: "Small farm, honest updates. Good for a first small investment.", stars: 4, when: "6 weeks ago" }
      ]
    },
    {
      id: "f5", name: "Suresh Yadav", crop: "Groundnut", emoji: "🥜",
      village: "Chevella", distance: 41, land: 5,
      total: 210000, fundedBase: 130200, sowingIn: 9, harvestIn: 112, yieldKg: 6000,
      verified: true, rating: 4.7, reviews: 26, following: true,
      benchmarkPerAcre: 40000,
      market: { yard: "Chevella mandi", crop: "Groundnut", low: 62, high: 70, retail: 96 },
      health: { ndvi: 0.74, trend: 0.02, rain: [0, 0, 0, 3, 6, 1, 0], alert: "Rainfall within the normal band for this stage." },
      soil: { type: "Red loam", ph: "6.6", n: "Low", p: "High", k: "Medium", oc: "0.55%", lab: "NABL lab, Hyderabad", tested: "38 days ago" },
      climate: { rain: "720 mm / year", water: "Borewell + rain-fed", temp: "22–37 °C" },
      past: [
        { year: "2025", crop: "Groundnut", area: "5 acres", yield: "5,800 kg" },
        { year: "2024", crop: "Groundnut", area: "4 acres", yield: "4,600 kg" }
      ],
      updates: [
        { daysAgo: 3, stage: "Seed prep", note: "Certified seed and gypsum stocked for the season.", geotag: "Chevella · 17.31, 78.13", satellite: true }
      ],
      reviewList: [
        { name: "Kiran B.", text: "Oil pressed from my share was excellent. Suresh sends updates himself.", stars: 5, when: "4 months ago" }
      ]
    },
    {
      id: "f6", name: "Kavitha Rao", crop: "Foxtail millet", emoji: "🌿",
      village: "Vikarabad", distance: 58, land: 2,
      total: 60000, fundedBase: 48000, sowingIn: -12, harvestIn: 62, yieldKg: 1600,
      verified: true, rating: 4.9, reviews: 12, following: true,
      benchmarkPerAcre: 28000,
      market: { yard: "Vikarabad mandi", crop: "Foxtail millet", low: 44, high: 52, retail: 78 },
      health: { ndvi: 0.83, trend: 0.05, rain: [0, 0, 0, 2, 4, 0, 0], alert: "Crop health above the district average. No pest pressure." },
      soil: { type: "Red gravelly", ph: "6.9", n: "Medium", p: "Low", k: "Medium", oc: "0.44%", lab: "NABL lab, Vikarabad", tested: "90 days ago" },
      climate: { rain: "640 mm / year", water: "Rain-fed + farm pond", temp: "20–36 °C" },
      past: [
        { year: "2025", crop: "Foxtail millet", area: "2 acres", yield: "1,500 kg" }
      ],
      updates: [
        { daysAgo: 3, stage: "Vegetative growth", note: "Crop at 30 days. Weeding done, no pest pressure.", geotag: "Vikarabad · 17.34, 77.90", satellite: true },
        { daysAgo: 9, stage: "Germination", note: "Over 90% germination across both plots.", geotag: "Vikarabad · 17.34, 77.90", satellite: true },
        { daysAgo: 14, stage: "Sowing", note: "Sown with a seed drill in the presence of the village officer.", geotag: "Vikarabad · 17.33, 77.89", satellite: true },
        { daysAgo: 30, stage: "Seed purchase", note: "Certified foxtail millet seed bill uploaded.", geotag: "Vikarabad · 17.33, 77.89", satellite: false }
      ],
      reviewList: [
        { name: "Meera J.", text: "Millets delivered straight home. The stage-wise escrow release felt fair.", stars: 5, when: "1 month ago" }
      ]
    }
  ],
  investments: [
    { id: "inv-1", farmerId: "f6", pct: 20, kg: 320, amount: 12000, daysAgo: 41, mode: "home", weeks: 8, group: 1 },
    { id: "inv-2", farmerId: "f1", pct: 10, kg: 320, amount: 12000, daysAgo: 6, mode: "home", weeks: 8, group: 1 }
  ],
  escrowReleased: { f1: 1, f2: 0, f3: 1, f4: 0, f5: 1, f6: 2 },
  portalFarmerId: "f1",
  lang: "en",
  langLocked: false,
  investor: { id: "MITTI-4092", name: "Aarav Mehta", flat: "A-402", area: "Bhuvanagiri" },
  community: [
    { id: "MITTI-1187", name: "Priya Menon", flat: "A-201" },
    { id: "MITTI-2274", name: "Arjun Kapoor", flat: "A-304" },
    { id: "MITTI-3390", name: "Sneha Rao", flat: "B-102" },
    { id: "MITTI-4416", name: "Vikram Teja", flat: "B-205" },
    { id: "MITTI-5528", name: "Nadia Sheikh", flat: "B-401" },
    { id: "MITTI-6103", name: "Kiran Bose", flat: "C-108" },
    { id: "MITTI-7049", name: "Meera Joshi", flat: "C-302" },
    { id: "MITTI-8155", name: "Rahul Nair", flat: "C-407" },
    { id: "MITTI-9261", name: "Divya Prasad", flat: "D-101" },
    { id: "MITTI-0374", name: "Sameer Ali", flat: "D-206" }
  ],
  chat: [
    { id: "m1", author: "Priya Menon", authorId: "MITTI-1187", own: false, when: "9:12 am", text: "Bhuvanagiri tomatoes look good. Anyone else joining Ramesh's share this week?" },
    { id: "m2", author: "Arjun Kapoor", authorId: "MITTI-2274", own: false, when: "9:18 am", text: "I'm in if we split it. Our gate has space for one cold crate." },
    { id: "m3", author: "Aarav Mehta", authorId: "MITTI-4092", own: true, when: "9:21 am", text: "Works for me. I'll share the farm card here so everyone can see the escrow stages." }
  ],
  requests: [
    { id: "req-1", farmerId: "f3", stageIndex: 1, note: "Second dose of fertiliser applied across 3 acres. Sprinklers running, tasselling has started.", original: "మా పొలంలో రెండోసారి ఎరువులు వేశాము. స్ప్రింక్లర్లు పని చేస్తున్నాయి.", lang: "Telugu", when: "Today, 8:05 am", photo: null, gps: "17.59, 78.56", satellite: "Passed", weather: "Passed", status: "pending" },
    { id: "req-2", farmerId: "f5", stageIndex: 1, note: "Gypsum and certified seed stocked. Field bunds repaired before the next rain.", original: "खेत की मेड़ मरम्मत हो गई और बीज भंडार में रखा है।", lang: "Hindi", when: "Yesterday, 5:40 pm", photo: null, gps: "17.31, 78.13", satellite: "Passed", weather: "Watch", status: "pending" }
  ],
  demo: { split: false, proof: false, approve: false },
  splits: [
    {
      id: "split-1", farmerId: "f1", invId: "inv-2", when: "Today, 9:04 am", locked: false,
      members: [
        { id: "MITTI-1187", name: "Priya Menon", status: "accepted" },
        { id: "MITTI-2274", name: "Arjun Kapoor", status: "pending" },
        { id: "MITTI-3390", name: "Sneha Rao", status: "pending" }
      ]
    }
  ]
};

const STAGES = [
  { label: "Sowing & seed prep", short: "Sowing", pct: 25 },
  { label: "Growth & inputs", short: "Growth", pct: 35 },
  { label: "Harvest & delivery", short: "Harvest", pct: 40 }
];

let state = load();
state.demo = Object.assign({ split: false, proof: false, approve: false }, state.demo || {});
state.splits = state.splits || [];
state.langLocked = !!state.langLocked;
let draft = { farmerId: "", qty: 1, mode: "home", weeks: 8, members: [], picker: false };
const groupCount = () => (draft.members ? draft.members.length + 1 : 1);
const ui = { q: "", crop: "all", radius: "all", sort: "near", focus: "" };

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved && saved.farmers && saved.farmers.length) return Object.assign(JSON.parse(JSON.stringify(SEED)), saved);
    }
  } catch (e) { /* demo always recovers */ }
  return JSON.parse(JSON.stringify(SEED));
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

/* Guided demo progress, kept in the app state so the stepper survives a refresh. */
function markDemo(step) {
  state.demo = Object.assign({ split: false, proof: false, approve: false }, state.demo || {});
  state.demo[step] = true;
}

/* ---------- helpers ---------- */
const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const perKg = (n) => "₹" + (Math.round(n * 100) / 100).toFixed(2);
const round1 = (n) => Math.round(n * 10) / 10;
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
const fmtDay = (d) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
const fmtFull = (d) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const initials = (name) => name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function waveHTML() {
  return '<span class="wave" aria-hidden="true">' + '<i></i><i></i><i></i><i></i><i></i><i></i><i></i>' + "</span>";
}

/* ---------- language & trust helpers ---------- */
function t(key, vars) {
  const pack = I18N[state.lang] || I18N.en;
  let out = pack[key] != null ? pack[key] : (I18N.en[key] != null ? I18N.en[key] : key);
  if (vars) Object.keys(vars).forEach((k) => { out = out.split("{" + k + "}").join(vars[k]); });
  return out;
}
const langLabel = (code) => ({ en: "English", te: "Telugu", hi: "Hindi", ta: "Tamil" }[code] || "English");
const stageLabel = (i) => t(["stage_sowing", "stage_growth", "stage_harvest"][i] || "stage_sowing");
const stageShort = (i) => t(["stage_sowing_short", "stage_growth_short", "stage_harvest_short"][i] || "stage_sowing_short");
const insurance = (f) => INSURANCE[f.id] || { status: "Active", scheme: "PMFBY", cover: 100 };
const geoOf = (f) => GEO[f.id] || [17.4, 78.5];
const coords = (f) => geoOf(f)[0].toFixed(2) + ", " + geoOf(f)[1].toFixed(2);
const pendingRequest = (f) => (state.requests || []).find((r) => r.farmerId === f.id && r.status === "pending");
const requestForStage = (f, i) => (state.requests || []).find((r) => r.farmerId === f.id && r.stageIndex === i && r.status !== "approved");
const communityById = (id) => (state.community || []).find((m) => m.id === id);

function trustChips(f) {
  const ins = insurance(f);
  return '<div class="trust-chips">' +
    '<span class="tag">' + icon("leaf") + " Soil pH " + esc(f.soil.ph) + "</span>" +
    '<span class="tag ' + (ins.status === "Active" ? "tag-green" : "tag-wheat") + '">' + icon("shieldSmall") +
      " " + (ins.status === "Active" ? "Insured · " + ins.scheme : "Insurance under review") + "</span>" +
    '<span class="tag">' + icon("pin") + " " + coords(f) + "</span>" +
  "</div>";
}

const farmerById = (id) => state.farmers.find((f) => f.id === id);
const investmentsFor = (id) => state.investments.filter((i) => i.farmerId === id);
const funded = (f) => Math.min(f.total, f.fundedBase + investmentsFor(f.id).reduce((s, i) => s + i.amount, 0));
const pctFunded = (f) => Math.min(100, Math.round((funded(f) / f.total) * 100));
const shareAmount = (f) => Math.round(f.total / 10);
const shareKg = (f) => Math.round(f.yieldKg / 10);
const remaining = (f) => Math.max(0, f.total - funded(f));
const released = (f) => Math.min(3, state.escrowReleased[f.id] || 0);
const investors = (f) => 18 + investmentsFor(f.id).length * 3 + (f.id.charCodeAt(1) % 7);
const costPerKg = (f) => f.total / f.yieldKg;
const invPct = (inv) => (inv.pct != null ? inv.pct : (inv.shares || 1) * 10);
const invKg = (inv) => {
  if (inv.kg != null) return inv.kg;
  const f = farmerById(inv.farmerId);
  return f ? shareKg(f) * (inv.shares || 1) : 0;
};
const invWeeks = (inv) => inv.weeks || 8;
const invGroup = (inv) => inv.group || 1;
const invMode = (inv) => inv.mode || "home";

/* live local rate snapshot, refreshed from the mock Agmarknet / Rythu Bazar feed */
function liveRate(f) {
  const base = f.market;
  const tick = state.rateTick || 0;
  const seed = (f.id.charCodeAt(1) + tick * 7) % 9;
  const adj = (seed - 4) / 100;
  const low = Math.round(base.low * (1 + adj));
  const high = Math.round(base.high * (1 + adj));
  const retail = Math.round(base.retail * (1 + adj / 2));
  return { low, high, retail, mid: Math.round((low + high) / 2), updated: state.rateAt || "today" };
}

/* 10% share below 90% funded; exact remaining gap once the farm is almost funded */
function unitInfo(f) {
  const left = remaining(f);
  if (left <= 0) return { mode: "full", label: "Fully funded", amount: 0, pct: 0, kg: 0 };
  if (pctFunded(f) >= 90) {
    const pct = round1((left / f.total) * 100);
    return { mode: "gap", label: "Complete last " + pct + "%", amount: left, pct: pct, kg: Math.round((f.yieldKg * pct) / 100) };
  }
  return { mode: "share", label: "10% share", amount: shareAmount(f), pct: 10, kg: shareKg(f) };
}

function planFor(f, kg, mode, weeks, group) {
  const rate = liveRate(f);
  if (mode === "mandi") {
    return { mode: mode, kg: kg, homeKg: 0, soldKg: kg, cash: Math.round(kg * rate.mid), rate: rate.mid, weekly: 0, group: group, weeks: weeks };
  }
  const cap = weeks * 10 * group;
  const homeKg = Math.min(kg, cap);
  const soldKg = Math.max(0, kg - homeKg);
  return {
    mode: mode, kg: kg, homeKg: homeKg, soldKg: soldKg,
    cash: Math.round(soldKg * rate.mid), rate: rate.mid,
    weekly: round1(homeKg / (weeks * group)), group: group, weeks: weeks
  };
}

function budgetCheck(f) {
  const perAcre = f.total / f.land;
  const diff = ((perAcre - f.benchmarkPerAcre) / f.benchmarkPerAcre) * 100;
  return { perAcre: Math.round(perAcre), diff: Math.round(diff), ok: diff <= 8 };
}

/* Telangana cost-of-cultivation comparison, shown as a chip on cards and as a
   bar in the trust drawer so the trust-page rule is visible on the farm itself. */
function benchmarkChip(f) {
  const b = budgetCheck(f);
  return '<span class="bench-chip ' + (b.ok ? "ok" : "flag") + '">' + icon(b.ok ? "check" : "pin") +
    "₹" + b.perAcre.toLocaleString("en-IN") + "/acre · " +
    (b.ok ? "within " + Math.abs(b.diff) + "% of benchmark" : Math.abs(b.diff) + "% above benchmark") + "</span>";
}

function benchmarkCard(f) {
  const b = budgetCheck(f);
  const top = Math.max(b.perAcre, f.benchmarkPerAcre) * 1.18;
  return '<div class="bench-card ' + (b.ok ? "ok" : "flag") + '">' +
    '<div class="bench-head"><span class="eyebrow">Telangana cost of cultivation</span>' +
      '<span class="tag ' + (b.ok ? "tag-green" : "tag-clay") + '">' + (b.ok ? "Within " + Math.abs(b.diff) + "% local benchmark ✅" : Math.abs(b.diff) + "% above benchmark") + "</span></div>" +
    '<div class="bench-val"><b class="mono">₹' + b.perAcre.toLocaleString("en-IN") + '</b><span>per acre · local benchmark ₹' + f.benchmarkPerAcre.toLocaleString("en-IN") + " / acre</span></div>" +
    '<div class="bench-bar"><i style="width:' + Math.round((b.perAcre / top) * 100) + '%"></i><em style="left:' + Math.round((f.benchmarkPerAcre / top) * 100) + '%" title="Local benchmark"></em></div>' +
    '<div class="bench-scale"><span>0</span><span>benchmark</span><span>₹' + Math.round(top).toLocaleString("en-IN") + " / acre</span></div>" +
    '<p class="tiny muted" style="margin-top:8px">' + (b.ok
      ? "The crop budget sits inside the 8% allowance and every input is itemised on the farm page."
      : "This budget sits above the local benchmark, so the farmer must itemise inputs before the stage 1 tranche releases.") + "</p></div>";
}

const releasedAmount = (f) => Math.round(f.total * STAGES.slice(0, released(f)).reduce((s, x) => s + x.pct, 0) / 100);
const stageAmount = (f, i) => Math.round((f.total * STAGES[i].pct) / 100);

const myInvested = () => state.investments.reduce((s, i) => s + i.amount, 0);
const myKg = () => state.investments.reduce((s, i) => s + invKg(i), 0);
const myHomeKg = () => state.investments.reduce((s, i) => {
  const f = farmerById(i.farmerId);
  if (!f) return s;
  return s + planFor(f, invKg(i), invMode(i), invWeeks(i), invGroup(i)).homeKg;
}, 0);
const myMandiCash = () => state.investments.reduce((s, i) => {
  const f = farmerById(i.farmerId);
  if (!f) return s;
  return s + planFor(f, invKg(i), invMode(i), invWeeks(i), invGroup(i)).cash;
}, 0);
const nextHarvest = () => {
  const list = state.investments.map((i) => farmerById(i.farmerId)).filter(Boolean);
  if (!list.length) return null;
  return list.slice().sort((a, b) => a.harvestIn - b.harvestIn)[0];
};
const countdown = (days, verb) => {
  if (days <= 0) return verb ? "Sown" : "Harvest window open";
  return days + (days === 1 ? " day " : " days ") + (verb ? "to sowing" : "to harvest");
};

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2800);
}

/* ---------- whole-site language layer ----------
   Every page renders in English first, then this pass swaps each phrase for the
   selected language using public/lexicon.js. That way investor, farmer and admin
   pages all translate together, including modals and toasts. English source text
   is remembered per node so switching back to English restores it exactly. */
const ORIG_TEXT = new WeakMap();
const ORIG_ATTR = new WeakMap();
const LANG_ATTRS = ["placeholder", "title", "aria-label", "alt"];

function langIndex() {
  const lex = window.MITTI_LEX;
  if (!lex || state.lang === "en") return -1;
  return lex.langs.indexOf(state.lang);
}

function langPhrase(text, idx) {
  const lex = window.MITTI_LEX;
  const hit = lex.strings[text];
  if (hit && hit[idx]) return hit[idx];
  for (let i = 0; i < lex.patterns.length; i++) {
    const p = lex.patterns[i];
    const m = text.match(p.re);
    if (m) {
      let out = p.out[idx];
      for (let g = m.length - 1; g >= 1; g--) out = out.split("$" + g).join(m[g]);
      return out;
    }
  }
  return null;
}

/* Whole phrase first, then each “ · ” segment on its own, so composite lines
   such as “Sowing & seed prep · 25%” translate while names and numbers stay. */
function langLookup(text, idx) {
  const whole = langPhrase(text, idx);
  if (whole != null) return whole;
  if (text.indexOf(" · ") === -1) return null;
  let changed = false;
  const parts = text.split(" · ").map(function (part) {
    const trimmed = part.trim();
    const out = trimmed ? langPhrase(trimmed, idx) : null;
    if (out == null) return part;
    changed = true;
    return part.replace(trimmed, out);
  });
  return changed ? parts.join(" · ") : null;
}

function localizeTextNode(node) {
  let src = ORIG_TEXT.get(node);
  if (src === undefined) { src = node.nodeValue || ""; ORIG_TEXT.set(node, src); }
  const text = src.trim();
  if (!text) return;
  const idx = langIndex();
  const out = idx < 0 ? null : langLookup(text, idx);
  if (out == null) {
    if (node.nodeValue !== src) node.nodeValue = src;
    return;
  }
  const start = src.indexOf(text);
  const next = src.slice(0, start) + out + src.slice(start + text.length);
  if (node.nodeValue !== next) node.nodeValue = next;
}

function localizeAttrs(el) {
  let map = ORIG_ATTR.get(el);
  if (!map) { map = {}; ORIG_ATTR.set(el, map); }
  for (let i = 0; i < LANG_ATTRS.length; i++) {
    const name = LANG_ATTRS[i];
    if (!el.hasAttribute(name)) continue;
    if (map[name] === undefined) map[name] = el.getAttribute(name);
    const src = map[name];
    const text = String(src).trim();
    if (!text) continue;
    const idx = langIndex();
    const out = idx < 0 ? null : langLookup(text, idx);
    el.setAttribute(name, out == null ? src : out);
  }
}

function localize(root) {
  if (!root) return;
  if (root.nodeType === 3) { localizeTextNode(root); return; }
  if (root.nodeType === 1) localizeAttrs(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
  let node = walker.nextNode();
  while (node) {
    if (node.nodeType === 3) {
      const tag = node.parentNode && node.parentNode.nodeName;
      if (tag !== "SCRIPT" && tag !== "STYLE") localizeTextNode(node);
    } else {
      localizeAttrs(node);
    }
    node = walker.nextNode();
  }
}

function applyLangAttr() {
  document.documentElement.lang = state.lang || "en";
  document.body.dataset.lang = state.lang || "en";
}

/* ---------- icons ---------- */
function icon(name) {
  const paths = {
    home: '<path d="M4 11l8-7 8 7v8.5a1.5 1.5 0 0 1-1.5 1.5H16v-6H8v6H5.5A1.5 1.5 0 0 1 4 19.5z"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.2 8.8l-2.1 5.3-5.3 2.1 2.1-5.3z"/>',
    wallet: '<rect x="3" y="6.5" width="18" height="12" rx="2.5"/><path d="M3 10h18"/><circle cx="16.5" cy="14" r="1.1"/>',
    sprout: '<path d="M12 21v-7"/><path d="M12 14c0-4 3-6 7-6 0 4-3 6-7 6z"/><path d="M12 14c0-4-3-6-7-6 0 4 3 6 7 6z"/>',
    shield: '<path d="M12 3l7.5 3v5.6c0 4.6-3.3 7.6-7.5 8.9-4.2-1.3-7.5-4.3-7.5-8.9V6z"/><path d="M8.9 12.2l2.1 2.1 4.2-4.4"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    check: '<path d="M4.5 12.5l5 5 10-11"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14 1 9-4 14-12 14z"/><path d="M5 19c2-5 5-8 10-10"/>',
    star: '<path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>',
    shieldSmall: '<path d="M12 4l6.5 2.6v4.7c0 4-2.9 6.5-6.5 7.7-3.6-1.2-6.5-3.7-6.5-7.7V6.6z"/>',
    drop: '<path d="M12 3.5s6 6.4 6 10.3a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5z"/>',
    truck: '<path d="M3 7h10v9H3z"/><path d="M13 10h4l3 3v3h-7z"/><circle cx="7" cy="18.5" r="1.6"/><circle cx="17" cy="18.5" r="1.6"/>',
    repeat: '<path d="M4 9a5 5 0 0 1 5-5h9"/><path d="M15 1l3 3-3 3"/><path d="M20 15a5 5 0 0 1-5 5H6"/><path d="M9 23l-3-3 3-3"/>'
  };
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || "") + "</svg>";
}

/* ---------- shared bits ---------- */
function roleSwitch(active) {
  return '<div class="role-switch">' +
    '<a href="#/" class="' + (active === "investor" ? "active" : "") + '">' + icon("wallet") + " " + t("role_investor") + "</a>" +
    '<a href="#/farm" class="' + (active === "farmer" ? "active" : "") + '">' + icon("sprout") + " " + t("role_farmer") + "</a>" +
    '<a href="#/admin" class="' + (active === "admin" ? "active" : "") + '">' + icon("shield") + " " + t("role_admin") + "</a>" +
    "</div>";
}

/* Language switcher shown in the top bar of every page. When the admin turns the
   language option off, the buttons stay visible but stop switching the site. */
function langSwitch() {
  const langs = [["en", "English"], ["te", "తెలుగు"], ["hi", "हिंदी"], ["ta", "தமிழ்"]];
  const locked = !!state.langLocked;
  return '<div class="lang-switch' + (locked ? " locked" : "") + '" role="group" aria-label="' + t("language") + '">' + langs.map(function (l) {
    return '<button type="button" data-act="lang" data-lang="' + l[0] + '" class="' + (state.lang === l[0] ? "on" : "") + '" aria-pressed="' + (state.lang === l[0]) + '"' +
      (locked ? ' aria-disabled="true" title="Language option disabled by admin"' : "") + ">" + l[1] + "</button>";
  }).join("") + (locked ? '<span class="lang-lock">' + icon("shieldSmall") + "Locked by admin</span>" : "") + "</div>";
}

function budgetBar(f) {
  return '<div class="budget-bar" title="80% farm inputs and farmer fee, 10% last-mile delivery, 10% locked harvest reserve">' +
    '<i class="b-inputs" style="width:' + BUDGET.inputs + '%"></i>' +
    '<i class="b-logi" style="width:' + BUDGET.logistics + '%"></i>' +
    '<i class="b-res" style="width:' + BUDGET.reserve + '%"></i>' +
  "</div>";
}

function budgetKey(f) {
  return '<div class="budget-key">' +
    '<span><i style="background:var(--green)"></i>' + BUDGET.inputs + "% farm + fee</span>" +
    '<span><i style="background:var(--wheat)"></i>' + BUDGET.logistics + "% delivery</span>" +
    '<span><i style="background:var(--clay)"></i>' + BUDGET.reserve + "% reserve " + money(Math.round(f.total * BUDGET.reserve / 100)) + "</span>" +
  "</div>";
}

function priceBadge(f, compact) {
  const r = liveRate(f);
  const save = Math.max(0, Math.round((1 - costPerKg(f) / r.retail) * 100));
  return '<div class="price-badge"><span class="live-dot"></span><span>' + (compact ? "" : "Today " + esc(f.market.yard) + " ") +
    "₹" + r.low + "–₹" + r.high + "/kg · you pay <b>" + perKg(costPerKg(f)) + "</b>" +
    (compact ? "" : " <span class=\"saving-pill\">" + save + "% below retail</span>") + "</span></div>";
}

function farmerCard(f) {
  const p = pctFunded(f);
  const left = remaining(f);
  const u = unitInfo(f);
  return '<div class="fcard">' +
    '<a class="fcard-link" href="#/farmer/' + f.id + '" aria-label="Open ' + esc(f.name) + '"></a>' +
    '<div class="fcard-media" style="--tint-a:#244d3a;--tint-b:#3c7256">' +
      '<div class="avatar">' + initials(f.name) + "</div>" +
      '<div class="crop">' + f.emoji + "</div>" +
      (f.verified ? '<span class="verified">' + icon("shieldSmall").replace("<svg", '<svg style="width:11px;height:11px"') + " Verified</span>" : "") +
    "</div>" +
    '<div class="fcard-body">' +
      "<h3>" + esc(f.name) + "</h3>" +
      '<p class="fcard-loc">' + esc(f.crop) + " · " + esc(f.village) + " · " + f.distance + " km</p>" +
      priceBadge(f, true) +
      trustChips(f) +
      '<div class="bar"><span style="width:' + p + '%"></span></div>' +
      '<div class="fcard-meta"><span class="mono">' + p + "% funded</span><span>" + (left > 0 ? money(left) + " to go" : "Fully funded") + "</span></div>" +
      budgetBar(f) +
      budgetKey(f) +
      benchmarkChip(f) +
      '<div class="fcard-foot"><span>' + (u.mode === "full" ? "Fully funded" : u.mode === "gap" ? u.label : "10% share") + ' · <b class="mono">' + money(u.amount) + "</b></span><strong class=\"mono\">" + u.kg + " kg</strong></div>" +
      '<div class="fcard-proof"><button type="button" class="proof-link" data-act="trust-drawer" data-id="' + f.id + '"><span>' + icon("shieldSmall") + " View soil & land proof</span><em>→</em></button></div>" +
    "</div>" +
  "</div>";
}

function nearCard(f) {
  const p = pctFunded(f);
  const u = unitInfo(f);
  const r = liveRate(f);
  return '<div class="near">' +
    '<a class="near-link" href="#/farmer/' + f.id + '" aria-label="Open ' + esc(f.name) + '"></a>' +
    '<div class="near-top"><div><h3>' + esc(f.name) + "</h3>" +
    '<p class="tiny muted">' + f.emoji + " " + esc(f.crop) + " · " + esc(f.village) + " · " + f.distance + " km</p></div>" +
    '<span class="near-urgent">' + (f.sowingIn > 0 ? f.sowingIn + "d to sow" : "In the ground") + "</span></div>" +
    '<div><div class="amount mono">' + money(remaining(f)) + " more</div>" +
    '<p class="tiny muted">to reach 100% of ' + money(f.total) + "</p></div>" +
    '<div class="bar"><span style="width:' + p + '%"></span></div>' +
    '<div class="near-foot"><span class="mono">' + p + "% funded</span><span>" + (u.mode === "gap" ? "" : "Min 10% · ") + money(u.amount) + "</span></div>" +
    (u.mode === "gap" ? '<div class="gap-chip">' + u.label + " · " + money(u.amount) + " · " + u.kg + " kg</div>" : "") +
    '<p class="tiny muted">Live mandi ₹' + r.low + "–₹" + r.high + "/kg · Mitti cost " + perKg(costPerKg(f)) + "</p>" +
    benchmarkChip(f) +
    '<div class="fcard-proof"><button type="button" class="proof-link" data-act="trust-drawer" data-id="' + f.id + '"><span>' + icon("shieldSmall") + " View soil & land proof</span><em>→</em></button></div>" +
  "</div>";
}

function escrowRows(f, farmerSide) {
  return STAGES.map((s, i) => {
    const done = i < released(f);
    const req = requestForStage(f, i);
    const pending = req && req.status === "pending";
    const flagged = req && req.status === "flagged";
    const amt = stageAmount(f, i);
    const status = farmerSide
      ? (done ? t("status_released") : pending ? t("status_pending") : flagged ? t("status_flagged") : t("status_locked"))
      : (done ? "Released" : pending ? "Pending verification" : flagged ? "Flagged for review" : "Locked");
    const sub = farmerSide
      ? (done ? t("stage_verified", { n: i + 1 }) : pending ? t("proof_running") : flagged ? t("held_review") : t("proof_when_passed"))
      : (done ? "Stage " + (i + 1) + " verified" : pending ? "Proof submitted · checks running" : flagged ? "Held for review" : "Releases when proof passes");
    return '<div class="escrow-row">' +
      '<div class="escrow-icon ' + (done ? "done" : pending || flagged ? "wait" : "") + '">' + (done ? icon("check").replace("<svg", '<svg style="width:13px;height:13px"') : (i + 1)) + "</div>" +
      '<div class="escrow-main"><strong>' + (farmerSide ? stageLabel(i) : s.label) + " · " + s.pct + "%</strong><span>" + sub + "</span></div>" +
      '<span class="escrow-amt mono">' + money(amt) + "</span>" +
      (farmerSide ? '<span class="badge-state ' + (done ? "ok" : pending ? "wait" : flagged ? "flag" : "") + '">' + status + "</span>" : "") +
    "</div>";
  }).join("");
}

function updateItem(u) {
  const when = u.daysAgo === 0 ? "Just now" : u.daysAgo === 1 ? "Yesterday" : u.daysAgo + " days ago";
  return '<div class="tl-item"><div class="tl-dot">' + icon("leaf").replace("<svg", '<svg style="width:13px;height:13px"') + "</div>" +
    '<div class="tl-body"><div class="tl-head"><strong>' + esc(u.stage) + "</strong><span>" + when + "</span></div>" +
    "<p>" + esc(u.note) + "</p>" +
    '<div class="tl-chips"><span class="tag">' + icon("pin").replace("<svg", '<svg style="width:11px;height:11px"') + " " + esc(u.geotag) + "</span>" +
    (u.satellite ? '<span class="tag tag-green">' + icon("shieldSmall").replace("<svg", '<svg style="width:11px;height:11px"') + " Satellite check passed</span>" : '<span class="tag">Photo proof</span>') +
    "</div></div></div>";
}

function ledgerText(f) {
  if (!f) {
    const total = state.farmers.reduce((s, x) => s + x.total, 0);
    const paid = state.farmers.reduce((s, x) => s + releasedAmount(x), 0);
    const stages = state.farmers.reduce((s, x) => s + released(x), 0);
    return money(paid) + " of " + money(total) + " released across 6 farms · " + stages + " of 18 stages verified · the rest stays in escrow";
  }
  const paid = releasedAmount(f);
  const rel = released(f);
  const label = rel === 0 ? "no stage verified yet" :
    rel === 1 ? "Stage 1: Sowing verified" :
    rel === 2 ? "Stages 1 & 2 verified" : "all 3 stages verified";
  return money(paid) + " released to " + f.name.split(" ")[0] + " (" + label + ") · " + money(f.total - paid) + " still in escrow · harvest reserve " + money(Math.round(f.total * BUDGET.reserve / 100)) + " ring-fenced";
}

/* ---------- guided demo bar ---------- */
function guideBar() {
  const d = state.demo || {};
  const steps = [
    { key: "split", label: "Split a share", href: "#/explore" },
    { key: "proof", label: "Voice proof", href: "#/farm" },
    { key: "approve", label: "Approve escrow", href: "#/admin" }
  ];
  let picked = false;
  const chips = steps.map(function (s, i) {
    const done = !!d[s.key];
    const next = !done && !picked;
    if (next) picked = true;
    return '<a class="guide-step ' + (done ? "done" : next ? "next" : "") + '" href="' + s.href + '" title="Step ' + (i + 1) + ' · ' + s.label + '">' +
      '<i class="gs-num">' + (done ? "✓" : i + 1) + "</i><span>" + s.label + "</span></a>" +
      (i < steps.length - 1 ? '<span class="gs-arrow">→</span>' : "");
  }).join("");
  const allDone = steps.every(function (s) { return d[s.key]; });
  return '<div class="guide-bar"><span class="guide-label">Guided demo</span>' +
    '<div class="guide-steps">' + chips + "</div>" +
    (allDone ? '<span class="guide-done">' + icon("check") + " Full loop done</span>" : '<span class="guide-hint">tap a step to jump</span>') +
  "</div>";
}

/* ---------- layout ---------- */
function shell(active, content, crumb, focusId) {
  const nav = [
    { href: "#/", icon: "home", label: t("nav_home"), key: "home" },
    { href: "#/explore", icon: "compass", label: t("nav_explore"), key: "explore" },
    { href: "#/portfolio", icon: "wallet", label: t("nav_portfolio"), key: "portfolio" },
    { href: "#/community", icon: "home", label: t("nav_community"), short: "Community", key: "community" },
    { href: "#/farm", icon: "sprout", label: t("nav_farm"), key: "farm" },
    { href: "#/admin", icon: "shield", label: t("nav_admin"), key: "admin" },
    { href: "#/trust", icon: "shield", label: t("nav_trust"), key: "trust" }
  ];
  const links = nav.map((n) =>
    '<a href="' + n.href + '" class="' + (active === n.key ? "active" : "") + '">' + icon(n.icon) + "<span>" + n.label + "</span></a>"
  ).join("");

  const shortMap = { home: "Home", explore: "Explore", portfolio: "Invest", community: "Community", farm: "Farmer", admin: "Admin", trust: "Trust" };
  const tabs = nav.slice(0, 5).map((n) =>
    '<a href="' + n.href + '" class="' + (active === n.key ? "active" : "") + '">' + icon(n.icon) + (shortMap[n.key] || n.label) + "</a>"
  ).join("");

  const ledgerFarmer = focusId ? farmerById(focusId) : null;
  const role = active === "farm" ? "farmer" : active === "admin" ? "admin" : "investor";

  return '<div class="shell">' +
    '<aside class="sidebar">' +
      '<div class="brand"><div class="brand-mark">' + icon("leaf").replace("<svg", '<svg style="width:18px;height:18px"') + "</div>" +
      '<div><div class="brand-name">Mitti</div><div class="brand-sub">Farm · Share · Harvest</div></div></div>' +
      '<nav class="nav">' + links + "</nav>" +
      '<div class="side-note"><strong>Demo build</strong>Sample data for Hack for Good. Investments, rates, chat and escrow changes stay in this browser.<button data-act="reset">Reset demo data</button></div>' +
    "</aside>" +
    '<div class="main">' +
      '<header class="topbar"><div class="crumb">' + (crumb || "<strong>Mitti</strong> · hyperlocal farm investing") + "</div>" +
        '<div class="topbar-tools">' + langSwitch() + roleSwitch(role) + "</div>" + guideBar() + "</header>" +
      '<div class="ledger-strip"><span class="pulse"></span><span class="ledger-label">Escrow ledger</span><span class="ledger-text">' + esc(ledgerText(ledgerFarmer)) + "</span></div>" +
      '<main class="content">' + content +
        '<footer class="foot"><span>Mitti prototype · agriculture theme · Hack for Good 2026</span><span>Escrow, satellite checks, mandi feeds and insurance are simulated in this demo.</span></footer>' +
      "</main>" +
      '<nav class="tabbar">' + tabs + "</nav>" +
    "</div>" +
  "</div>";
}

/* ---------- home ---------- */
function renderHome() {
  const near = state.farmers.filter((f) => {
    const p = funded(f) / f.total;
    return p >= 0.78 && p < 1;
  });
  const locals = state.farmers.slice().sort((a, b) => a.distance - b.distance).slice(0, 3);
  const harvest = nextHarvest();
  const invested = myInvested();
  const market = ["f1", "f3", "f2"].map((id) => farmerById(id)).filter(Boolean);

  const content =
    '<section class="hero"><img src="images/hero-field.jpg" alt="A tomato farm in Telangana at golden hour" />' +
      '<div class="hero-copy"><span class="eyebrow">Hyperlocal farm investing</span>' +
      "<h1>Own a slice of the harvest next door.</h1>" +
      "<p>Fund a verified farmer within 60 km. Your money sits in escrow and moves only as the farm proves each stage. At harvest, take crates home or let Mitti sell your share at the local mandi.</p>" +
      '<div class="hero-actions"><a class="btn btn-primary" href="#/explore">Find a farm near you</a><a class="btn btn-ghost" href="#/trust">How trust works</a></div></div>' +
    "</section>" +
    '<div class="stat-strip">' +
      "<div><b>" + (invested ? money(invested) : "₹0") + "</b><span>Your money in farms</span></div>" +
      "<div><b>" + Math.round(myHomeKg()).toLocaleString("en-IN") + " kg</b><span>Produce coming home</span></div>" +
      "<div><b>" + money(myMandiCash()) + "</b><span>Mandi cash-out expected</span></div>" +
      "<div><b>" + (harvest ? fmtDay(addDays(harvest.harvestIn)) : "—") + "</b><span>Next harvest date</span></div>" +
    "</div>" +

    '<div class="section-head"><div><h2>Today at the mandi</h2><p>Rates pulled from the local Agmarknet and Rythu Bazar snapshot. Mitti checks every farmer budget against these.</p></div>' +
      '<button class="btn btn-outline btn-sm" data-act="refresh-rates">Refresh rates</button></div>' +
    '<div class="rate-strip">' + market.map((f) => {
      const r = liveRate(f);
      return '<div class="card rate-chip"><span class="tiny muted">' + f.emoji + " " + esc(f.market.crop) + " · " + esc(f.market.yard) + "</span>" +
        '<b class="mono">₹' + r.low + "–₹" + r.high + "</b><span class=\"tiny muted\">per kg · retail ₹" + r.retail + "</span>" +
        '<span class="saving-pill">Mitti cost ' + perKg(costPerKg(f)) + "/kg</span></div>";
    }).join("") + "</div>" +
    '<p class="tiny muted" style="margin-top:8px">Rates ' + esc(state.rateAt) + " · sample government-market snapshot, not a live financial feed.</p>" +

    '<div class="section-head"><div><h2>Almost funded</h2><p>These farms are close. One micro-slice finishes them before the sowing window closes.</p></div><a href="#/explore">See all →</a></div>' +
    (near.length ? '<div class="hscroll">' + near.map(nearCard).join("") + "</div>" :
      '<div class="card card-pad"><p class="muted">No farms are close to fully funded right now. Explore nearby farms instead.</p></div>') +

    '<div class="section-head"><div><h2>Nearest to you</h2><p>Verified farmers within 12 km of Bhuvanagiri.</p></div><a href="#/explore">Explore all →</a></div>' +
    '<div class="grid grid-3">' + locals.map(farmerCard).join("") + "</div>" +

    '<div class="section-head"><div><h2>How your money moves</h2><p>Four steps, and every one is visible in the app.</p></div></div>' +
    '<div class="steps">' +
      '<div class="step"><div class="num">1</div><h4>Pick a verified farmer</h4><p>Land records are checked by a village-level officer, and their soil test report is on the profile. Their budget is compared with the local cost of cultivation.</p></div>' +
      '<div class="step"><div class="num">2</div><h4>Buy a share</h4><p>A 10% share funds 10% of the crop and gives 10% of the harvest. Near 100%, the app switches to a micro-slice that closes the exact gap.</p></div>' +
      '<div class="step"><div class="num">3</div><h4>Money releases in stages</h4><p>Escrow pays 25% at sowing, 35% at growth and 40% at harvest, only after proof is uploaded. A 10% reserve is locked from day one.</p></div>' +
      '<div class="step"><div class="num">4</div><h4>Take it home or take cash</h4><p>Choose weekly crates for your kitchen, split a share with neighbours, or let Mitti sell your share at the local mandi rate.</p></div>' +
    "</div>";

  return shell("home", content, "<strong>Home</strong> · investor view");
}

/* ---------- explore ---------- */
function filteredFarmers() {
  const q = ui.q.trim().toLowerCase();
  let list = state.farmers.filter((f) => {
    if (ui.crop !== "all" && f.crop !== ui.crop) return false;
    if (ui.radius !== "all" && f.distance > Number(ui.radius)) return false;
    if (!q) return true;
    return (f.name + " " + f.crop + " " + f.village).toLowerCase().includes(q);
  });
  if (ui.sort === "near") list.sort((a, b) => a.distance - b.distance);
  if (ui.sort === "funded") list.sort((a, b) => pctFunded(b) - pctFunded(a));
  if (ui.sort === "cheap") list.sort((a, b) => unitInfo(a).amount - unitInfo(b).amount);
  if (ui.sort === "soon") list.sort((a, b) => a.sowingIn - b.sowingIn);
  return list;
}

function exploreResultsHTML() {
  const list = filteredFarmers();
  return list.length ? '<div class="grid grid-3">' + list.map(farmerCard).join("") + "</div>" :
    '<div class="empty">No farms match that search yet. Widen the distance or clear the crop filter.</div>';
}

function renderExplore() {
  const crops = ["all"].concat(Array.from(new Set(state.farmers.map((f) => f.crop))));
  const chips = [["all", "All distances"], ["20", "Within 20 km"], ["35", "Within 35 km"], ["60", "Within 60 km"]]
    .map((c) => '<button class="chip ' + (ui.radius === c[0] ? "on" : "") + '" data-radius="' + c[0] + '">' + c[1] + "</button>").join("");

  const content =
    '<div class="section-head" style="margin-top:0"><div><h2>Farms near Bhuvanagiri</h2><p>Every farmer is verified, and every share is escrow-protected.</p></div></div>' +
    '<div class="filters">' +
      '<div class="search">' + icon("search") + '<input id="search-input" placeholder="Search by farmer, crop or village" value="' + esc(ui.q) + '" /></div>' +
      '<select class="pill" id="crop-select">' + crops.map((c) => '<option value="' + esc(c) + '" ' + (ui.crop === c ? "selected" : "") + ">" + (c === "all" ? "All crops" : esc(c)) + "</option>").join("") + "</select>" +
      '<select class="pill" id="sort-select">' +
        '<option value="near" ' + (ui.sort === "near" ? "selected" : "") + ">Closest first</option>" +
        '<option value="funded" ' + (ui.sort === "funded" ? "selected" : "") + ">Nearly funded</option>" +
        '<option value="cheap" ' + (ui.sort === "cheap" ? "selected" : "") + ">Lowest entry price</option>" +
        '<option value="soon" ' + (ui.sort === "soon" ? "selected" : "") + ">Sowing soonest</option>" +
      "</select>" +
    "</div>" +
    '<div class="filters">' + chips + "</div>" +
    '<p class="result-count"><span id="explore-count">' + filteredFarmers().length + " farms</span> · every card shows its live mandi rate, Mitti cost per kg and budget split</p>" +
    '<div id="explore-results">' + exploreResultsHTML() + "</div>";

  return shell("explore", content, "<strong>Explore</strong> · verified farmers");
}

function refreshExplore() {
  const results = document.getElementById("explore-results");
  const count = document.getElementById("explore-count");
  if (results) results.innerHTML = exploreResultsHTML();
  if (count) count.textContent = filteredFarmers().length + " farms";
  document.querySelectorAll("[data-radius]").forEach((b) => b.classList.toggle("on", b.dataset.radius === ui.radius));
}

/* ---------- farmer detail ---------- */
function marketPanel(f) {
  const r = liveRate(f);
  const b = budgetCheck(f);
  const save = Math.max(0, Math.round((1 - costPerKg(f) / r.retail) * 100));
  return '<section class="card panel"><div class="panel-head"><div><h3>Live local market & cost check</h3>' +
      '<p class="panel-sub" style="margin-bottom:0">' + esc(f.market.yard) + " · Agmarknet / Rythu Bazar snapshot, " + esc(r.updated) + "</p></div>" +
      '<button class="btn btn-outline btn-sm" data-act="refresh-rates">Refresh</button></div>' +
    '<div class="market-grid">' +
      '<div class="rate-card"><span>Today\'s mandi rate</span><b class="mono">₹' + r.low + "–₹" + r.high + "</b><span>per kg · retail ₹" + r.retail + "</span></div>" +
      '<div class="rate-card"><span>Your cost through Mitti</span><b class="mono">' + perKg(costPerKg(f)) + "</b><span>per kg · " + save + "% below retail</span></div>" +
    '</div>' +
    '<div class="market-check ' + (b.ok ? "ok" : "flag") + '">' +
      icon(b.ok ? "shieldSmall" : "pin") +
      "<div><b>Budget " + (b.ok ? "verified against" : "above") + " the Telangana cost of cultivation</b>" +
      "<span>" + money(b.perAcre) + " per acre vs a local benchmark of " + money(f.benchmarkPerAcre) + " (" + (b.diff >= 0 ? "+" : "") + b.diff + "%). " +
      (b.ok ? "Inputs are itemised and no inflation was found." : "The farmer has been asked to itemise inputs before stage 1 releases.") + "</span></div>" +
    "</div>" +
    benchmarkCard(f) +
    '<p class="tiny muted" style="margin-top:10px">Rates and benchmarks are a sample feed for the demo. The check exists so an inflated budget is visible before anyone invests.</p>' +
  "</section>";
}

function healthPanel(f) {
  const h = f.health;
  const pct = Math.round(h.ndvi * 100);
  const totalRain = h.rain.reduce(function (s, x) { return s + x; }, 0);
  return '<section class="card panel"><h3>Crop health & weather</h3>' +
    '<p class="panel-sub">Satellite NDVI and the 7-day local rainfall forecast, alongside the farmer\'s photos.</p>' +
    '<div class="health-top"><div class="ndvi-score"><b>' + h.ndvi.toFixed(2) + '</b><span>NDVI</span></div>' +
      '<div class="health-copy"><b>' + (h.ndvi >= 0.75 ? "Healthy canopy" : h.ndvi >= 0.65 ? "Fair, being watched" : "Below average") + "</b>" +
      '<span>Greenness index ' + (h.trend >= 0 ? "+" : "") + h.trend.toFixed(2) + " this fortnight vs the block average</span></div></div>" +
    '<div class="ndvi-meter"><i class="ndvi-pin" style="left:' + pct + '%"></i></div>' +
    '<div class="ndvi-scale tiny muted"><span>0.0 bare</span><span>0.5 moderate</span><span>1.0 dense</span></div>' +
    '<div class="rain-head small"><b>7-day rain forecast</b><span class="mono">' + totalRain + " mm total</span></div>" +
    '<div class="rain-bars">' + h.rain.map((mm, i) => {
      const d = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][(new Date().getDay() + i) % 7];
      return '<div><i style="height:' + Math.max(3, Math.min(46, mm * 2.4)) + 'px"></i><span>' + d + "</span></div>";
    }).join("") + "</div>" +
    '<div class="health-badges">' +
      '<span class="tag tag-green">' + icon("shieldSmall") + " Crop insurance · " + esc(insurance(f).status === "Active" ? insurance(f).scheme + " active" : "under review") + "</span>" +
      '<span class="tag ' + (totalRain > 30 ? "tag-wheat" : "tag-green") + '">' + icon("drop") + " Weather risk · " + (totalRain > 30 ? "medium" : "low") + "</span>" +
    "</div>" +
    '<div class="notice" style="margin-top:12px">' + icon("drop") + "<span>" + esc(h.alert) + "</span></div>" +
  "</section>";
}

/* Land & soil health badge plus a downloadable lab summary. */
function soilBadge(f) {
  return '<button type="button" class="soil-badge" data-act="soil-report" data-id="' + f.id + '">' +
    '<span class="sb-ic">' + icon("leaf") + "</span>" +
    '<span class="sb-txt"><b>Land & soil health report</b><span>pH ' + esc(f.soil.ph) + " · " + esc(f.soil.type) + " · " + esc(f.soil.tested) + '</span></span>' +
    '<span class="sb-go">Download report →</span>' +
  "</button>";
}

/* Pinned farm location and the geotagged photo gallery. */
function locationPanel(f) {
  const g = geoOf(f);
  const photos = f.updates.slice(0, 3);
  return '<section class="card panel"><h3>Location & farm photos</h3>' +
    '<p class="panel-sub">The pin is captured on the farmer\'s phone on verification day, and every photo carries its own GPS tag.</p>' +
    '<div class="map-box">' +
      '<div class="map-grid"></div><span class="map-road r1"></span><span class="map-road r2"></span>' +
      '<span class="map-pin">' + icon("pin") + "</span>" +
      '<span class="map-label">' + esc(f.village) + " · " + g[0].toFixed(4) + ", " + g[1].toFixed(4) + "</span>" +
      '<span class="map-dist">' + f.distance + " km from you</span>" +
    "</div>" +
    '<div class="gallery">' + photos.map(function (u, i) {
      const caption = esc(u.geotag);
      const inner = u.photo
        ? '<img src="' + u.photo + '" alt="Farm photo" />'
        : '<span class="gt" style="--a:' + (i % 2 ? "#3c7256" : "#244d3a") + '">' + f.emoji + '</span>';
      return '<figure class="gphoto">' + inner + '<figcaption>' + caption + "<span>" + esc(u.stage) + "</span></figcaption></figure>";
    }).join("") + "</div>" +
    '<p class="tiny muted" style="margin-top:10px">Photos are the farmer\'s own uploads. Investors can request a live video walk-through any time.</p>' +
  "</section>";
}

function renderFarmer(id) {
  const f = farmerById(id);
  if (!f) return shell("explore", '<div class="empty">That farm could not be found. <a href="#/explore">Back to explore</a>.</div>', "");

  const p = pctFunded(f);
  const left = remaining(f);
  const u = unitInfo(f);
  const full = left <= 0;
  const r = liveRate(f);
  const groupCost = Math.round(u.amount / 10);

  const rail =
    '<div class="card panel invest-rail">' +
      '<div class="fund-ring"><div class="ring" style="--p:' + p + '"><b>' + p + "%</b></div>" +
        '<div class="fund-nums"><b class="mono">' + money(funded(f)) + "</b><span>of " + money(f.total) + " funded</span>" +
          '<span class="mono" style="color:var(--clay)">' + (full ? "Fully funded" : money(left) + " to go") + "</span></div></div>" +
      '<p class="small muted" style="margin-bottom:12px">' + (f.sowingIn > 0 ? "Sowing in " + f.sowingIn + " days · " : "Already sown · ") + "harvest around " + fmtDay(addDays(f.harvestIn)) + ".</p>" +
      (full ? "" : u.mode === "gap" ?
        '<div class="gap-callout">' + icon("check") + "<span><b>" + u.label + " · " + money(u.amount) + "</b><br />The farm is at " + p + "%. A full 10% share no longer fits, so Mitti has unlocked a " + u.pct + "% micro-slice of " + u.kg + " kg to finish it before sowing.</span></div>" :
        '<div class="shares"><div><div class="share-copy">One 10% share = <b class="mono">' + money(shareAmount(f)) + "</b><br />and " + shareKg(f) + " kg of " + esc(f.crop.toLowerCase()) + " at harvest.</div></div></div>") +
      '<button class="btn btn-primary btn-block" data-act="open-invest" data-id="' + f.id + '" ' + (full ? "disabled" : "") + ">" + (full ? "Fully funded" : u.mode === "gap" ? u.label + " · " + money(u.amount) : "Invest in " + esc(f.name.split(" ")[0]) + "'s crop") + "</button>" +
      '<div class="group-card">' + icon("home") + "<div><b>Split a share with your apartment</b><span>10 households × " + money(groupCost) + " each · one crate at the gate</span></div>" +
        '<button class="btn btn-soft btn-sm" data-act="open-invest" data-id="' + f.id + '" data-group="1" ' + (full ? "disabled" : "") + ">Group</button></div>" +
      '<div class="escrow-note">' + icon("shield") + "<span>Held in escrow and released in three stages as the farm proves progress. " + money(Math.round(f.total * BUDGET.reserve / 100)) + " of the harvest budget is ring-fenced from day one.</span></div>" +
      '<p class="tiny muted" style="margin-top:11px">' + investors(f) + " investors · " + f.reviews + " reviews · " + (u.mode === "gap" ? u.pct + "% micro-slice available" : "min 10% share") + "</p>" +
    "</div>";

  const soil = f.soil;
  const updates = f.updates;
  const pastRows = f.past.map((row) => "<tr><td>" + row.year + "</td><td>" + esc(row.crop) + "</td><td>" + esc(row.area) + "</td><td>" + row.yield + "</td></tr>").join("");
  const reviews = f.reviewList.map((rev) =>
    '<div class="tl-item"><div class="tl-dot">' + icon("star").replace("<svg", '<svg style="width:13px;height:13px"') + "</div>" +
    '<div class="tl-body"><div class="tl-head"><strong>' + esc(rev.name) + "</strong><span>" + esc(rev.when) + "</span></div>" +
    "<p>" + "★".repeat(rev.stars) + " — " + esc(rev.text) + "</p></div></div>"
  ).join("");

  const content =
    '<a href="#/explore" class="small" style="color:var(--green);font-weight:550">← Back to farms</a>' +
    '<div class="detail-head" style="margin-top:12px">' +
      '<div class="detail-avatar">' + initials(f.name) + "</div>" +
      "<div><h1>" + esc(f.name) + "</h1>" +
        '<div class="detail-sub"><span class="tag tag-green">' + icon("shieldSmall").replace("<svg", '<svg style="width:11px;height:11px"') + " Verified</span>" +
        "<span>" + f.emoji + " " + esc(f.crop) + "</span><span>· " + esc(f.village) + ", " + f.distance + " km</span>" +
        '<span class="tag tag-wheat">★ ' + f.rating + " · " + f.reviews + " reviews</span>" +
        (f.following ? '<span class="tag tag-green">Following</span>' : "") + "</div>" + trustChips(f) + "</div>" +
      '<div class="detail-actions"><button class="btn btn-outline" data-act="trust-drawer" data-id="' + f.id + '">' + icon("shieldSmall") + " View soil & land proof</button>" +
      '<button class="btn btn-outline" data-act="share-farm" data-id="' + f.id + '">' + icon("home") + " Share to community</button>" +
      '<button class="btn btn-outline" data-act="message" data-id="' + f.id + '">Message farmer</button>' +
      '<button class="btn btn-primary" data-act="open-invest" data-id="' + f.id + '" ' + (full ? "disabled" : "") + ">Invest</button></div>" +
    "</div>" +

    '<div class="detail-layout"><div class="detail-col">' +

      '<section class="card panel"><h3>The land</h3><p class="panel-sub">Verified by the village-level officer in ' + esc(f.village) + ".</p>" +
        '<div class="facts">' +
          '<div class="fact"><span>Area</span><b>' + f.land + " acres</b></div>" +
          '<div class="fact"><span>Soil type</span><b>' + esc(soil.type) + "</b></div>" +
          '<div class="fact"><span>Water</span><b>' + esc(f.climate.water) + "</b></div>" +
          '<div class="fact"><span>Rainfall</span><b>' + esc(f.climate.rain) + "</b></div>" +
          '<div class="fact"><span>Temperature</span><b>' + esc(f.climate.temp) + "</b></div>" +
          '<div class="fact"><span>Crop yield (past avg)</span><b>' + f.yieldKg.toLocaleString("en-IN") + " kg</b></div>" +
        "</div></section>" +

      marketPanel(f) +

      '<section class="card panel"><h3>Where your money goes</h3><p class="panel-sub">Every crop budget carries its logistics and reserve from day one, so nothing is hidden and a ripe crop is never stranded.</p>' +
        budgetBar(f) + budgetKey(f) +
        '<div class="facts" style="margin-top:16px">' +
          '<div class="fact"><span>Farm inputs & farmer fee · ' + BUDGET.inputs + '%</span><b>' + money(Math.round(f.total * BUDGET.inputs / 100)) + "</b></div>" +
          '<div class="fact"><span>Last-mile delivery & cold crates · ' + BUDGET.logistics + '%</span><b>' + money(Math.round(f.total * BUDGET.logistics / 100)) + "</b></div>" +
          '<div class="fact"><span>Locked harvest reserve · ' + BUDGET.reserve + '%</span><b>' + money(Math.round(f.total * BUDGET.reserve / 100)) + "</b></div>" +
          '<div class="fact"><span>Your entry price</span><b>' + perKg(costPerKg(f)) + " / kg</b></div>" +
        "</div></section>" +

      healthPanel(f) +

      locationPanel(f) +

      '<section class="card panel"><h3>Soil test report</h3><p class="panel-sub">' + esc(soil.lab) + " · tested " + esc(soil.tested) + "</p>" +
        soilBadge(f) +
        '<table class="data"><thead><tr><th>pH</th><th>Nitrogen</th><th>Phosphorus</th><th>Potassium</th><th>Organic carbon</th></tr></thead>' +
        "<tbody><tr><td>" + esc(soil.ph) + "</td><td>" + esc(soil.n) + "</td><td>" + esc(soil.p) + "</td><td>" + esc(soil.k) + "</td><td>" + esc(soil.oc) + "</td></tr></tbody></table>" +
        '<p class="tiny muted" style="margin-top:9px">A fresh sample is collected with the officer present, and the report is uploaded before the farm goes live.</p>' +
      "</section>" +

      '<section class="card panel"><h3>Progress updates</h3><p class="panel-sub">Each stage needs proof before escrow moves. ' + (updates.filter((x) => x.satellite).length) + " updates have a satellite check.</p>" +
        '<div class="timeline">' + updates.map(updateItem).join("") + "</div></section>" +

      '<section class="card panel"><h3>Escrow & release stages</h3><p class="panel-sub">Money is released as stages are proven, never all at once.</p>' +
        escrowRows(f, false) +
        '<div class="ledger-total"><b class="mono">' + money(releasedAmount(f)) + " released</b><span class=\"tiny muted\">of " + money(f.total) + " · " + money(f.total - releasedAmount(f)) + " still held</span></div>" +
        '<div class="notice" style="margin-top:14px">' + icon("shield") + "<span>" + money(Math.round(f.total * BUDGET.reserve / 100)) + " is the protected harvest reserve. It sits inside the final 40% stage and is ring-fenced from day one, so a crop that is ready to harvest is never stopped for money.</span></div>" +
      "</section>" +

      '<section class="card panel"><h3>Track record</h3><p class="panel-sub">Declared by the farmer and cross-checked against past payouts.</p>' +
        '<table class="data"><thead><tr><th>Year</th><th>Crop</th><th>Area</th><th>Harvest</th></tr></thead><tbody>' + pastRows + "</tbody></table></section>" +

      '<section class="card panel"><h3>What happens if the crop fails</h3><p class="panel-sub">Early reporting is rewarded, hiding problems is punished.</p>' +
        "<ul>" +
          "<li>The farmer flags the problem with photos, and every investor is notified at once, not at harvest.</li>" +
          "<li>Satellite data and weather records check the claim before anything is released.</li>" +
          "<li>You can take back the money still in escrow, roll it into the farmer's next cycle, or claim the insurance payout.</li>" +
          "<li>Money already released for real work, like seed and labour, is never clawed back for honest weather failure.</li>" +
        "</ul>" +
        '<p class="small" style="margin-top:10px"><a href="#/trust" style="color:var(--green);font-weight:550">Read the full trust & failure policy →</a></p>' +
      "</section>" +

      '<section class="card panel"><h3>Reviews from investors</h3><div class="timeline" style="margin-top:12px">' + reviews + "</div></section>" +

    "</div>" +
    rail +
    "</div>";

  return shell("explore", content, "<strong>Explore</strong> · " + esc(f.name), f.id);
}

/* ---------- portfolio ---------- */
function renderPortfolio() {
  const harvest = nextHarvest();
  const list = state.investments.slice().reverse();

  const cards = list.map((inv) => {
    const f = farmerById(inv.farmerId);
    if (!f) return "";
    const rel = released(f);
    const pct = invPct(inv);
    const kg = invKg(inv);
    const plan = planFor(f, kg, invMode(inv), invWeeks(inv), invGroup(inv));
    const split = (state.splits || []).find(function (s) { return s.invId === inv.id; });
    const stages = STAGES.map((s, i) => {
      const cls = i < rel ? "done" : i === rel ? "current" : "";
      return '<div class="stage-node ' + cls + '"><span class="dot"></span>' + s.short + "</div>" +
        (i < 2 ? '<div class="stage-line ' + (i < rel ? "done" : "") + '"></div>' : "");
    }).join("");
    return '<div class="card inv-card">' +
      '<div class="inv-top"><div class="inv-avatar">' + initials(f.name) + "</div>" +
        "<div><h3>" + esc(f.name) + "</h3><p>" + f.emoji + " " + esc(f.crop) + " · " + esc(f.village) + "</p></div>" +
        '<div class="inv-amount"><b>' + money(inv.amount) + '</b><span>' + pct + "% share · " + kg + " kg</span></div></div>" +
      '<div class="stage-track">' + stages + "</div>" +
      crateTracker(inv, f) +
      (split ? splitTracker(split, true) : "") +
      '<div class="inv-foot"><span>' + (f.harvestIn > 0 ? "Harvest around " + fmtDay(addDays(f.harvestIn)) : "Harvest window open") + "</span>" +
        '<span class="tag ' + (rel >= 3 ? "tag-green" : "tag-wheat") + '">' + (rel >= 3 ? "Ready for delivery" : rel + " of 3 stages released") + "</span></div>" +

      '<div class="settle-box">' +
        '<div class="settle-toggle">' +
          '<button data-act="settle" data-inv="' + inv.id + '" data-mode="home" class="' + (invMode(inv) === "home" ? "on" : "") + '">' + icon("home").replace("<svg", '<svg style="width:13px;height:13px"') + " Take harvest home</button>" +
          '<button data-act="settle" data-inv="' + inv.id + '" data-mode="mandi" class="' + (invMode(inv) === "mandi" ? "on" : "") + '">' + icon("wallet").replace("<svg", '<svg style="width:13px;height:13px"') + " Mandi cash-out</button>" +
        "</div>" +
        (invMode(inv) === "home" ?
          '<div class="settle-line"><span class="small">' + plan.weekly + " kg per home each week × " + invWeeks(inv) + " weeks" + (invGroup(inv) > 1 ? " · " + invGroup(inv) + " households" : "") + "</span>" +
            '<select class="pill mini" data-weeks="' + inv.id + '">' + [4, 6, 8, 12].map((w) => '<option value="' + w + '" ' + (invWeeks(inv) === w ? "selected" : "") + ">" + w + " weeks</option>").join("") + "</select></div>" :
          '<div class="settle-line"><span class="small">All ' + kg + " kg sold at the " + esc(f.market.yard) + " rate</span></div>") +
        '<p class="tiny muted" style="margin-top:6px">' + (plan.soldKg > 0 ? plan.soldKg + " kg auto-sold at ₹" + plan.rate + "/kg → <b>" + money(plan.cash) + "</b> credited to your Mitti wallet at harvest." : "Every kilo comes home in cold crates, staggered across the weeks.") + "</p>" +
        (invGroup(inv) > 1 ? '<p class="tiny muted">Group share: ' + invGroup(inv) + " households × " + money(inv.amount / invGroup(inv)) + " · " + round1(kg / invGroup(inv)) + " kg per home. One delivery to the gate.</p>" : "") +
      "</div>" +

      '<div class="inv-foot" style="border-top:1px dashed var(--line);padding-top:10px"><span class="tiny muted">Invested ' + fmtFull(addDays(-inv.daysAgo)) + " · Mitti cost " + perKg(costPerKg(f)) + "/kg vs retail ₹" + liveRate(f).retail + "/kg</span>" +
        '<span style="display:flex;gap:8px"><a class="btn btn-outline btn-sm" href="#/farmer/' + f.id + '">Track crop</a></span></div>' +
    "</div>";
  }).join("");

  const content =
    '<div class="section-head" style="margin-top:0"><div><h2>My investments</h2><p>Every share, its stage, and where the harvest goes.</p></div><a href="#/explore">Invest in another farm →</a></div>' +
    '<div class="summary-row">' +
      '<div class="card summary-card"><span>Total invested</span><b>' + money(myInvested()) + "</b></div>" +
      '<div class="card summary-card"><span>Produce coming home</span><b>' + Math.round(myHomeKg()).toLocaleString("en-IN") + " kg</b></div>" +
      '<div class="card summary-card"><span>Mandi cash-out expected</span><b>' + money(myMandiCash()) + "</b></div>" +
      '<div class="card summary-card"><span>Next harvest</span><b>' + (harvest ? fmtDay(addDays(harvest.harvestIn)) : "—") + "</b></div>" +
    "</div>" +
    (list.length ? cards : '<div class="empty">No investments yet. <a href="#/explore" style="color:var(--green);font-weight:550">Find a farm near you</a>.</div>') +
    '<div class="card panel" style="margin-top:16px"><h3>How your money is protected</h3>' +
      '<p class="small muted" style="margin:8px 0 12px">Your investment sits in escrow, split into three stages. Each stage is released only after the farm uploads proof that passes a satellite check. If the crop fails, the <a href="#/trust">failure policy</a> decides what comes back to you.</p>' +
      '<div class="facts">' +
        '<div class="fact"><span>Stage 1 · Sowing</span><b>25% of the crop budget</b></div>' +
        '<div class="fact"><span>Stage 2 · Growth</span><b>35% of the crop budget</b></div>' +
        '<div class="fact"><span>Stage 3 · Harvest</span><b>40% of the crop budget</b></div>' +
        '<div class="fact"><span>Protected harvest reserve</span><b>10% ring-fenced inside the harvest stage</b></div>' +
        '<div class="fact"><span>Delivery & cold crates</span><b>10% of the budget, never a surprise bill</b></div>' +
        '<div class="fact"><span>Crop failure</span><b>Escrow returned, rolled over or insured</b></div>' +
      "</div>" +
    "</div>";

  return shell("portfolio", content, "<strong>My investments</strong>");
}

/* ---------- farmer console ---------- */
function voiceBadgeHTML() {
  if (!proof.voice) return "";
  return '<div class="voice-badge">' + icon("check") +
    "<span>" + t("voice_badge", { lang: (proof.voice.label || langLabel(voiceLang())) }) +
    "<em>\u201c" + esc(proof.voice.original) + "\u201d</em></span></div>";
}

function renderFarm() {
  const f = farmerById(state.portalFarmerId) || state.farmers[0];
  const p = pctFunded(f);
  const rel = released(f);
  const paid = releasedAmount(f);
  const req = pendingRequest(f);
  const complete = rel >= 3;
  const ins = insurance(f);

  const options = state.farmers.map((x) =>
    '<option value="' + x.id + '" ' + (x.id === f.id ? "selected" : "") + ">" + x.name + " · " + x.village + "</option>"
  ).join("");

  const rows = investmentsFor(f.id).map((i) =>
    '<div class="investor-row"><div class="iv">You</div><div><b>You</b><span>' + invPct(i) + "% · " + money(i.amount) + " · " + invMode(i) + "</span></div><em>" + invKg(i) + " kg</em></div>"
  ).join("") || '<p class="small muted">No investors yet. Shared farmers usually fill up within a week.</p>';

  const ledger = STAGES.map(function (s, i) {
    const done = i < rel;
    const request = requestForStage(f, i);
    const status = done ? t("status_released") : request ? (request.status === "pending" ? t("status_pending") : t("status_flagged")) : t("status_locked");
    return '<div class="ledger-row"><span class="ledger-dot ' + (done ? "done" : i === rel ? "current" : "") + '"></span>' +
      "<div><b>" + t("stage_label") + " " + (i + 1) + ": " + stageLabel(i) + " · " + s.pct + "%</b>" +
      "<span>" + money(stageAmount(f, i)) + " · " + status + "</span></div></div>";
  }).join("");

  const photoSlot = proof.photo
    ? '<div class="photo-preview"><img src="' + proof.photo + '" alt="Attached farm proof" /><span>' + t("photo_done") + "</span></div>"
    : "";

  const content =
    '<div class="section-head" style="margin-top:0"><div><h2>' + t("greeting", { name: esc(f.name.split(" ")[0]) }) + "</h2>" +
      "<p>" + t("console_sub") + "</p></div>" +
      '<select class="pill" data-portal>' + options + "</select></div>" +

    '<div class="console-grid">' +

      '<div class="detail-col">' +

        '<section class="card panel"><div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start">' +
          "<div><h3>" + f.emoji + " " + esc(f.crop) + " · " + esc(f.village) + "</h3>" +
          '<p class="panel-sub" style="margin-bottom:0">' + f.land + " acres · " + (f.sowingIn > 0 ? countdown(f.sowingIn, true) : "Crop in the ground") + " · harvest around " + fmtDay(addDays(f.harvestIn)) + "</p></div>" +
          '<span class="tag tag-green">' + icon("shieldSmall").replace("<svg", '<svg style="width:11px;height:11px"') + " " + t("verified_farmer") + "</span></div>" +
          '<div class="shares" style="margin:18px 0 6px"><div class="ring" style="--p:' + p + '"><b>' + p + "%</b></div>" +
            '<div class="fund-nums"><b class="mono">' + money(funded(f)) + "</b><span>" + t("funded_of", { total: money(f.total) }) + "</span>" +
            '<span class="mono" style="color:var(--clay)">' + (remaining(f) ? t("left_amount", { amount: money(remaining(f)) }) : t("fully_funded")) + "</span></div></div>" +
          '<div class="bar"><span style="width:' + p + '%"></span></div>' +
          priceBadge(f) +
          '<div class="health-badges" style="margin-top:10px"><span class="tag ' + (ins.status === "Active" ? "tag-green" : "tag-wheat") + '">' + icon("shieldSmall") + " " + (ins.status === "Active" ? t("insurance_on", { scheme: ins.scheme }) : t("status_flagged")) + "</span>" +
          '<span class="tag">' + icon("pin") + " " + coords(f) + "</span></div>" +
        "</section>" +

        '<section class="card panel"><h3>' + t("proof_title") + '</h3><p class="panel-sub">' + t("proof_sub") + "</p>" +
          (req ? '<div class="notice" style="margin-bottom:14px">' + icon("shield") + "<span>" + t("already_pending") + "</span></div>" : "") +
          (complete ? '<div class="notice" style="margin-bottom:14px">' + icon("check") + "<span>All three stages are verified and paid. The harvest reserve is released with stage 3.</span></div>" : "") +
          '<form data-proof-form>' +
            '<div class="field"><label for="stage">' + t("stage_label") + "</label>" +
              '<select id="stage" name="stage" disabled><option>' + stageLabel(Math.min(rel, 2)) + " · " + STAGES[Math.min(rel, 2)].pct + "%</option></select></div>" +
            '<div class="field"><label for="note">' + t("note_label") + "</label>" +
              '<textarea id="note" name="note" rows="3" placeholder="' + esc(t("note_placeholder")) + '"></textarea>' +
              '<div class="voice-row"><button type="button" class="btn btn-soft btn-sm" id="voice-btn" data-act="voice" ' + (req || complete ? "disabled" : "") + ">" + icon("sprout") + " " + t("voice_btn") + "</button>" +
              '<span class="tiny muted">' + (state.lang === "en" ? "Telugu / Hindi / Tamil → English" : "తెలుగు · हिंदी · தமிழ்") + "</span></div>" +
              '<div id="voice-slot">' + voiceBadgeHTML() + "</div></div>" +
            '<div class="field"><label for="proof-photo">' + t("choose_photo") + "</label>" +
              '<input type="file" id="proof-photo" accept="image/*" class="file-input" ' + (req || complete ? "disabled" : "") + " />" +
              '<p class="tiny muted">' + t("attach_geo") + "</p>" +
              '<div id="photo-slot">' + photoSlot + "</div></div>" +
            '<div class="checkline"><input type="checkbox" id="gps" checked /><label for="gps" style="margin:0">' + t("gps_ok") + " · " + coords(f) + "</label></div>" +
            '<button class="btn btn-primary" type="submit" ' + (req || complete ? "disabled" : "") + ">" + icon("check").replace("<svg", '<svg style="width:15px;height:15px"') + " " + t("submit_proof") + "</button>" +
          "</form>" +
        "</section>" +

        '<section class="card panel"><h3>' + t("updates_title") + '</h3><p class="panel-sub">' + t("updates_sub") + "</p>" +
          '<div class="timeline">' + f.updates.map(updateItem).join("") + "</div></section>" +

      "</div>" +

      '<div class="detail-col">' +

        '<section class="card panel"><h3>' + t("escrow_stages") + "</h3>" +
          '<p class="panel-sub">' + t("escrow_sub", { n: Math.min(rel + 1, 3), amount: money(stageAmount(f, Math.min(rel, 2))) }) + "</p>" +
          escrowRows(f, true) +
          '<div class="ledger-total"><b class="mono">' + money(paid) + " " + t("released_so_far") + '</b><span class="tiny muted">' + money(f.total - paid) + " " + t("still_in_escrow") + "</span></div>" +
          '<div class="notice" style="margin-top:14px">' + icon("shield") + "<span>" + t("escrow_note") + "</span></div>" +
        "</section>" +

        '<section class="card panel"><h3>' + t("escrow_ledger") + '</h3><p class="panel-sub">' + t("escrow_ledger_sub") + "</p>" +
          '<div class="escrow-ledger">' + ledger + "</div>" +
        "</section>" +

        '<section class="card panel"><h3>' + t("your_investors") + '</h3><p class="panel-sub">' + t("your_investors_sub", { n: investors(f), kg: (investors(f) * 1000).toLocaleString("en-IN") }) + "</p>" + rows + "</section>" +

        '<section class="card panel"><h3>' + t("money_title") + "</h3>" +
          '<div class="facts">' +
            '<div class="fact"><span>' + t("released_so_far") + "</span><b>" + money(paid) + "</b></div>" +
            '<div class="fact"><span>' + t("still_in_escrow") + "</span><b>" + money(f.total - paid) + "</b></div>" +
            '<div class="fact"><span>' + t("reserve") + "</span><b>" + money(Math.round(f.total * BUDGET.reserve / 100)) + "</b></div>" +
            '<div class="fact"><span>' + t("delivery") + "</span><b>" + money(Math.round(f.total * BUDGET.logistics / 100)) + "</b></div>" +
            '<div class="fact"><span>' + t("mandi_rate") + "</span><b>₹" + liveRate(f).low + "–₹" + liveRate(f).high + " / kg</b></div>" +
            '<div class="fact"><span>' + t("view_as_investor") + '</span><b><a href="#/farmer/' + f.id + '" style="color:var(--green)">' + esc(f.name.split(" ")[0]) + " →</a></b></div>" +
          "</div>" +
        "</section>" +

      "</div>" +
    "</div>";

  return shell("farm", content, "<strong>" + t("nav_farm") + "</strong> · " + esc(f.name), f.id);
}


/* ---------- trust ---------- */
function renderTrust() {
  const content =
    '<section class="trust-hero">' +
      '<div class="hero" style="min-height:230px"><img src="images/harvest-hands.jpg" alt="A farmer holding freshly harvested tomatoes" />' +
        '<div class="hero-copy" style="padding:26px 28px"><span class="eyebrow">Trust is the product</span>' +
        '<h1 style="font-size:1.7rem">Proof before money.</h1>' +
        "<p>Every farm is verified, every budget is checked against local prices, and every rupee moves only after the crop proves it. If something goes wrong, there is a written policy and a way to claim it.</p></div></div>" +
    "</section>" +

    '<div class="policy-grid">' +
      '<section class="card policy"><h3><span class="ic">' + icon("shield") + "</span>Verified farmers</h3>" +
        "<p>A village-level officer visits the farm and checks the land records and a fresh soil test report. Only then does a farmer get the verified badge, and a farm page that investors can fund.</p>" +
        "<ul><li>Land records checked in person</li><li>Fresh NABL soil test, not older than 90 days</li><li>Badge removed for fraud or neglect</li></ul></section>" +

      '<section class="card policy"><h3><span class="ic">' + icon("wallet") + "</span>Staged escrow</h3>" +
        "<p>Your money is never sent in one lump. It is split 25% at sowing, 35% at growth and 40% at harvest, and each stage opens only after proof is uploaded and a satellite check passes.</p>" +
        "<ul><li>25% released at sowing</li><li>35% released after healthy growth</li><li>40% released at harvest and delivery</li></ul></section>" +

      '<section class="card policy"><h3><span class="ic">' + icon("leaf") + "</span>Protected harvest reserve</h3>" +
        "<p>10% of every crop budget is ring-fenced from the first investment and sits inside the final stage. A crop that is ready to harvest is never stopped for money, and a shortfall can be bridged from the platform reserve.</p>" +
        "<ul><li>Reserve locked from day one</li><li>Reserve bridge for the final stretch</li><li>Never stop a ready crop</li></ul></section>" +

      '<section class="card policy"><h3><span class="ic">' + icon("pin") + "</span>Hyperlocal, by design</h3>" +
        "<p>We only show farmers within 60 km, so visits are possible, produce travels a short distance, and neighbours can hold each other to account.</p>" +
        "<ul><li>60 km search limit</li><li>Buyers can visit the farm</li><li>Delivery to your home, not a warehouse</li></ul></section>" +

      '<section class="card policy"><h3><span class="ic">' + icon("compass") + "</span>Live local price check</h3>" +
        "<p>Each farm card carries today's mandi and Rythu Bazar rate for its crop, plus the Mitti cost per kg. The farmer's budget per acre is compared with the Telangana cost-of-cultivation benchmark, and a budget more than 8% above it is flagged before stage one releases.</p>" +
        "<ul><li>Mandi, retail and Mitti cost per kg side by side</li><li>Budget per acre vs local benchmark</li><li>Flagged budgets must be itemised</li></ul></section>" +

      '<section class="card policy"><h3><span class="ic">' + icon("truck") + "</span>Delivery or cash</h3>" +
        "<p>At checkout you choose how the harvest settles. Take it home in staggered weekly cold crates, or let Mitti sell your share at the local mandi rate and credit the cash to your wallet. You can change the choice any time before harvest.</p>" +
        "<ul><li>8 weekly crates instead of one 320 kg dump</li><li>Auto-sell the remainder at the mandi rate</li><li>Switch between home and cash any time</li></ul></section>" +
    "</div>" +

    '<div class="section-head"><div><h2>Small shares that close farms</h2><p>Two ways to finish a crop before the sowing window shuts.</p></div></div>' +
    '<div class="policy-grid">' +
      '<section class="card policy"><h3><span class="ic">' + icon("check") + "</span>Micro-slices near 100%</h3>" +
        "<p>A 10% share is the standard unit while a farm is below 90% funded. Once it enters the almost-funded zone, the app switches to the exact remaining amount, so a ₹2,400 gap on Ramesh's farm can be closed instead of asking for another ₹12,000.</p>" +
        "<ul><li>10% shares below 90% funded</li><li>Exact gap slice from 90% upward</li><li>The farm can always reach 100%</li></ul></section>" +
      '<section class="card policy"><h3><span class="ic">' + icon("home") + "</span>Apartment group shares</h3>" +
        "<p>Neighbours can pool money for one 10% share. Ten households pay ₹1,200 each, the share is held jointly, and a single cold crate is delivered to the gate with each home's portion labelled.</p>" +
        "<ul><li>Split any share across up to 10 homes</li><li>Per-household cost and kilos shown</li><li>One delivery, one invoice</li></ul></section>" +
    "</div>" +

    '<div class="section-head"><div><h2>If the crop fails</h2><p>The same story for the investor and the farmer.</p></div></div>' +
    '<div class="policy-grid">' +
      '<section class="card policy"><h3>For the investor</h3>' +
        "<p>If trouble hits, the farmer reports it with photos and you are notified immediately, not at harvest. The claim is checked with satellite imagery and weather records before any decision.</p>" +
        "<ul><li>Confirmed loss: take back the escrow money, roll it into the next cycle, or claim insurance</li><li>Partial loss: you simply receive a smaller share of the harvest, shown in the app</li><li>Honest failure is not charged against the farmer</li></ul></section>" +
      '<section class="card policy"><h3>For the farmer</h3>' +
        "<p>Early reporting protects you. Money already spent on real work, like seed and labour, does not have to be repaid for weather or pest failure. The reserve or insurance covers that gap.</p>" +
        "<ul><li>Badge stays for honest failure</li><li>Can start a new cycle with the same investors</li><li>Fake proof, hidden problems or disappearing removes the badge and blocks the platform</li></ul></section>" +
    "</div>" +

    '<div class="section-head"><div><h2>The rules the demo follows</h2></div></div>' +
    '<div class="card policy" style="margin-bottom:16px"><ul>' +
      "<li>One 10% share funds 10% of a crop, and gives 10% of that crop at harvest. Your percentage of funding is your percentage of the harvest.</li>" +
      "<li>A farm at 90% or more shows an exact gap slice, so the last few thousand rupees can always be raised. Below 90%, the 10% share stays the unit.</li>" +
      "<li>Escrow releases are sequential. Stage two cannot open while stage one is locked, and every release appears in the escrow ticker.</li>" +
      "<li>Each crop budget shows 80% farm inputs and fee, 10% delivery and cold crates, and 10% locked harvest reserve.</li>" +
      "<li>Every stage needs a photo with a location, and the satellite check result is shown on the farm page.</li>" +
      "<li>Harvest settles either as staggered home crates or as a mandi cash-out at the shown local rate. There is no third, hidden route.</li>" +
    "</ul></div>" +

    '<div class="notice">' + icon("shield") + "<span>This is a hackathon prototype. Escrow, satellite checks, mandi feeds, insurance and payments use sample data and clear labels, so the flow can be judged without live money moving.</span></div>";

  return shell("trust", content, "<strong>Trust & policy</strong>");
}

/* ---------- harvest & crate tracker ---------- */
function crateSchedule(f, plan) {
  let out = "";
  for (let w = 0; w < Math.min(4, plan.weeks); w++) {
    out += '<span class="crate-chip"><b>Crate ' + (w + 1) + "</b>" + fmtDay(addDays(f.harvestIn + w * 7)) + " · " + plan.weekly + " kg</span>";
  }
  if (plan.weeks > 4) out += '<span class="crate-chip ghost">+' + (plan.weeks - 4) + " more weekly crates</span>";
  return out;
}

function crateTracker(inv, f) {
  const rel = released(f);
  const plan = planFor(f, invKg(inv), invMode(inv), invWeeks(inv), invGroup(inv));
  const latest = f.updates[0];
  const steps = [
    { label: "In the ground", note: "Sowing", done: rel >= 1 },
    { label: "Growing", note: "Growth", done: rel >= 2 },
    { label: "Harvested", note: fmtDay(addDays(f.harvestIn)), done: rel >= 3 },
    {
      label: invMode(inv) === "home" ? "At your door" : "Cash in wallet",
      note: invMode(inv) === "home" ? invWeeks(inv) + " crates" : money(plan.cash),
      done: rel >= 3
    }
  ];
  return '<div class="crate-box">' +
    '<div class="crate-head"><b>Live harvest & crate tracker</b>' +
      '<span class="tag ' + (rel >= 3 ? "tag-green" : "tag-wheat") + '">' +
      (rel >= 3 ? "At the cold store" : "Stage " + Math.min(rel + 1, 3) + " of 3") + "</span></div>" +
    '<div class="crate-steps">' + steps.map(function (s, i) {
      return '<div class="crate-step ' + (s.done ? "done" : "") + '"><span class="cs-dot">' + (s.done ? icon("check").replace("<svg", '<svg style="width:10px;height:10px"') : (i + 1)) + "</span>" +
        "<b>" + s.label + "</b><span>" + s.note + "</span></div>";
    }).join("") + "</div>" +
    (latest ? '<p class="tiny muted crate-update">' + icon("leaf") + "<span>Latest from the farm: <b>" + esc(latest.stage) + "</b> · " + esc(latest.note) + "</span></p>" : "") +
    (invMode(inv) === "home"
      ? '<div class="crate-chips">' + crateSchedule(f, plan) + "</div>"
      :       '<p class="tiny muted">' + money(plan.cash) + " lands in your Mitti wallet on " + fmtDay(addDays(f.harvestIn)) + ".</p>") +
  "</div>";
}

/* ---------- soil report ---------- */
function soilReportText(f) {
  const s = f.soil;
  return [
    "Mitti · land & soil health report",
    "Farm: " + f.name + " · " + f.village + " · " + f.distance + " km",
    "Area: " + f.land + " acres · Soil type: " + s.type,
    "GPS: " + geoOf(f)[0].toFixed(4) + ", " + geoOf(f)[1].toFixed(4),
    "",
    "pH: " + s.ph,
    "Nitrogen: " + s.n,
    "Phosphorus: " + s.p,
    "Potassium: " + s.k,
    "Organic carbon: " + s.oc,
    "",
    "Lab: " + s.lab,
    "Sampled: " + s.tested,
    "Land records verified by the village-level officer.",
    "Crop insurance: " + insurance(f).status + " · " + insurance(f).scheme,
    "",
    "Demo document generated by the Mitti prototype."
  ].join("\n");
}

function openSoilModal(id) {
  const f = farmerById(id);
  if (!f) return;
  const s = f.soil;
  const root = document.getElementById("modal-root");
  root.innerHTML = '<div class="modal-backdrop" data-close><div class="modal" role="dialog" aria-modal="true" aria-label="Soil health report">' +
    '<div class="modal-head"><div><h2>Land & soil health report</h2><p class="modal-sub" style="margin-bottom:0">' + esc(f.name) + " · " + esc(f.village) + "</p></div>" +
    '<button class="modal-close" data-close aria-label="Close">×</button></div>' +
    '<div class="invest-summary" style="margin-top:16px">' +
      "<div><span>Soil type</span><b>" + esc(s.type) + "</b></div>" +
      "<div><span>pH</span><b>" + esc(s.ph) + "</b></div>" +
      "<div><span>Nitrogen</span><b>" + esc(s.n) + "</b></div>" +
      "<div><span>Phosphorus</span><b>" + esc(s.p) + "</b></div>" +
      "<div><span>Potassium</span><b>" + esc(s.k) + "</b></div>" +
      "<div><span>Organic carbon</span><b>" + esc(s.oc) + "</b></div>" +
      "<div><span>Lab</span><b>" + esc(s.lab) + "</b></div>" +
      "<div><span>Sampled</span><b>" + esc(s.tested) + "</b></div>" +
      "<div><span>Land records</span><b>Verified by village officer</b></div>" +
      "<div><span>Crop insurance</span><b>" + insurance(f).status + " · " + insurance(f).scheme + "</b></div>" +
    "</div>" +
    '<div class="escrow-note">' + icon("shield") + "<span>A fresh sample is collected with the officer present. A report older than 90 days blocks the verified badge.</span></div>" +
    '<div class="modal-actions"><button class="btn btn-outline" data-close>Close</button>' +
    '<button class="btn btn-primary" data-act="download-soil" data-id="' + f.id + '">Download report</button></div>' +
  "</div></div>";
}

/* Farm-specific trust drawer: turns the trust-page rules into live proof for one farm. */
function openTrustDrawer(id) {
  const f = farmerById(id);
  if (!f) return;
  const s = f.soil;
  const days = parseInt(s.tested, 10) || 0;
  const testedOn = fmtFull(addDays(-days));
  const ph = parseFloat(s.ph);
  const phOk = ph >= 6 && ph <= 7.5;
  const b = budgetCheck(f);
  const top = Math.max(b.perAcre, f.benchmarkPerAcre) * 1.18;
  const ins = insurance(f);
  const root = document.getElementById("modal-root");
  root.innerHTML = '<div class="drawer-backdrop" data-close>' +
    '<aside class="drawer" role="dialog" aria-modal="true" aria-label="Soil and land proof">' +
      '<div class="drawer-head"><div><span class="eyebrow">Live proof · trust & policy</span>' +
        '<h2>Soil & land proof</h2><p class="modal-sub" style="margin-bottom:0">' + f.emoji + " " + esc(f.name) + " · " + esc(f.village) + " · " + f.distance + " km</p></div>" +
        '<button class="modal-close" data-close aria-label="Close">×</button></div>' +

      '<div class="stamp"><span class="stamp-ic">' + icon("shieldSmall") + '</span><div><b>Village officer verified</b>' +
        '<span>Land records and NABL sample checked in person · ' + esc(f.village) + " · " + testedOn + "</span></div></div>" +

      '<div class="proof-stats">' +
        '<div class="proof-stat"><span>pH health score</span><b>' + esc(s.ph) + "</b><em>" + (phOk ? "Healthy band 6.0–7.5" : "Outside the healthy band") + "</em></div>" +
        '<div class="proof-stat"><span>NABL tested</span><b>' + days + "d</b><em>" + (days <= 90 ? "Within 90-day rule" : "Sample overdue") + "</em></div>" +
        '<div class="proof-stat"><span>Organic carbon</span><b>' + esc(s.oc) + "</b><em>" + esc(s.type) + "</em></div>" +
      "</div>" +

      '<div class="bench-card ' + (b.ok ? "ok" : "flag") + '">' +
        '<div class="bench-head"><span class="eyebrow">Telangana cost of cultivation</span>' +
          '<span class="tag ' + (b.ok ? "tag-green" : "tag-clay") + '">' + (b.ok ? "Within " + Math.abs(b.diff) + "% local benchmark ✅" : Math.abs(b.diff) + "% above benchmark") + "</span></div>" +
        '<div class="bench-val"><b class="mono">₹' + b.perAcre.toLocaleString("en-IN") + '</b><span>per acre vs ₹' + f.benchmarkPerAcre.toLocaleString("en-IN") + " local benchmark</span></div>" +
        '<div class="bench-bar"><i style="width:' + Math.round((b.perAcre / top) * 100) + '%"></i><em style="left:' + Math.round((f.benchmarkPerAcre / top) * 100) + '%" title="Local benchmark"></em></div>' +
        '<div class="bench-scale"><span>0</span><span>benchmark</span><span>₹' + Math.round(top).toLocaleString("en-IN") + " / acre</span></div>" +
        '<p class="tiny muted" style="margin-top:8px">' + (b.ok
          ? "Inside the 8% allowance for this crop and district. Inputs are itemised line by line on the farm page."
          : "Above the local benchmark, so stage 1 stays locked until the farmer itemises inputs.") + "</p></div>" +

      '<ul class="proof-list">' +
        '<li>' + icon("leaf") + "<div><b>NABL soil test · " + esc(s.lab) + "</b>Sample taken " + testedOn + " (" + days + " days ago) and uploaded before the farm went live.</div></li>" +
        '<li>' + icon("check") + "<div><b>Laboratory panel</b>pH " + esc(s.ph) + " · N " + esc(s.n) + " · P " + esc(s.p) + " · K " + esc(s.k) + " · organic carbon " + esc(s.oc) + ".</div></li>" +
        '<li>' + icon("pin") + "<div><b>GPS pin " + coords(f) + "</b>Captured on the officer's phone in " + esc(f.village) + "; every farmer photo carries the same tag.</div></li>" +
        '<li>' + icon("shield") + "<div><b>Crop insurance · " + esc(ins.status) + "</b>" + esc(ins.scheme) + " cover at " + ins.cover + "% of the input cost for this farm.</div></li>" +
      "</ul>" +

      '<div class="drawer-actions"><button class="btn btn-primary" data-act="download-soil" data-id="' + f.id + '">Download proof</button>' +
        '<button class="btn btn-outline" data-act="soil-report" data-id="' + f.id + '">Full lab report</button>' +
        '<button class="btn btn-outline" data-close>Close</button></div>' +
    "</aside></div>";
}

function downloadSoilReport(id) {
  const f = farmerById(id);
  if (!f) return;
  const blob = new Blob([soilReportText(f)], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "mitti-soil-report-" + f.id + ".txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  toast("Soil report downloaded for " + f.name.split(" ")[0]);
}

/* ---------- photo downscale ---------- */
function readPhoto(file, cb) {
  const reader = new FileReader();
  reader.onload = function () {
    const img = new Image();
    img.onload = function () {
      try {
        const max = 420;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale) || max;
        c.height = Math.round(img.height * scale) || max;
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        cb(c.toDataURL("image/jpeg", 0.6));
      } catch (err) { cb(null); }
    };
    img.onerror = function () { cb(null); };
    img.src = reader.result;
  };
  reader.onerror = function () { cb(null); };
  reader.readAsDataURL(file);
}

/* ---------- split approval tracker ---------- */
function splitShare(split) {
  const inv = state.investments.find(function (i) { return i.id === split.invId; });
  const amount = inv ? inv.amount : split.amount || 0;
  return Math.round(amount / (split.members.length + 1));
}

function splitTracker(split, compact) {
  const f = farmerById(split.farmerId);
  if (!f) return "";
  const share = splitShare(split);
  const total = share * (split.members.length + 1);
  const accepted = split.members.filter(function (m) { return m.status === "accepted"; }).length;
  const allIn = split.members.length > 0 && accepted === split.members.length;
  const pct = Math.round((accepted / Math.max(1, split.members.length)) * 100);
  return '<div class="split-track' + (compact ? " compact" : "") + '">' +
    '<div class="st-head"><div><b>Split approval tracker</b><span>' + f.emoji + " " + esc(f.name) + " · " + esc(f.crop) + " · " + esc(split.when) + "</span></div>" +
      '<span class="tag ' + (allIn ? "tag-green" : "tag-wheat") + '">' + (allIn ? "Locked · " + accepted + "/" + split.members.length + " accepted" : accepted + " of " + split.members.length + " accepted") + "</span></div>" +
    '<div class="bar st-bar"><span style="width:' + pct + '%"></span></div>' +
    '<div class="st-rows">' + split.members.map(function (m) {
      const ok = m.status === "accepted";
      return '<div class="st-row"><span class="st-av">' + initials(m.name) + "</span>" +
        "<div><b>" + esc(m.name) + '</b><em class="mono">' + m.id + "</em></div>" +
        '<i class="mono">' + money(share) + "</i>" +
        '<span class="st-state ' + (ok ? "ok" : "wait") + '">' + (ok ? icon("check") + " Accepted" : "Pending") + "</span></div>";
    }).join("") + "</div>" +
    '<div class="st-foot"><span class="tiny muted">' + (allIn
      ? money(total) + " moved into the escrow ledger · one cold crate to the gate"
      : "You + " + split.members.length + " neighbours · " + money(total) + " locks into escrow when everyone accepts") + "</span>" +
      (allIn
        ? '<button type="button" class="btn btn-outline btn-sm" data-act="replay-split" data-split="' + split.id + '">Replay demo</button>'
        : '<button type="button" class="st-switch" data-act="accept-all" data-split="' + split.id + '"><i></i>Simulate all accept</button>') +
    "</div></div>";
}

function acceptAllSplit(id) {
  const s = (state.splits || []).find(function (x) { return x.id === id; });
  if (!s) return;
  const f = farmerById(s.farmerId);
  const share = splitShare(s);
  const total = share * (s.members.length + 1);
  s.members.forEach(function (m) { m.status = "accepted"; });
  s.locked = true;
  markDemo("split");
  if (f) {
    state.chat.push({
      id: "m-" + Date.now(), author: "Mitti Escrow", authorId: "SYSTEM", own: false, when: "Just now",
      text: "Split locked — " + s.members.length + " neighbours accepted " + money(share) + " each. " + money(total) + " moved into the escrow ledger for " + f.name + "'s " + f.crop.toLowerCase() + ".",
      farmerId: f.id
    });
  }
  save();
  toast("All neighbours accepted · " + money(total) + " moved into the escrow ledger");
  render();
}

function replaySplit(id) {
  const s = (state.splits || []).find(function (x) { return x.id === id; });
  if (!s) return;
  s.members.forEach(function (m) { m.status = "pending"; });
  s.locked = false;
  save();
  toast("Demo reset · approvals are pending again");
  render();
}

/* ---------- community hub ---------- */
function farmShareCard(f) {
  const u = unitInfo(f);
  return '<a class="share-card" href="#/farmer/' + f.id + '">' +
    '<div class="share-crop">' + f.emoji + "</div>" +
    "<div><b>" + esc(f.name) + "</b><span>" + esc(f.crop) + " · " + esc(f.village) + " · " + f.distance + " km</span>" +
    '<span class="tiny muted">' + pctFunded(f) + "% funded · " + (u.mode === "gap" ? u.label : "10% share") + " · " + money(u.amount) + "</span></div>" +
    '<span class="share-go">View →</span></a>';
}

function chatBubble(m) {
  const f = m.farmerId ? farmerById(m.farmerId) : null;
  return '<div class="chat-msg ' + (m.own ? "own" : "") + '">' +
    '<div class="chat-av">' + initials(m.author) + "</div>" +
    '<div class="chat-body"><div class="chat-meta"><b>' + esc(m.author) + "</b><span>" + esc(m.authorId) + " · " + esc(m.when) + "</span></div>" +
    (m.text ? "<p>" + esc(m.text) + "</p>" : "") +
    (f ? farmShareCard(f) : "") +
    "</div></div>";
}

function renderCommunity() {
  const me = state.investor;
  const members = state.community || [];
  const chat = state.chat || [];
  const shared = chat.filter(function (m) { return m.farmerId; }).length;
  const splits = (state.splits || []).filter(function (s) { return farmerById(s.farmerId); });
  const splitHTML = splits.length
    ? splits.map(function (s) { return splitTracker(s); }).join("")
    : '<div class="empty" style="padding:28px 10px">No split in progress. Open a farm, choose “Split with community / neighbours”, pick people and their approval tracker appears here.</div>';
  const splitDone = splits.filter(function (s) { return s.members.every(function (m) { return m.status === "accepted"; }); }).length;

  const memberRows = members.map(function (m) {
    return '<div class="member-row" data-name="' + esc(m.name) + '" data-id="' + m.id + '"><div class="member-av">' + initials(m.name) + "</div>" +
      "<div><b>" + esc(m.name) + '</b><span class="mono">' + m.id + " · Flat " + esc(m.flat) + "</span></div>" +
      '<button class="btn btn-outline btn-sm" data-act="invite" data-id="' + m.id + '">Invite</button></div>';
  }).join("");

  const quickShare = state.farmers.slice(0, 2).map(function (f) {
    return '<button class="btn btn-soft btn-sm" data-act="share-farm" data-id="' + f.id + '">' + f.emoji + " " + esc(f.name.split(" ")[0]) + "</button>";
  }).join("");

  const content =
    '<div class="section-head" style="margin-top:0"><div><h2>Community hub</h2>' +
      "<p>Your building circle: one investor ID, one group thread, and farm cards you can share in a tap.</p></div></div>" +

    '<div class="community-grid">' +
      '<section class="card panel id-card"><div class="id-top"><div class="id-av">' + initials(me.name) + "</div>" +
        "<div><h3>" + esc(me.name) + "</h3><p class=\"tiny muted\">Bhuvanagiri · within 60 km</p>" +
        '<span class="id-pill mono">' + me.id + "</span></div>" +
        '<button class="btn btn-outline btn-sm" data-act="copy-id">Copy ID</button></div>' +
        '<div class="facts" style="margin-top:16px">' +
          '<div class="fact"><span>Neighbours in circle</span><b>' + members.length + "</b></div>" +
          '<div class="fact"><span>Farm cards shared</span><b>' + shared + "</b></div>" +
          '<div class="fact"><span>Your flat</span><b>' + esc(me.flat) + "</b></div>" +
          '<div class="fact"><span>Group buys</span><b>' + state.investments.filter(function (i) { return invGroup(i) > 1; }).length + "</b></div>" +
        "</div>" +
        '<p class="tiny muted" style="margin-top:12px">Share your ID with a neighbour so they can find you by name or ID in the community list.</p>' +
        '<a class="btn btn-soft btn-sm" href="#/explore" style="margin-top:12px">Start a group buy →</a>' +
      "</section>" +

      '<section class="card panel"><h3>Your circle</h3><p class="panel-sub">' + members.length + " verified households in Bhuvanagiri. Pool a share and one cold crate comes to the gate.</p>" +
        '<div class="search" style="margin-bottom:8px">' + icon("search") + '<input id="member-search" placeholder="Find a neighbour by name or investor ID" autocomplete="off" /></div>' +
        '<div class="member-list">' + memberRows + "</div></section>" +
    "</div>" +

    '<section class="card panel split-panel"><div class="panel-head"><div><h3>Group shares & approvals</h3>' +
      '<p class="panel-sub" style="margin-bottom:0">Each neighbour you picked, their exact rupee share, and the moment the group money locks into the escrow ledger.</p></div>' +
      '<span class="tag ' + (splitDone ? "tag-green" : "tag-wheat") + '">' + (splits.length ? splitDone + " of " + splits.length + " locked" : "No split yet") + "</span></div>" +
      splitHTML + "</section>" +

    '<section class="card panel chat-panel"><div class="panel-head"><div><h3>Building group thread</h3>' +
      '<p class="panel-sub" style="margin-bottom:0">Connect by name or investor ID. Share a farm card and everyone sees the same escrow stages.</p></div>' +
      '<span class="tag tag-green">' + chat.length + " messages</span></div>" +
      '<div class="chat-thread">' + chat.map(chatBubble).join("") + "</div>" +
      '<form class="chat-form" data-chat-form><input id="chat-input" placeholder="Message your neighbours…" autocomplete="off" />' +
        '<button class="btn btn-primary" type="submit">Send</button></form>' +
      '<div class="quick-share"><span class="tiny muted">Share a farm card:</span>' + quickShare + "</div>" +
    "</section>";

  return shell("community", content, "<strong>Community</strong> · " + me.id);
}

/* ---------- admin verification ---------- */
function requestPhoto(r, f) {
  if (r.photo) return '<div class="req-photo"><img src="' + r.photo + '" alt="Farmer proof" /><span>' + icon("pin") + " " + esc(r.gps) + "</span></div>";
  return '<div class="req-photo placeholder" style="--a:#244d3a"><span class="req-emoji">' + (f ? f.emoji : "🌱") + "</span>" +
    '<span class="req-geo">' + icon("pin") + " " + esc(r.gps) + " · geotagged photo</span></div>";
}

function requestCard(r) {
  const f = farmerById(r.farmerId);
  if (!f) return "";
  return '<div class="card req-card">' +
    '<div class="req-top"><div class="req-who"><div class="req-av">' + initials(f.name) + "</div>" +
      "<div><h3>" + esc(f.name) + " · " + esc(f.village) + "</h3>" +
      '<p class="tiny muted">' + STAGES[r.stageIndex].label + " · " + money(stageAmount(f, r.stageIndex)) + " tranche · " + esc(r.when) + "</p></div></div>" +
      '<span class="tag tag-wheat">Awaiting verification</span></div>' +
    '<div class="req-body">' + requestPhoto(r, f) +
      '<div class="req-note">' +
        (r.lang ? '<span class="tag tag-green">' + icon("leaf") + " Translated from " + esc(r.lang) + " via Mitti Voice AI</span>" : '<span class="tag">Typed note</span>') +
        "<p>" + esc(r.note) + "</p>" +
        (r.original ? '<p class="tiny muted req-original">“' + esc(r.original) + '”</p>' : "") +
        '<div class="req-checks">' +
          '<span class="check-ok">' + icon("check") + " Satellite check · " + esc(r.satellite) + "</span>" +
          '<span class="' + (r.weather === "Passed" ? "check-ok" : "check-warn") + '">' + icon("drop") + " Weather check · " + esc(r.weather) + "</span>" +
          '<span class="' + (insurance(f).status === "Active" ? "check-ok" : "check-warn") + '">' + icon("shield") + " Insurance · " + insurance(f).status + "</span>" +
        "</div>" +
        '<div class="req-actions"><button class="btn btn-primary btn-sm" data-act="approve" data-req="' + r.id + '">Approve & release tranche</button>' +
        '<button class="btn btn-outline btn-sm" data-act="flag" data-req="' + r.id + '">Flag / crop insurance review</button></div>' +
      "</div>" +
    "</div>" +
  "</div>";
}

function renderAdmin() {
  const all = state.requests || [];
  const pending = all.filter(function (r) { return r.status === "pending"; });
  const decided = all.filter(function (r) { return r.status !== "pending"; });
  const releasedTotal = state.farmers.reduce(function (s, f) { return s + releasedAmount(f); }, 0);
  const flagged = all.filter(function (r) { return r.status === "flagged"; }).length;

  const history = decided.map(function (r) {
    const f = farmerById(r.farmerId);
    if (!f) return "";
    return '<div class="decision-row"><div><b>' + esc(f.name) + " · " + STAGES[r.stageIndex].label + "</b>" +
      '<span class="tiny muted">' + money(stageAmount(f, r.stageIndex)) + " · " + esc(r.when) + "</span></div>" +
      '<span class="tag ' + (r.status === "approved" ? "tag-green" : "tag-clay") + '">' + (r.status === "approved" ? "Released" : "Flagged · insurance review") + "</span></div>";
  }).join("");

  const content =
    '<div class="section-head" style="margin-top:0"><div><h2>Mitti verification queue</h2>' +
      "<p>One screen between the farmer's proof and the money. Every release updates the escrow ledger for everyone.</p></div>" +
      '<span class="tag tag-green">Satellite feed connected</span></div>' +

    '<div class="summary-row">' +
      '<div class="card summary-card"><span>Proofs waiting</span><b>' + pending.length + "</b></div>" +
      '<div class="card summary-card"><span>Released across farms</span><b>' + money(releasedTotal) + "</b></div>" +
      '<div class="card summary-card"><span>Flagged for review</span><b>' + flagged + "</b></div>" +
    "</div>" +

    (pending.length
      ? '<div class="req-list">' + pending.map(requestCard).join("") + "</div>"
      : '<div class="card panel" style="margin-bottom:16px"><div class="empty" style="padding:26px 10px">Queue is clear. Submit a proof from the farmer console and it appears here for verification.</div></div>') +

    '<div class="section-head"><div><h2>Language controls</h2><p>The language switcher in the top bar changes every page: investor, farmer and admin.</p></div>' +
      '<span class="tag ' + (state.langLocked ? "tag-clay" : "tag-green") + '">' + (state.langLocked ? "Disabled" : "Enabled") + "</span></div>" +
    '<div class="card panel lang-panel">' +
      '<div class="lang-panel-row"><div><b>Language option for visitors</b>' +
        '<span class="tiny muted">Currently set to ' + esc(langLabel(state.lang)) + " · applies to the whole site, not just the farmer console</span></div>" +
        '<button class="btn ' + (state.langLocked ? "btn-primary" : "btn-outline") + ' btn-sm" data-act="toggle-lang-lock">' +
        (state.langLocked ? "Enable language option" : "Disable language option") + "</button></div>" +
      '<p class="tiny muted" style="margin-top:10px">' + (state.langLocked
        ? "The language option is off. The top-bar buttons no longer switch the site and everything is shown in English. Only the admin can turn it back on."
        : "Turning this off locks the site in English for visitors. Investors, farmers and guests then see one language until an admin enables it again.") + "</p>" +
    "</div>" +

    '<div class="section-head"><div><h2>Recent decisions</h2><p>Approved tranches show up in the escrow ticker immediately.</p></div></div>' +
    '<div class="card panel">' + (history || '<p class="small muted">No decisions yet in this demo session.</p>') + "</div>" +

    '<div class="notice" style="margin-top:16px">' + icon("shield") +
      "<span>Approving a tranche moves the money in the ledger for every investor watching that farm. Flagging holds the tranche and opens a crop-insurance review without touching earlier releases.</span></div>";

  return shell("admin", content, "<strong>Admin</strong> · Mitti verification");
}


/* ---------- invest modal ---------- */
function openInvestModal(farmerId, group) {
  const f = farmerById(farmerId);
  if (!f) return;
  draft = {
    farmerId: farmerId, qty: 1, mode: "home", weeks: 8,
    members: group ? (state.community || []).slice(0, 9).map(function (m) { return m.id; }) : [],
    picker: !!group
  };
  renderInvestModal();
}

function memberPicker(fig) {
  const list = state.community || [];
  const per = fig.amount / groupCount();
  return '<div class="member-picker">' + list.map(function (m) {
    const on = draft.members.indexOf(m.id) !== -1;
    return '<label class="member-pick"><input type="checkbox" data-member="' + m.id + '" ' + (on ? "checked" : "") + " />" +
      "<span><b>" + esc(m.name) + '</b><em class="mono">' + m.id + " · " + esc(m.flat) + "</em></span>" +
      "<i>" + money(per) + "</i></label>";
  }).join("") + '<p class="tiny muted" style="margin-top:8px">Each selected neighbour gets an invite and a split payment link. One cold crate is delivered to the gate.</p></div>';
}

function draftMax(f) {
  const left = remaining(f);
  return Math.max(1, Math.floor(left / shareAmount(f)));
}

function draftFigures(f) {
  const u = unitInfo(f);
  const maxQty = u.mode === "gap" ? 1 : draftMax(f);
  draft.qty = Math.max(1, Math.min(draft.qty, maxQty));
  const amount = u.mode === "gap" ? remaining(f) : Math.min(remaining(f), shareAmount(f) * draft.qty);
  const pct = u.mode === "gap" ? round1((remaining(f) / f.total) * 100) : draft.qty * 10;
  const kg = Math.round((f.yieldKg * pct) / 100);
  return { u: u, maxQty: maxQty, amount: amount, pct: pct, kg: kg, plan: planFor(f, kg, draft.mode, draft.weeks, groupCount()) };
}

function renderInvestModal() {
  const f = farmerById(draft.farmerId);
  if (!f) return;
  const fig = draftFigures(f);
  const u = fig.u;
  const plan = fig.plan;
  const sharePct = fig.pct;

  const root = document.getElementById("modal-root");
  root.innerHTML = '<div class="modal-backdrop" data-close>' +
    '<div class="modal" role="dialog" aria-modal="true" aria-label="Invest in a farm">' +
      '<div class="modal-head"><div><h2>Fund ' + esc(f.name.split(" ")[0]) + "'s " + esc(f.crop.toLowerCase()) + "</h2>" +
      '<p class="modal-sub" style="margin-bottom:0">' + esc(f.village) + " · " + f.distance + " km · " + (f.sowingIn > 0 ? countdown(f.sowingIn, true) : "crop in the ground") + "</p></div>" +
      '<button class="modal-close" data-close aria-label="Close">×</button></div>' +

      (u.mode === "gap" ?
        '<div class="gap-callout" style="margin-top:16px">' + icon("check") + "<span><b>" + u.label + " · " + money(u.amount) + "</b><br />At " + pctFunded(f) + "% funded a 10% share no longer fits. This is the exact remaining slice (" + u.pct + "% of the crop), and it takes the farm to 100%.</span></div>" :
        '<div class="shares" style="margin-top:18px"><span class="small muted">10% shares</span><div class="stepper">' +
          '<button data-act="share-minus" aria-label="Remove a share" ' + (draft.qty <= 1 ? "disabled" : "") + ">−</button>" +
          "<b>" + draft.qty + "</b>" +
          '<button data-act="share-plus" aria-label="Add a share" ' + (draft.qty >= fig.maxQty ? "disabled" : "") + ">+</button>" +
        "</div><span class='small'>" + sharePct + "% of the crop</span></div>") +

      (u.mode === "gap" ? "" :
        '<p class="share-copy" style="margin-bottom:14px">Each 10% share costs <b class="mono">' + money(shareAmount(f)) + "</b> and gives <b class='mono'>" + shareKg(f) + " kg</b> of " + esc(f.crop.toLowerCase()) + " at harvest. " +
        (fig.maxQty > 0 ? "Up to " + fig.maxQty + (fig.maxQty === 1 ? " share" : " shares") + " fit on this farm." : "") + "</p>") +

      '<div class="modal-section"><h4>How do you want the harvest?</h4>' +
        '<div class="settle-toggle">' +
          '<button data-act="draft-mode" data-mode="home" class="' + (draft.mode === "home" ? "on" : "") + '">' + icon("home").replace("<svg", '<svg style="width:13px;height:13px"') + " Take harvest home</button>" +
          '<button data-act="draft-mode" data-mode="mandi" class="' + (draft.mode === "mandi" ? "on" : "") + '">' + icon("wallet").replace("<svg", '<svg style="width:13px;height:13px"') + " Mandi cash-out</button>" +
        "</div>" +
        (draft.mode === "home" ?
          '<div class="settle-line"><span class="small">' + plan.weekly + " kg per home each week × " + draft.weeks + " weeks" + (groupCount() > 1 ? " · " + groupCount() + " households" : "") + "</span>" +
            '<select class="pill mini" id="draft-weeks">' + [4, 6, 8, 12].map((w) => '<option value="' + w + '" ' + (draft.weeks === w ? "selected" : "") + ">" + w + " weeks</option>").join("") + "</select></div>" :
          '<p class="tiny muted" style="margin-top:8px">All ' + fig.kg + " kg is sold at the " + esc(f.market.yard) + " rate of about ₹" + plan.rate + "/kg and credited to your wallet.</p>") +
        '<div class="split-block">' +
          '<button type="button" class="btn btn-soft btn-sm" data-act="toggle-members">' + icon("home").replace("<svg", '<svg style="width:14px;height:14px"') + " " + (draft.picker ? "Hide neighbour list" : "Split with community / neighbours") + "</button>" +
          (draft.members.length ? '<div class="split-summary"><b>' + money(fig.amount / groupCount()) + "</b> per household · " + groupCount() + " homes · " + round1(fig.kg / groupCount()) + " kg each</div>" : '<p class="tiny muted" style="margin-top:8px">Pick neighbours from your building circle and the bill is divided automatically.</p>') +
          (draft.picker ? memberPicker(fig) : "") +
        "</div>" +
      "</div>" +

      '<div class="invest-summary" style="margin-top:14px">' +
        "<div><span>You pay now into escrow</span><b>" + money(fig.amount) + "</b></div>" +
        "<div><span>Your share of the crop</span><b>" + sharePct + "%</b></div>" +
        "<div><span>Produce at harvest</span><b class='mono'>" + fig.kg + " kg</b></div>" +
        (draft.mode === "home" ?
          "<div><span>Cold crates home</span><b>" + plan.homeKg + " kg</b></div>" :
          "<div><span>Mandi sale</span><b>" + fig.kg + " kg</b></div>") +
        (plan.soldKg > 0 ? "<div><span>Auto-sold at ₹" + plan.rate + "/kg</span><b class='mono'>" + money(plan.cash) + "</b></div>" : "") +
        "<div><span>Harvest around</span><b>" + fmtDay(addDays(f.harvestIn)) + "</b></div>" +
      (groupCount() > 1 ? "<div><span>Split with neighbours</span><b>" + groupCount() + " homes · " + money(fig.amount / groupCount()) + " each</b></div>" : "") +
      "</div>" +

      '<div class="escrow-note">' + icon("shield") + "<span>Your money is held in escrow and released in three stages as the farm proves progress. " + money(Math.round(f.total * BUDGET.reserve / 100)) + " of this farm's budget is already ring-fenced for harvest.</span></div>" +

      '<div class="modal-actions"><button class="btn btn-outline" data-close>Cancel</button>' +
        '<button class="btn btn-primary" data-act="confirm-invest">' + (u.mode === "gap" ? "Close the farm · " : "Invest ") + money(fig.amount) + "</button></div>" +
    "</div></div>";
}

function renderInvestSuccess(f, inv) {
  const plan = planFor(f, invKg(inv), invMode(inv), invWeeks(inv), invGroup(inv));
  const full = remaining(f) <= 0;
  const root = document.getElementById("modal-root");
  root.innerHTML = '<div class="modal-backdrop" data-close><div class="modal modal-success" role="dialog" aria-modal="true">' +
    '<div class="tick">' + icon("check").replace("<svg", '<svg style="width:26px;height:26px"') + "</div>" +
    "<h2>" + (full ? "Farm fully funded." : "You are in.") + "</h2>" +
    "<p>" + esc(f.name) + "'s farm is now " + pctFunded(f) + "% funded. Your escrow is placed and " + (pendingRequest(f) ? "stage " + (pendingRequest(f).stageIndex + 1) + " proof is already with Mitti for verification." : "stage " + (Math.min(released(f), 2) + 1) + " stays locked until the farm posts proof and Mitti verifies it.") + "" +
    (full ? " This farm has reached 100% and the sowing window is covered." : "") + "</p>" +
    '<div class="invest-summary" style="margin-top:16px;text-align:left">' +
      "<div><span>Farm</span><b>" + esc(f.village) + "</b></div>" +
      "<div><span>Your share</span><b>" + invPct(inv) + "% · " + invKg(inv) + " kg</b></div>" +
      "<div><span>Harvest plan</span><b>" + (plan.mode === "home" ? plan.weekly + " kg/week × " + invWeeks(inv) + " weeks" : "Mandi cash-out") + "</b></div>" +
      (plan.soldKg > 0 ? "<div><span>Auto-sold</span><b>" + plan.soldKg + " kg → " + money(plan.cash) + "</b></div>" : "") +
      "<div><span>Escrow status</span><b>" + (pendingRequest(f) ? "Stage " + (pendingRequest(f).stageIndex + 1) + " with Mitti for verification" : "Stage " + (Math.min(released(f), 2) + 1) + " locked, waiting for proof") + "</b></div>" +
    "</div>" +
    (invGroup(inv) > 1 ? '<div class="split-status">' + icon("check") + "<span>Invites & split payment links sent to " + (invGroup(inv) - 1) + " members" + (inv.split && inv.split.length ? " · " + esc(inv.split.join(", ")) : "") + ". <b>Track acceptances in the Community hub.</b></span></div>" : "") +
    '<div class="modal-actions"><a class="btn btn-outline" href="#/farmer/' + f.id + '" data-close>Track the crop</a>' +
      '<a class="btn btn-primary" href="#/portfolio" data-close>My investments</a></div>' +
  "</div></div>";
}

function closeModal() {
  document.getElementById("modal-root").innerHTML = "";
}

/* ---------- demo actions ---------- */
function shareFarmToChat(id) {
  const f = farmerById(id);
  if (!f) return;
  const me = state.investor;
  state.chat.push({
    id: "m-" + Date.now(), author: me.name, authorId: me.id, own: true,
    when: "Just now", text: "Sharing this farm with the group — " + pctFunded(f) + "% funded.", farmerId: f.id
  });
  save();
  toast("Farm card shared to the community thread");
  if (location.hash.indexOf("community") === -1) location.hash = "#/community";
  else render();
}

function approveRequest(id) {
  const r = (state.requests || []).find(function (x) { return x.id === id; });
  if (!r) return;
  const f = farmerById(r.farmerId);
  if (!f) return;
  if (released(f) <= r.stageIndex) state.escrowReleased[f.id] = r.stageIndex + 1;
  r.status = "approved";
  markDemo("approve");
  save();
  toast(money(stageAmount(f, r.stageIndex)) + " released to " + f.name.split(" ")[0] + " · escrow ledger updated");
  render();
}

function flagRequest(id) {
  const r = (state.requests || []).find(function (x) { return x.id === id; });
  if (!r) return;
  const f = farmerById(r.farmerId);
  if (!f) return;
  r.status = "flagged";
  save();
  toast("Tranche held · crop insurance review opened for " + f.name.split(" ")[0]);
  render();
}

/* ---------- events ---------- */
document.addEventListener("click", (e) => {
  const closeEl = e.target.closest("[data-close]");
  if (closeEl) {
    const explicit = e.target.matches(".modal-backdrop") || (closeEl !== e.target.closest(".modal-backdrop") && !e.target.closest("[data-act]"));
    if (explicit) { closeModal(); return; }
  }

  const radius = e.target.closest("[data-radius]");
  if (radius) { ui.radius = radius.dataset.radius; refreshExplore(); return; }

  const actEl = e.target.closest("[data-act]");
  if (!actEl) return;
  const act = actEl.dataset.act;

  if (act === "open-invest") {
    openInvestModal(actEl.dataset.id, actEl.dataset.group === "1");
    return;
  }
  if (act === "draft-mode") { draft.mode = actEl.dataset.mode; renderInvestModal(); return; }
  if (act === "share-minus") { draft.qty = Math.max(1, draft.qty - 1); renderInvestModal(); return; }
  if (act === "share-plus") {
    const f = farmerById(draft.farmerId);
    if (!f) return;
    draft.qty = Math.min(draftMax(f), draft.qty + 1);
    renderInvestModal();
    return;
  }
  if (act === "confirm-invest") {
    const f = farmerById(draft.farmerId);
    if (!f) return;
    const fig = draftFigures(f);
    if (fig.amount <= 0) return;
    const inv = {
      id: "inv-" + Date.now(),
      farmerId: f.id,
      pct: fig.pct,
      kg: fig.kg,
      amount: Math.round(fig.amount),
      daysAgo: 0,
      mode: draft.mode,
      weeks: draft.weeks,
      group: groupCount(),
      members: draft.members.slice(),
      split: draft.members.map(function (id) { const m = communityById(id); return m ? m.name.split(" ")[0] : ""; }).filter(Boolean)
    };
    state.investments.push(inv);
    if (draft.members.length) {
      state.splits.push({
        id: "split-" + Date.now(), farmerId: f.id, invId: inv.id, when: "Just now", locked: false,
        members: draft.members.map(function (mid) {
          const m = communityById(mid);
          return { id: mid, name: m ? m.name : "Neighbour", status: "pending" };
        })
      });
      markDemo("split");
    }
    save();
    renderInvestSuccess(f, inv);
    toast(fig.u.mode === "gap" ? "Farm closed at 100% with your micro-slice" : "Invested " + money(fig.amount) + " into " + f.name + "'s crop");
    setTimeout(render, 10);
    return;
  }
  if (act === "settle") {
    const inv = state.investments.find((i) => i.id === actEl.dataset.inv);
    if (!inv) return;
    inv.mode = actEl.dataset.mode;
    save();
    toast(inv.mode === "home" ? "Harvest set to home delivery" : "Harvest set to mandi cash-out");
    render();
    return;
  }
  if (act === "refresh-rates") {
    state.rateTick = (state.rateTick || 0) + 1;
    state.rateAt = "Synced just now";
    save();
    toast("Mandi rates refreshed from the Agmarknet / Rythu Bazar snapshot");
    render();
    return;
  }
  if (act === "message") {
    const f = farmerById(actEl.dataset.id);
    toast(f ? "Demo: a message thread with " + f.name.split(" ")[0] + " opens here" : "Demo chat");
    return;
  }
  if (act === "lang") {
    if (state.langLocked) {
      toast("Language option is disabled by the admin");
      return;
    }
    state.lang = actEl.dataset.lang;
    closeModal();
    save();
    applyLangAttr();
    render();
    toast(state.lang === "en" ? "Site language set to English" : "Whole site switched to " + langLabel(state.lang));
    return;
  }
  if (act === "toggle-lang-lock") {
    state.langLocked = !state.langLocked;
    if (state.langLocked) state.lang = "en";
    save();
    applyLangAttr();
    render();
    toast(state.langLocked ? "Language option disabled · site is back in English" : "Language option enabled for every visitor");
    return;
  }
  if (act === "toggle-members") { draft.picker = !draft.picker; renderInvestModal(); return; }
  if (act === "soil-report") { openSoilModal(actEl.dataset.id); return; }
  if (act === "download-soil") { downloadSoilReport(actEl.dataset.id); return; }
  if (act === "share-farm") { shareFarmToChat(actEl.dataset.id); return; }
  if (act === "copy-id") {
    try { navigator.clipboard.writeText(state.investor.id); } catch (err) { /* demo fallback */ }
    toast("Investor ID " + state.investor.id + " copied");
    return;
  }
  if (act === "invite") {
    const m = communityById(actEl.dataset.id);
    toast(m ? "Invite sent to " + m.name + " (" + m.id + ")" : "Invite sent");
    return;
  }
  if (act === "approve") { approveRequest(actEl.dataset.req); return; }
  if (act === "flag") { flagRequest(actEl.dataset.req); return; }
  if (act === "trust-drawer") { openTrustDrawer(actEl.dataset.id); return; }
  if (act === "accept-all") { acceptAllSplit(actEl.dataset.split); return; }
  if (act === "replay-split") { replaySplit(actEl.dataset.split); return; }
  if (act === "voice") {
    const btn = actEl;
    const slot = document.getElementById("voice-slot");
    const langCode = voiceLang();
    const portalFarmer = farmerById(state.portalFarmerId) || state.farmers[0];
    btn.disabled = true;
    btn.innerHTML = '<span class="mic-dot"></span>' + t("voice_listening");
    if (slot) slot.innerHTML = '<div class="voice-live"><span class="mic-dot"></span>' + t("voice_listening") + waveHTML() + "</div>";
    setTimeout(function () {
      const pack = VOICE_SAMPLES[langCode] || VOICE_SAMPLES.te;
      const sample = pack[Math.min(pack.length - 1, released(portalFarmer))];
      const ta = document.getElementById("note");
      if (ta) ta.value = sample.english;
      proof.voice = sample;
      const b = document.getElementById("voice-btn");
      if (b) { b.disabled = false; b.innerHTML = icon("sprout") + " " + t("voice_btn"); }
      if (slot) slot.innerHTML = voiceBadgeHTML() + '<p class="tiny muted" style="margin-top:6px">Auto-filled in English. Submit below to send it to the admin queue.</p>';
      toast("Voice note transcribed from " + sample.label + " and translated to English");
    }, 2000);
    return;
  }
  if (act === "reset") {
    if (confirm("Reset the demo data to its starting state?")) {
      localStorage.removeItem(KEY);
      state = load();
      toast("Demo data reset");
      render();
    }
    return;
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "search-input") { ui.q = e.target.value; refreshExplore(); }
  if (e.target.id === "member-search") {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll(".member-row").forEach(function (row) {
      const hay = (row.dataset.name + " " + row.dataset.id).toLowerCase();
      row.style.display = !q || hay.indexOf(q) !== -1 ? "" : "none";
    });
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "crop-select") { ui.crop = e.target.value; refreshExplore(); }
  if (e.target.id === "sort-select") { ui.sort = e.target.value; refreshExplore(); }
  if (e.target.id === "draft-weeks") { draft.weeks = Number(e.target.value); renderInvestModal(); }
  if (e.target.matches("[data-member]")) {
    const id = e.target.dataset.member;
    if (e.target.checked) { if (draft.members.indexOf(id) === -1) draft.members.push(id); }
    else draft.members = draft.members.filter(function (m) { return m !== id; });
    renderInvestModal();
  }
  if (e.target.id === "proof-photo" && e.target.files && e.target.files[0]) {
    readPhoto(e.target.files[0], function (data) {
      if (!data) { toast("That photo could not be read. Try a JPG or PNG."); return; }
      proof.photo = data;
      const slot = document.getElementById("photo-slot");
      if (slot) slot.innerHTML = '<div class="photo-preview"><img src="' + data + '" alt="Attached farm proof" /><span>' + t("photo_done") + "</span></div>";
      toast("Photo attached · GPS tagged " + coords(farmerById(state.portalFarmerId) || state.farmers[0]));
    });
  }
  if (e.target.matches("[data-weeks]")) {
    const inv = state.investments.find((i) => i.id === e.target.dataset.weeks);
    if (inv) { inv.weeks = Number(e.target.value); save(); render(); }
  }
  if (e.target.matches("[data-portal]")) {
    state.portalFarmerId = e.target.value;
    save();
    render();
  }
});

document.addEventListener("submit", (e) => {
  const chatForm = e.target.closest("[data-chat-form]");
  if (chatForm) {
    e.preventDefault();
    const input = chatForm.querySelector("#chat-input");
    const text = input.value.trim();
    if (!text) return;
    const me = state.investor;
    state.chat.push({ id: "m-" + Date.now(), author: me.name, authorId: me.id, own: true, when: "Just now", text: text });
    save();
    render();
    const el = document.getElementById("chat-input");
    if (el) el.focus();
    return;
  }

  const form = e.target.closest("[data-proof-form]");
  if (!form) return;
  e.preventDefault();
  const f = farmerById(state.portalFarmerId);
  if (!f) return;
  if (pendingRequest(f)) { toast(t("already_pending")); return; }
  const note = form.querySelector("#note").value.trim();
  if (note.length < 8) { toast("Add a short note so investors know what changed"); return; }
  const gps = form.querySelector("#gps").checked;
  const g = geoOf(f);
  const request = {
    id: "req-" + Date.now(), farmerId: f.id, stageIndex: Math.min(2, released(f)),
    note: note,
    original: proof.voice ? proof.voice.original : "",
    lang: proof.voice ? langLabel(voiceLang()) : "",
    when: "Just now", photo: proof.photo,
    gps: gps ? g[0].toFixed(2) + ", " + g[1].toFixed(2) : "Not shared",
    satellite: "Passed",
    weather: insurance(f).status === "Active" ? "Passed" : "Watch",
    status: "pending"
  };
  state.requests.unshift(request);
  f.updates.unshift({
    daysAgo: 0,
    stage: stageLabel(request.stageIndex),
    note: note,
    geotag: f.village + " · " + request.gps,
    satellite: gps,
    photo: proof.photo
  });
  proof.photo = null;
  proof.voice = null;
  markDemo("proof");
  save();
  toast(t("proof_sent"));
  render();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

/* ---------- router ---------- */
function render() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const parts = hash.split("/").filter(Boolean);
  const app = document.getElementById("app");

  if (parts[0] === "explore") app.innerHTML = renderExplore();
  else if (parts[0] === "farmer") app.innerHTML = renderFarmer(parts[1] || "f1");
  else if (parts[0] === "portfolio") app.innerHTML = renderPortfolio();
  else if (parts[0] === "farm") app.innerHTML = renderFarm();
  else if (parts[0] === "community") app.innerHTML = renderCommunity();
  else if (parts[0] === "admin") app.innerHTML = renderAdmin();
  else if (parts[0] === "trust") app.innerHTML = renderTrust();
  else app.innerHTML = renderHome();

  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

window.addEventListener("hashchange", function () { closeModal(); render(); });

/* Any newly rendered page, modal or toast is translated as soon as it lands. */
const langObserver = new MutationObserver(function (records) {
  for (let i = 0; i < records.length; i++) {
    if (records[i].type === "childList" && records[i].addedNodes.length) {
      localize(document.body);
      return;
    }
  }
});
langObserver.observe(document.body, { childList: true, subtree: true });

applyLangAttr();
render();
localize(document.body);
