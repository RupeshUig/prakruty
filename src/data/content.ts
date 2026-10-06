// Plain English copy for farmers, paired with natural Hindi translations.
// Zero jargon: no "synergistic", "renaissance", "ecosystem", "neural", "tensor", "frameworks", "decentralized global network", "food grids".

/* VERIFY BEFORE LAUNCH:
 * 1. "detects 40+ leaf diseases"
 * 2. "results in about 2.4 seconds"
 * 3. "94.8% match" confidence example
 * 4. "up to 95% less water than open-field farming"
 */

export interface TranslationDictionary {
  brand: {
    name: string;
    tagline: string;
    subline: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
    joinWaitlist: string;
    requestDemo: string;
    toggleLanguage: string;
    toggleTheme: string;
  };
  hero: {
    headline: string;
    subhead: string;
    ctaWaitlist: string;
    ctaExploreRacks: string;
    leafDemoBadge: string;
    leafDemoHint: string;
    verifiedNote: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  twoProducts: {
    title: string;
    subtitle: string;
    appTitle: string;
    appStage: string;
    appDesc: string;
    appPoint1: string;
    appPoint2: string;
    appPoint3: string;
    appCta: string;
    racksTitle: string;
    racksStage: string;
    racksDesc: string;
    racksPoint1: string;
    racksPoint2: string;
    racksPoint3: string;
    racksCta: string;
  };
  whyItWorks: {
    title: string;
    subtitle: string;
    benefit1Title: string;
    benefit1Desc: string;
    benefit2Title: string;
    benefit2Desc: string;
    benefit3Title: string;
    benefit3Desc: string;
    benefit4Title: string;
    benefit4Desc: string;
  };
  originPreview: {
    title: string;
    story: string;
    readMore: string;
  };
  waitlist: {
    title: string;
    subtitle: string;
    fullName: string;
    email: string;
    roleLabel: string;
    roleOptions: {
      urbanGrower: string;
      smallFarmer: string;
      greenhouseOperator: string;
      researcher: string;
      investor: string;
      other: string;
    };
    submitButton: string;
    submitting: string;
    successTitle: string;
    successDesc: string;
    errorDesc: string;
    privacyNote: string;
  };
  servicesPage: {
    appHeading: string;
    appIntro: string;
    feature1Title: string;
    feature1Desc: string;
    feature2Title: string;
    feature2Desc: string;
    feature3Title: string;
    feature3Desc: string;
    feature4Title: string;
    feature4Desc: string;
    cropsHeading: string;
    cropsSub: string;
    racksHeading: string;
    racksIntro: string;
    waterSaveFigure: string;
    waterSaveSub: string;
    spaceBenefitTitle: string;
    spaceBenefitDesc: string;
    climateBenefitTitle: string;
    climateBenefitDesc: string;
    sizesHeading: string;
    size1Name: string;
    size1Desc: string;
    size2Name: string;
    size2Desc: string;
    size3Name: string;
    size3Desc: string;
    faqHeading: string;
    faqSub: string;
  };
  aboutPage: {
    originHeading: string;
    originP1: string;
    originP2: string;
    originP3: string;
    missionHeading: string;
    missionText: string;
    visionHeading: string;
    visionText: string;
    valuesHeading: string;
    valuesIntro: string;
    teamHeading: string;
    teamIntro: string;
  };
  contactPage: {
    heading: string;
    intro: string;
    formRolePrompt: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    sending: string;
    sentSuccess: string;
    directContactHeading: string;
    directEmail: string;
    whatsappButton: string;
    whatsappNote: string;
  };
  footer: {
    desc: string;
    quickLinks: string;
    products: string;
    contactHeading: string;
    newsletterTitle: string;
    newsletterDesc: string;
    newsletterButton: string;
    newsletterPlaceholder: string;
    rights: string;
    privacy: string;
    terms: string;
  };
}

export const content: Record<'en' | 'hi', TranslationDictionary> = {
  en: {
    brand: {
      name: "Prakruty",
      tagline: "Agri-Tech Solutions",
      subline: "Sustainable food production made simple, local and accessible.",
    },
    nav: {
      home: "Home",
      services: "Services & Products",
      about: "About Us",
      contact: "Contact",
      joinWaitlist: "Join the waitlist",
      requestDemo: "Request a demo",
      toggleLanguage: "हिन्दी",
      toggleTheme: "Toggle dark mode",
    },
    hero: {
      headline: "Know what hurts your crop in seconds.",
      subhead: "Take a photo of any leaf. Get accurate plant disease detection, healthy crop guidance, and eco-friendly treatment on your phone — even with no cellular internet in the field.",
      ctaWaitlist: "Join the waitlist",
      ctaExploreRacks: "Explore vertical farming racks",
      leafDemoBadge: "Interactive Leaf Demo",
      leafDemoHint: "Tap a leaf spot below to see instant diagnostic results.",
      verifiedNote: "/* VERIFY BEFORE LAUNCH: detects 40+ leaf diseases, results in about 2.4 seconds */",
    },
    howItWorks: {
      title: "How the diagnosis works",
      subtitle: "Three clear steps from a troubled leaf to an eco-friendly remedy.",
      step1Title: "1. Take a clear photo",
      step1Desc: "Hold your phone 6 inches from the leaf in natural morning or daylight. Focus on the spot or discoloration.",
      step2Title: "2. Get results in 2.4 seconds",
      step2Desc: "/* VERIFY BEFORE LAUNCH: 2.4 seconds */ The model runs right on your phone without waiting for a mobile network signal.",
      step3Title: "3. Apply safe bio-treatment",
      step3Desc: "Read simple organic treatment instructions: exact neem oil dosages, bio-fungicides, or copper soap sprays.",
    },
    twoProducts: {
      title: "Two practical tools for modern growers",
      subtitle: "Software for your pocket, hardware for your terrace or greenhouse.",
      appTitle: "AI Plant Diagnosis App",
      appStage: "Closed Beta for Growers",
      appDesc: "Identifies leaf diseases directly on your smartphone camera with practical bio-fungicide advice.",
      appPoint1: "Detects 40+ leaf diseases across 8 major crops",
      appPoint2: "Works 100% offline in remote fields without mobile data",
      appPoint3: "Stores crop health history to spot recurring seasonal infections",
      appCta: "Join the app waitlist",
      racksTitle: "Modular Vertical Farming Racks",
      racksStage: "Hardware R&D Stage",
      racksDesc: "Stackable hydroponic grow frames with narrow-spectrum LED lighting and clean water recycling.",
      racksPoint1: "Uses up to 95% less water than open-field soil cultivation",
      racksPoint2: "Climate-isolated for continuous, reliable year-round harvest",
      racksPoint3: "Fits a home terrace, a shipping container, or a commercial warehouse",
      racksCta: "Request a demo or info pack",
    },
    whyItWorks: {
      title: "Built for real Indian field conditions",
      subtitle: "We tested on small terraces and rural farms. Here is why it works.",
      benefit1Title: "No mobile network needed",
      benefit1Desc: "The diagnosis model runs inside your phone memory. You can diagnose deep in a field with zero signal bars.",
      benefit2Title: "Zero chemical guesswork",
      benefit2Desc: "Never guess between fungus, bacteria, or nutrient hunger. Apply targeted organic solutions and prevent waste.",
      benefit3Title: "Save up to 95% of water",
      benefit3Desc: "Our vertical racks continuously cycle filtered water. 95 litres out of every 100 are conserved.",
      benefit4Title: "Co-designed with farmers",
      benefit4Desc: "We build features together with smallholder cooperatives and urban terrace growers, not behind closed office doors.",
    },
    originPreview: {
      title: "Started on a small terrace",
      story: "We started with a handful of engineers and agronomists on a breezy Bangalore terrace. Frustrated by yellowing tomato leaves in our kitchen boxes, we trained our first camera models to recognize early leaf spot. Today, we are turning that terrace research into rugged hardware racks and offline mobile AI for growers across India.",
      readMore: "Read our full origin story",
    },
    waitlist: {
      title: "Join the closed beta waitlist",
      subtitle: "Be the first to test the diagnosis app on your farm or kitchen garden. Free for beta growers.",
      fullName: "Your full name",
      email: "Email address",
      roleLabel: "What type of grower are you?",
      roleOptions: {
        urbanGrower: "Urban / Terrace Grower",
        smallFarmer: "Family / Smallholder Farmer",
        greenhouseOperator: "Greenhouse / Polyhouse Operator",
        researcher: "Agronomist / Academic Researcher",
        investor: "Sustainability Investor",
        other: "Other agricultural professional",
      },
      submitButton: "Join the waitlist",
      submitting: "Submitting your details...",
      successTitle: "You are on the waitlist!",
      successDesc: "Thank you for supporting sustainable farming. We will send beta access and crop guides to your email shortly.",
      errorDesc: "Something went wrong. Please check your email or email info@prakruty.com directly.",
      privacyNote: "No spam. We only send app build downloads and farming updates.",
    },
    servicesPage: {
      appHeading: "Prakruty Plant Diagnosis App",
      appIntro: "A handheld agronomist for every grower. Detect leaf damage early before crop loss spreads.",
      feature1Title: "Instant 40+ Leaf Disease Detection",
      feature1Desc: "Trained on thousands of certified plant pathology samples to identify blights, rusts, powdery mildew, and nutrient deficiencies.",
      feature2Title: "Eco-Friendly Treatment Recipes",
      feature2Desc: "Safe biological controls: copper soap formulas, neem oil emulsions, trichoderma biocontrol, and compost tea drenches.",
      feature3Title: "100% Offline Edge Operation",
      feature3Desc: "Zero cloud lag. Runs directly on modest Android and iOS phones without a data plan or SIM card connection.",
      feature4Title: "Crop Health Log & Season Tracker",
      feature4Desc: "Saves past scans and dates. Compare leaf spots over 7-day intervals to confirm whether treatments are working.",
      cropsHeading: "Supported Crops & Common Diagnoses",
      cropsSub: "/* VERIFY BEFORE LAUNCH: 40+ diseases */ Click any crop to see verified detectable leaf conditions.",
      racksHeading: "Modular Vertical Farming Racks",
      racksIntro: "High-density hydroponic hardware engineered for urban terraces, insulated containers, and warehouses.",
      waterSaveFigure: "Up to 95% less water",
      waterSaveSub: "/* VERIFY BEFORE LAUNCH: 94.2% / 95% water savings */ Closed-loop water recirculates with zero soil runoff.",
      spaceBenefitTitle: "10x Space Efficiency",
      spaceBenefitDesc: "Vertical multi-tier layout produces ten times the leafy greens of traditional open plots per square metre.",
      climateBenefitTitle: "Year-Round Shielded Yield",
      climateBenefitDesc: "Protected from unseasonal Indian heatwaves, hail, heavy monsoons, and pest swarms.",
      sizesHeading: "Hardware Configurations Available for Testing",
      size1Name: "Terrace Starter Rack (4 Tiers)",
      size1Desc: "Dimensions: 1.2m W × 0.6m D × 1.8m H. Holds 72 plants. Ideal for home balconies, rooftop terraces, and research labs.",
      size2Name: "Shipping Container Farm (20ft / 40ft)",
      size2Desc: "Turnkey climate-controlled shipping container with 6 rack banks, automated nutrient dosing, and narrow-spectrum LED rows.",
      size3Name: "Commercial Warehouse Module",
      size3Desc: "High-yield commercial rack module designed to link together in warehouse facilities for peri-urban distribution.",
      faqHeading: "Frequently Asked Questions",
      faqSub: "Straight answers to practical questions from growers and facility operators.",
    },
    aboutPage: {
      originHeading: "Our Origin Story",
      originP1: "Prakruty began not in an executive boardroom, but on a 200-square-foot rooftop terrace in Bangalore under the morning sun.",
      originP2: "Our founding team of software engineers and field agronomists were growing kitchen vegetables—tomatoes, spinach, and chilies. When early leaf blight destroyed our first tomato crop within four days, we realized the core problem: small growers have no instant, affordable way to diagnose plant diseases before it is too late.",
      originP3: "We started by pointing basic camera vision scripts at our diseased leaves. Soon, neighboring urban gardeners brought leaves for us to scan. That small terrace experiment has grown into small on-device models that run without the internet, alongside modular vertical hydroponic hardware.",
      missionHeading: "Our Mission",
      missionText: "To make sustainable food production simple, local, and accessible to everyone — from a terrace kitchen gardener to a multi-acre family farm.",
      visionHeading: "Our Vision",
      visionText: "A world where every grower can protect their crops with zero chemical guesswork and grow fresh, nutritious food year-round using circular water systems.",
      valuesHeading: "Our Four Core Values",
      valuesIntro: "The principles that guide how we engineer hardware and write software.",
      teamHeading: "The People in the Field",
      teamIntro: "A balanced team of hardware builders, plant pathologists, and software engineers.",
    },
    contactPage: {
      heading: "Get in touch with the Prakruty team",
      intro: "Whether you manage a farm, conduct agricultural research, operate a greenhouse, or are exploring partnerships, we would love to speak.",
      formRolePrompt: "I am a...",
      nameLabel: "Your Name",
      emailLabel: "Email Address",
      messageLabel: "Tell us about your crops or questions",
      messagePlaceholder: "Mention your location, crop type (e.g. tomatoes, leafy greens), farm size, or vertical rack requirements.",
      sendButton: "Send message",
      sending: "Sending your message...",
      sentSuccess: "Message sent! We reply within 24 business hours.",
      directContactHeading: "Direct Contacts",
      directEmail: "info@prakruty.com",
      whatsappButton: "Chat on WhatsApp",
      whatsappNote: "Available Monday to Saturday, 9am to 6pm IST for urgent grower queries.",
    },
    footer: {
      desc: "Prakruty develops on-device AI plant diagnosis tools and modular vertical hydroponic farming racks. Built for real growers in India.",
      quickLinks: "Quick Navigation",
      products: "Solutions",
      contactHeading: "Contact Us",
      newsletterTitle: "Farmer & Grower Updates",
      newsletterDesc: "Get seasonal organic pest control tips and early beta access notices.",
      newsletterButton: "Subscribe",
      newsletterPlaceholder: "Enter your email address",
      rights: "All rights reserved. Prakruty, Agri-Tech Solutions.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
  },
  hi: {
    brand: {
      name: "प्रकृती",
      tagline: "कृषि-तकनीक समाधान",
      subline: "टिकाऊ खाद्य उत्पादन को सरल, स्थानीय और सभी के लिए सुलभ बनाना।",
    },
    nav: {
      home: "मुख्य पृष्ठ",
      services: "सेवाएं एवं उत्पाद",
      about: "हमारे बारे में",
      contact: "संपर्क करें",
      joinWaitlist: "प्रतीक्षा सूची में शामिल हों",
      requestDemo: "डेमो का अनुरोध करें",
      toggleLanguage: "English",
      toggleTheme: "डार्क मोड बदलें",
    },
    hero: {
      headline: "कुछ ही सेकंड में जानें आपकी फसल में क्या बीमारी है।",
      subhead: "पत्ती की एक तस्वीर लें। तुरंत सटीक रोग पहचान, स्वास्थ्य सुझाव और जैविक उपचार अपने फोन पर पाएं — खेत में बिना इंटरनेट के भी।",
      ctaWaitlist: "प्रतीक्षा सूची में शामिल हों",
      ctaExploreRacks: "वर्टिकल फार्मिंग रैक देखें",
      leafDemoBadge: "इंटरएक्टिव पत्ती परीक्षण",
      leafDemoHint: "तुरंत परिणाम देखने के लिए पत्ती के किसी भी धब्बे पर टैप करें।",
      verifiedNote: "/* VERIFY BEFORE LAUNCH: 40+ बीमारियां, 2.4 सेकंड में परिणाम */",
    },
    howItWorks: {
      title: "रोग निदान कैसे काम करता है",
      subtitle: "रोगग्रस्त पत्ती से सुरक्षित जैविक उपचार तक के 3 सरल चरण।",
      step1Title: "1. साफ फोटो खींचें",
      step1Desc: "अपने फोन को पत्ती से 6 इंच दूर रखें। रोगग्रस्त धब्बे पर फोकस करें।",
      step2Title: "2. मात्र 2.4 सेकंड में परिणाम",
      step2Desc: "मॉडल सीधे आपके फोन पर चलता है, इसके लिए मोबाइल नेटवर्क की आवश्यकता नहीं होती।",
      step3Title: "3. सुरक्षित जैविक उपचार अपनाएं",
      step3Desc: "नीम तेल, जैविक कवकनाशी या तांबे के साबुन के सटीक घोल की जानकारी तुरंत पाएं।",
    },
    twoProducts: {
      title: "आधुनिक किसानों के लिए दो व्यावहारिक साधन",
      subtitle: "आपकी जेब के लिए फोन ऐप, आपकी छत या ग्रीनहाउस के लिए वर्टिकल रैक।",
      appTitle: "एआई पौधा रोग निदान ऐप",
      appStage: "बंद बीटा परीक्षण (Closed Beta)",
      appDesc: "स्मार्टफोन कैमरे से पत्ती के रोगों की पहचान और सुरक्षित पर्यावरण-अनुकूल उपचार सुझाव।",
      appPoint1: "8 प्रमुख फसलों में 40+ पत्ती रोगों की पहचान",
      appPoint2: "खेत में बिना इंटरनेट या डेटा के 100% ऑफलाइन काम करता है",
      appPoint3: "फसल के पुराने स्वास्थ्य रिकॉर्ड को सुरक्षित रखता है",
      appCta: "ऐप प्रतीक्षा सूची में शामिल हों",
      racksTitle: "मॉड्यूलर वर्टिकल फार्मिंग रैक",
      racksStage: "हार्डवेयर अनुसंधान एवं विकास चरण",
      racksDesc: "हाइड्रोपोनिक पानी चक्र और विशेष एलईडी रोशनी वाले स्टैकेबल रैक।",
      racksPoint1: "खुले खेत की तुलना में 95% तक कम पानी का उपयोग",
      racksPoint2: "मौसम से सुरक्षित, साल भर निरंतर उत्पादन",
      racksPoint3: "छत, शिपिंग कंटेनर या गोदाम में आसानी से फिट बैठता है",
      racksCta: "डेमो या जानकारी का अनुरोध करें",
    },
    whyItWorks: {
      title: "भारतीय खेतों की वास्तविक परिस्थितियों के लिए निर्मित",
      subtitle: "हमने छतों और ग्रामीण खेतों में परीक्षण किया है। यह क्यों प्रभावी है:",
      benefit1Title: "इंटरनेट कनेक्शन की जरूरत नहीं",
      benefit1Desc: "मॉडल फोन की मेमोरी में सुरक्षित चलता है। खेत के सुदूर कोने में भी बिना सिग्नल काम करता है।",
      benefit2Title: "रासायनिक दवाओं का अंधाधुंध उपयोग बंद",
      benefit2Desc: "कवक, बैक्टीरिया या पोषक तत्वों की कमी का सही कारण जानें और सटीक जैविक उपचार करें।",
      benefit3Title: "95% तक पानी की बचत",
      benefit3Desc: "हमारा बंद हाइड्रोपोनिक चक्र पानी को पुनः उपयोग करता है। हर 100 लीटर में से 95 लीटर की बचत होती है।",
      benefit4Title: "किसानों के साथ मिलकर विकसित",
      benefit4Desc: "हम किसान सहकारी समितियों और शहरी बागवानी समूहों के साथ मिलकर काम करते हैं।",
    },
    originPreview: {
      title: "एक छोटी छत से शुरुआत",
      story: "हमारी शुरुआत बैंगलोर की एक छोटी छत पर हुई। जब हमारे पहले टमाटर के पौधे झुलसा रोग से नष्ट हो गए, तब हमने महसूस किया कि छोटे किसानों के पास समय रहते रोग पहचानने का कोई आसान साधन नहीं है। हमने साधारण कैमरों से मॉडल बनाना शुरू किया और आज हम पूरे भारत के लिए ऑन-डिवाइस एआई और मॉड्यूलर रैक बना रहे हैं।",
      readMore: "पूरी कहानी पढ़ें",
    },
    waitlist: {
      title: "प्रतीक्षा सूची में नाम दर्ज करें",
      subtitle: "अपने खेत या किचन गार्डन में रोग निदान ऐप का परीक्षण करने वाले पहले व्यक्ति बनें।",
      fullName: "आपका पूरा नाम",
      email: "ईमेल पता",
      roleLabel: "आप किस प्रकार के उत्पादक हैं?",
      roleOptions: {
        urbanGrower: "शहरी / छत पर बागवानी करने वाले",
        smallFarmer: "पारिवारिक / छोटे किसान",
        greenhouseOperator: "ग्रीनहाउस / पॉलीहाउस संचालक",
        researcher: "कृषि वैज्ञानिक / शोधकर्ता",
        investor: "सतत कृषि निवेशक",
        other: "अन्य कृषि पेशेवर",
      },
      submitButton: "प्रतीक्षा सूची में शामिल हों",
      submitting: "जानकारी जमा हो रही है...",
      successTitle: "आपका नाम दर्ज कर लिया गया है!",
      successDesc: "जल्द ही आपके ईमेल पर ऐप डाउनलोड लिंक और फसल मार्गदर्शिका भेजी जाएगी।",
      errorDesc: "कोई त्रुटि हुई। कृपया सीधे info@prakruty.com पर ईमेल करें।",
      privacyNote: "कोई स्पैम नहीं। हम केवल ऐप अपडेट और उपयोगी कृषि सुझाव भेजते हैं।",
    },
    servicesPage: {
      appHeading: "प्रकृती पौधा रोग निदान ऐप",
      appIntro: "हर किसान के लिए जेब में कृषि वैज्ञानिक। रोग फैलने से पहले ही पत्ती की बीमारी पहचानें।",
      feature1Title: "40+ रोगों की त्वरित पहचान",
      feature1Desc: "झुलसा, रतुआ, चूर्णिल आसिता (पाउडरी मिल्ड्यू) और पोषक तत्वों की कमी की सटीक पहचान।",
      feature2Title: "पर्यावरण-अनुकूल जैविक उपचार",
      feature2Desc: "नीम का तेल, कॉपर सोप, ट्राइकोडर्मा और सुरक्षित जैव-कवकनाशी के सही अनुपात की जानकारी।",
      feature3Title: "100% ऑफलाइन काम",
      feature3Desc: "बिना इंटरनेट या मोबाइल डेटा के फोन पर तुरंत 2.4 सेकंड में परिणाम।",
      feature4Title: "फसल स्वास्थ्य इतिहास",
      feature4Desc: "पिछले स्कैन और तारीखों को रिकॉर्ड करें ताकि यह जांचा जा सके कि उपचार काम कर रहा है या नहीं।",
      cropsHeading: "समर्थित फसलें और पहचाने जाने वाले रोग",
      cropsSub: "/* VERIFY BEFORE LAUNCH: 40+ बीमारियां */ किसी भी फसल पर क्लिक करके जांचें:",
      racksHeading: "मॉड्यूलर वर्टिकल फार्मिंग रैक",
      racksIntro: "शहरी छतों, कंटेनरों और गोदामों के लिए आधुनिक हाइड्रोपोनिक वर्टिकल रैक।",
      waterSaveFigure: "95% तक कम पानी",
      waterSaveSub: "पानी का निरंतर पुनर्चक्रण, रासायनिक बहाव पूरी तरह शून्य।",
      spaceBenefitTitle: "10 गुना स्थान की बचत",
      spaceBenefitDesc: "पारंपरिक खुली खेती की तुलना में प्रति वर्ग मीटर दस गुना अधिक हरी सब्जियां उगाएं।",
      climateBenefitTitle: "मौसम से पूर्ण सुरक्षा",
      climateBenefitDesc: "अत्यधिक गर्मी, ओलावृष्टि, भारी बारिश और कीटों से पूरी सुरक्षा।",
      sizesHeading: "परीक्षण के लिए उपलब्ध रैक आकार",
      size1Name: "छत के लिए स्टार्टर रैक (4 स्तर)",
      size1Desc: "आकार: 1.2 मी चौड़ा × 0.6 मी गहरा × 1.8 मी ऊंचा। 72 पौधों की क्षमता। बालकनी और छत के लिए उत्तम।",
      size2Name: "कंटेनर फार्म (20 फीट / 40 फीट)",
      size2Desc: "तापमान और आर्द्रता नियंत्रित शिपिंग कंटेनर, स्वचालित पोषक तत्व प्रणाली और एलईडी रोशनी।",
      size3Name: "व्यावसायिक गोदाम मॉड्यूल",
      size3Desc: "व्यावसायिक उत्पादन के लिए बड़ा रैक ढांचा, शहर के पास ताजा उत्पादन के लिए अनुकूल।",
      faqHeading: "अक्सर पूछे जाने वाले प्रश्न",
      faqSub: "किसानों और ग्रीनहाउस ऑपरेटरों के व्यावहारिक सवालों के सीधे जवाब।",
    },
    aboutPage: {
      originHeading: "हमारी शुरुआत की कहानी",
      originP1: "प्रकृती की शुरुआत किसी बड़े कॉर्पोरेट दफ्तर में नहीं, बल्कि बैंगलोर की एक 200 वर्ग फुट की छत पर सुबह की धूप में हुई।",
      originP2: "हमारे इंजीनियरों और कृषि वैज्ञानिकों ने अपने खाने के लिए टमाटर, पालक और मिर्च के पौधे लगाए थे। जब झुलसा रोग ने चार दिनों में टमाटर के सारे पौधे सुखा दिए, तब हमें समझ आया कि बीमारी की शुरुआती पहचान कितनी जरूरी है।",
      originP3: "हमने पत्तों के फोटो से पहचान करने वाले मॉडल बनाए। आज वही छोटी सी शुरुआत बिना इंटरनेट चलने वाले एआई मॉडल और हाइड्रोपोनिक वर्टिकल रैक में बदल चुकी है।",
      missionHeading: "हमारा उद्देश्य",
      missionText: "टिकाऊ भोजन उत्पादन को सरल, स्थानीय और सभी के लिए सुलभ बनाना।",
      visionHeading: "हमारी दृष्टि",
      visionText: "एक ऐसा भविष्य जहां किसी भी किसान को फसलों में अंधी दवाओं का छिड़काव न करना पड़े और कम पानी में भरपूर पैदावार मिले।",
      valuesHeading: "हमारे चार मूल सिद्धांत",
      valuesIntro: "वे सिद्धांत जो हमारे हर कोड और हार्डवेयर डिजाइन का आधार हैं।",
      teamHeading: "हमारी टीम",
      teamIntro: "हार्डवेयर निर्माताओं, कृषि वैज्ञानिकों और सॉफ्टवेयर इंजीनियरों का समर्पित समूह।",
    },
    contactPage: {
      heading: "प्रकृती टीम से संपर्क करें",
      intro: "चाहे आप किसान हों, शोधकर्ता हों, ग्रीनहाउस संचालक हों या निवेशक, हम आपसे बात करने के लिए उत्सुक हैं।",
      formRolePrompt: "मेरी भूमिका:",
      nameLabel: "आपका नाम",
      emailLabel: "ईमेल पता",
      messageLabel: "अपनी फसल या सवाल के बारे में बताएं",
      messagePlaceholder: "अपना स्थान, फसल (जैसे टमाटर, हरी सब्जियां), खेत का आकार या रैक के बारे में लिखें।",
      sendButton: "संदेश भेजें",
      sending: "संदेश भेजा जा रहा है...",
      sentSuccess: "संदेश प्राप्त हो गया! हम 24 घंटों के भीतर जवाब देंगे।",
      directContactHeading: "सीधे संपर्क करें",
      directEmail: "info@prakruty.com",
      whatsappButton: "व्हाट्सएप पर चैट करें",
      whatsappNote: "सोमवार से शनिवार, सुबह 9 से शाम 6 बजे तक उपलब्ध।",
    },
    footer: {
      desc: "प्रकृती ऑन-डिवाइस एआई पौधा रोग पहचान उपकरण और वर्टिकल हाइड्रोपोनिक रैक विकसित करती है।",
      quickLinks: "महत्वपूर्ण लिंक",
      products: "समाधान",
      contactHeading: "संपर्क",
      newsletterTitle: "किसान एवं बागवानी समाचार",
      newsletterDesc: "प्राकृतिक कीट नियंत्रण के सुझाव और नए ऐप अपडेट सीधे अपने इनबॉक्स में पाएं।",
      newsletterButton: "सब्सक्राइब करें",
      newsletterPlaceholder: "अपना ईमेल पता लिखें",
      rights: "सर्वाधिकार सुरक्षित। प्रकृती, कृषि-तकनीक समाधान।",
      privacy: "गोपनीयता नीति",
      terms: "सेवा की शर्तें",
    },
  },
};
