/**
 * ABOUT US CONFIGURATION
 *
 * =========================================================================================
 * TO CONFIRM WITH CLIENT:
 * 1. Where the headline "Engineered for Real Indian Conditions / Technology Built for the Field, Not the Lab"
 *    should live (currently positioned as the About page hero headline).
 * 2. Specific Chhattisgarh districts and crop varieties to list [client to supply].
 * 3. Spelling: Always verify "Chhattisgarh".
 * =========================================================================================
 */

export interface TeamMember {
  name: string;
  role: { en: string; hi: string };
  background: { en: string; hi: string };
  photoSlotLabel: string;
  imageSrc?: string;
}

export interface AboutConfig {
  // PROVISIONAL HEADLINE (pending client decision, kept here for easy changes/moving)
  provisionalHero: {
    headline: {
      en: string;
      hi: string;
    };
    supportingLine: {
      en: string;
      hi: string;
    };
    clientConfirmationNote: string;
  };

  // First Section: "We are a data-driven company."
  firstSection: {
    title: { en: string; hi: string };
    p1: { en: string; hi: string };
    p2: { en: string; hi: string };
  };

  // Chhattisgarh Section: Map, districts, crops, and why we chose here
  chhattisgarhSection: {
    badge: { en: string; hi: string };
    title: { en: string; hi: string };
    whyHereTitle: { en: string; hi: string };
    whyHereDescription: { en: string; hi: string };
    districtsNote: string;
    districtsList: {
      name: string;
      zone: string;
      crops: string[];
      status: string;
    }[];
  };

  // Origin Story: started on a terrace, simple vision classifiers
  originStory: {
    title: { en: string; hi: string };
    p1: { en: string; hi: string };
    p2: { en: string; hi: string };
    p3: { en: string; hi: string };
  };

  // Mission & Vision in plain words (no jargon)
  missionVision: {
    missionTitle: { en: string; hi: string };
    missionText: { en: string; hi: string };
    visionTitle: { en: string; hi: string };
    visionText: { en: string; hi: string };
  };

  // Values as a simple list (4 core values)
  values: {
    num: string;
    title: { en: string; hi: string };
    desc: { en: string; hi: string };
  }[];

  // Team with real photo slots
  team: TeamMember[];

  // Closing CTA
  closingCta: {
    title: { en: string; hi: string };
    desc: { en: string; hi: string };
    dataButtonText: { en: string; hi: string };
    waitlistButtonText: { en: string; hi: string };
  };
}

export const ABOUT_CONFIG: AboutConfig = {
  provisionalHero: {
    headline: {
      en: "Engineered for Real Indian Conditions",
      hi: "भारतीय खेतों की वास्तविक परिस्थितियों के लिए निर्मित"
    },
    supportingLine: {
      en: "Technology Built for the Field, Not the Lab",
      hi: "खेतों के लिए विकसित तकनीक, बंद प्रयोगशालाओं के लिए नहीं"
    },
    clientConfirmationNote: "TO CONFIRM WITH CLIENT: Currently positioned on the About page hero. Can be moved to Home hero or services based on final client preference."
  },

  firstSection: {
    title: {
      en: "We are a data-driven company.",
      hi: "हम डेटा-आधारित कृषि कंपनी हैं।"
    },
    p1: {
      en: "Prakruty collects and analyses agricultural data from farms across Chhattisgarh, and every part of our operation runs there.",
      hi: "प्रकृती छत्तीसगढ़ भर के खेतों से कृषि डेटा एकत्र और विश्लेषण करती है, और हमारे संचालन का हर हिस्सा यहीं से संचालित होता है।"
    },
    p2: {
      en: "From smallholder paddy terraces in Dhamtari to vegetable clusters along the Durg-Raipur belt, our intelligence is grounded in real seasonal field observations, not synthetic laboratory assumptions.",
      hi: "धमतरी के धान के खेतों से लेकर दुर्ग-रायपुर क्षेत्र की सब्जी पट्टियों तक, हमारी तकनीक कृत्रिम प्रयोगशालाओं पर नहीं बल्कि वास्तविक मौसमी टिप्पणियों पर आधारित है।"
    }
  },

  chhattisgarhSection: {
    badge: {
      en: "Rooted in Chhattisgarh",
      hi: "छत्तीसगढ़ में स्थापित"
    },
    title: {
      en: "Why We Chose to Build in Chhattisgarh",
      hi: "हमने छत्तीसगढ़ को क्यों चुना"
    },
    whyHereTitle: {
      en: "The Agro-Climatic Crossroads of Central India",
      hi: "मध्य भारत का कृषि-जलवायु केंद्र"
    },
    whyHereDescription: {
      en: "Chhattisgarh represents the true pulse of Indian smallholder agriculture: rich biodiversity, varied agro-climatic zones ranging from northern hills to central plains and southern plateaus, and acute seasonal shifts between heavy monsoon humidity and dry summer heat. By building our edge models and research hubs here, our tools are proven where tough connectivity and diverse pests matter most.",
      hi: "छत्तीसगढ़ भारतीय लघु किसान कृषि की वास्तविक धड़कन का प्रतिनिधित्व करता है: समृद्ध जैव विविधता, उत्तरी पहाड़ियों से लेकर मध्य मैदानों और बस्तर के पठारों तक विविध जलवायु क्षेत्र, और भारी मानसून से लेकर तीव्र ग्रीष्मकाल तक मौसमी बदलाव। यहां अपने मॉडल विकसित करके हम यह सुनिश्चित करते हैं कि हमारी तकनीक सबसे कठिन परिस्थितियों में भी सटीक काम करे।"
    },
    districtsNote: "[CLIENT TO SUPPLY: Confirm final list of active pilot districts and primary crops]",
    districtsList: [
      {
        name: "Raipur",
        zone: "Central Plains",
        crops: ["Vegetables (Tomato, Brinjal)", "Leafy Greens", "Paddy"],
        status: "Active Field Station & Agronomy Desk"
      },
      {
        name: "Durg",
        zone: "Central Plains / Shivnath Basin",
        crops: ["Chili", "Tomato", "Pulses", "Floriculture"],
        status: "Beta Grower Cohort & Nursery Testing"
      },
      {
        name: "Rajnandgaon",
        zone: "Southern-Western Plateau",
        crops: ["Soybean", "Paddy", "Maize", "Groundnut"],
        status: "Seasonal Leaf Blight Calibration"
      },
      {
        name: "Bilaspur",
        zone: "Northern Plains",
        crops: ["Aromatic Rice", "Tomato", "Okra"],
        status: "Cooperative Field Trials"
      },
      {
        name: "Dhamtari",
        zone: "Mahanadi Basin",
        crops: ["Paddy", "Vegetables", "Guava"],
        status: "Irrigation & Soil Moisture Telemetry"
      },
      {
        name: "Bastar",
        zone: "Southern Plateau & Forest Fringe",
        crops: ["Millets (Kodo, Kutki)", "Indigenous Pulses", "Tubers"],
        status: "Biodiversity & Low-Input Pest Profiling"
      }
    ]
  },

  originStory: {
    title: {
      en: "From a Terrace to Field-Ready Intelligence",
      hi: "एक छत से लेकर खेत तक का सफर"
    },
    p1: {
      en: "Prakruty started on a breezy residential terrace, with a handful of engineers and agronomists growing vegetables in simple wooden boxes. When sudden fungal blight wiped out our tomato plants within four days, we saw firsthand how powerless growers are without fast, local diagnostics.",
      hi: "प्रकृती की शुरुआत एक छत पर लकड़ी के बक्से में सब्जियां उगाने वाले कुछ इंजीनियरों और कृषि वैज्ञानिकों से हुई थी। जब फंगल झुलसा ने चार दिनों में हमारे टमाटर नष्ट कर दिए, तब हमने समझा कि समय पर रोग निदान के बिना किसान कितने असहाय हो जाते हैं।"
    },
    p2: {
      en: "We pointed basic camera vision scripts at infected leaves to distinguish early spot from late blight. Soon, neighboring kitchen gardeners and terrace farmers began bringing us troubled leaves to scan.",
      hi: "हमने संक्रमित पत्तियों पर कैमरे के बुनियादी विज़न मॉडल चलाना शुरू किया ताकि शुरुआती धब्बे और देर से आने वाले झुलसे में अंतर किया जा सके। जल्द ही आसपास के बागवान हमारे पास पत्तियां जांचने लाने लगे।"
    },
    p3: {
      en: "What started as a kitchen-garden experiment has matured into a production edge architecture. Today, our quantized vision models run in 2.4 seconds on basic smartphones without cellular data, powering everyday decisions for growers across Chhattisgarh.",
      hi: "किचन गार्डन से शुरू हुआ यह प्रयोग आज एक मजबूत एज आर्किटेक्चर बन चुका है। आज हमारे मॉडल बिना इंटरनेट साधारण फोन पर 2.4 सेकंड में काम करते हैं और छत्तीसगढ़ के किसानों को सही निर्णय लेने में मदद करते हैं।"
    }
  },

  missionVision: {
    missionTitle: {
      en: "Our Mission",
      hi: "हमारा उद्देश्य"
    },
    missionText: {
      en: "To give every grower instant, practical agricultural intelligence in their own field, eliminating chemical guesswork and protecting harvests with zero jargon and zero dependence on cloud networks.",
      hi: "हर किसान को उनके अपने खेत में त्वरित, व्यावहारिक कृषि सहायता उपलब्ध कराना, रासायनिक दवाओं के अंधाधुंध उपयोग को समाप्त करना और बिना इंटरनेट फसलों की रक्षा करना।"
    },
    visionTitle: {
      en: "Our Vision",
      hi: "हमारी दृष्टि"
    },
    visionText: {
      en: "A future where regional farm data empowers farmers rather than exploiting them, and where sustainable food production is resilient, water-efficient, and accessible to every family farm.",
      hi: "एक ऐसा भविष्य जहां क्षेत्रीय कृषि डेटा किसानों का शोषण करने के बजाय उन्हें सशक्त बनाए, और खाद्य उत्पादन पानी की बचत के साथ हर परिवार के लिए सुलभ हो।"
    }
  },

  values: [
    {
      num: "01",
      title: {
        en: "Ecological Integrity",
        hi: "पारिस्थितिक अखंडता"
      },
      desc: {
        en: "Zero chemical runoff, biological remedies, and circular nutrient loops. We never recommend synthetic quick-fixes that leach into local groundwater or damage beneficial soil microbiomes.",
        hi: "शून्य रासायनिक बहाव, जैविक उपचार और पोषक तत्वों का चक्रीय उपयोग। हम ऐसे किसी उत्पाद का समर्थन नहीं करते जो भूजल को दूषित करे या मिट्टी के लाभकारी सूक्ष्मजीवों को नष्ट करे।"
      }
    },
    {
      num: "02",
      title: {
        en: "Practical On-Device Intelligence (Works Without Stable Internet)",
        hi: "व्यावहारिक ऑन-डिवाइस बुद्धिमत्ता (बिना इंटरनेट के कार्यक्षम)"
      },
      desc: {
        en: "Agricultural software must not require high-speed LTE or 5G connectivity. Our vision models run directly inside phone memory, functional in remote valleys, deep furrows, and offline fields.",
        hi: "कृषि सॉफ्टवेयर को तेज इंटरनेट की आवश्यकता नहीं होनी चाहिए। हमारे मॉडल सीधे फोन की मेमोरी में चलते हैं, ताकि नेटवर्क विहीन सुदूर खेतों में भी तुरंत परिणाम मिल सके।"
      }
    },
    {
      num: "03",
      title: {
        en: "Co-Designing with Farmers",
        hi: "किसानों के साथ सह-निर्माण"
      },
      desc: {
        en: "We don't develop tools in isolation. Every diagnosis screen, every organic recipe recommendation, and every hardware shelf spacing is tested and refined directly with Chhattisgarh growers.",
        hi: "हम बंद कमरों में तकनीक नहीं बनाते। हर स्क्रीन, जैविक उपचार का सुझाव और हार्डवेयर का आकार छत्तीसगढ़ के किसानों के साथ खेत में परखकर सुधारा जाता है।"
      }
    },
    {
      num: "04",
      title: {
        en: "Responsible Data Use",
        hi: "जिम्मेदार डेटा उपयोग"
      },
      desc: {
        en: "Farm data belongs to the farmer who produced it. Scans remain strictly local to the device unless the grower explicitly consents to anonymized regional pest surveillance. We never monetize, sell, or trade individual farm data.",
        hi: "खेत का डेटा उसी किसान का है जिसने इसे बनाया। जब तक किसान सहमति न दे, डेटा फोन में ही रहता है। हम कभी भी किसी किसान का व्यक्तिगत डेटा नहीं बेचते।"
      }
    }
  ],

  team: [
    {
      name: "Dr. Ananya Rao",
      role: {
        en: "Lead Plant Pathologist & Agronomist",
        hi: "मुख्य पादप रोग विशेषज्ञ एवं कृषि वैज्ञानिक"
      },
      background: {
        en: "Ph.D. in Botanical Pathology. 11+ years diagnosing foliar fungal and bacterial blights across Central India and Maharashtra.",
        hi: "पादप रोग विज्ञान में पीएचडी। मध्य भारत और महाराष्ट्र में फंगल और बैक्टीरियल रोगों के निदान में 11 वर्षों का अनुभव।"
      },
      photoSlotLabel: "Portrait: Dr. Ananya Rao inspecting Chhattisgarh paddy leaf specimens",
      imageSrc: "/farmer_sunita.jpg"
    },
    {
      name: "Vikram Shenoy",
      role: {
        en: "Hardware Systems & Hydroponics Lead",
        hi: "हार्डवेयर सिस्टम्स एवं हाइड्रोपोनिक्स प्रमुख"
      },
      background: {
        en: "M.Tech Mechanical Systems. Designed closed-loop nutrient plumbing manifolds, thermal LED dissipation channels, and modular vertical racks.",
        hi: "मैकेनिकल सिस्टम्स में एम.टेक। क्लोज्ड-लूप पोषक तत्व पाइपलाइन और मॉड्यूलर वर्टicle रैक के डिजाइन विशेषज्ञ।"
      },
      photoSlotLabel: "Portrait: Vikram Shenoy calibrating rack telemetry sensors",
      imageSrc: "/farmer_arvind.jpg"
    },
    {
      name: "Pranav Deshmukh",
      role: {
        en: "On-Device AI & Vision Systems",
        hi: "ऑन-डिवाइस एआई एवं कंप्यूटर विज़न इंजीनियर"
      },
      background: {
        en: "Specialist in edge machine learning and quantization. Compressed complex vision architectures into 14MB local weights executing in 2.4s.",
        hi: "एज मशीन लर्निंग विशेषज्ञ। जटिल मॉडलों को 14MB के हल्के वजन में संकुचित किया जो 2.4 सेकंड में ऑफलाइन चलते हैं।"
      },
      photoSlotLabel: "Portrait: Pranav Deshmukh testing phone camera pipeline",
      imageSrc: "/farmer_ramesh.jpg"
    },
    {
      name: "Meera Kulkarni",
      role: {
        en: "Farmer Co-Design & Regional Outreach Lead",
        hi: "किसान सह-डिजाइन एवं क्षेत्रीय विस्तार प्रमुख"
      },
      background: {
        en: "Former agricultural cooperative coordinator. Coordinates participatory field testing with smallholder farm cohorts across Chhattisgarh districts.",
        hi: "पूर्व कृषि सहकारी समन्वयक। छत्तीसगढ़ के विभिन्न जिलों में किसान समूहों के साथ फील्ड टेस्टिंग का नेतृत्व करती हैं।"
      },
      photoSlotLabel: "Portrait: Meera Kulkarni conducting field trials with women farmers",
      imageSrc: "/farmer_sunita.jpg"
    }
  ],

  closingCta: {
    title: {
      en: "Join us in transforming regional agriculture",
      hi: "क्षेत्रीय कृषि के परिवर्तन में हमारे साथ जुड़ें"
    },
    desc: {
      en: "Whether you represent a farming cooperative, research institute, ag-tech organization, or are an active grower in Chhattisgarh, let's collaborate.",
      hi: "चाहे आप किसान सहकारी समिति, अनुसंधान संस्थान या छत्तीसगढ़ के प्रगतिशील किसान हों, आइए मिलकर काम करें।"
    },
    dataButtonText: {
      en: "Talk to us about data",
      hi: "डेटा पर हमसे बात करें"
    },
    waitlistButtonText: {
      en: "Join the app waitlist",
      hi: "ऐप प्रतीक्षा सूची में शामिल हों"
    }
  }
};
