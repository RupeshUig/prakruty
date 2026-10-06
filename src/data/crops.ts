export interface DiseaseItem {
  id: string;
  name: string;
  scientificName: string;
  matchRate: string; // e.g. "94.8%"
  severity: "low" | "medium" | "high" | "healthy";
  symptoms: string;
  ecoTreatment: string;
  image?: string;
}

export interface CropCategory {
  id: string;
  cropName: string;
  hindiName: string;
  totalDiseasesDetected: number;
  diseases: DiseaseItem[];
}

export interface LeafHotspot {
  id: string;
  title: string;
  hindiTitle: string;
  xPercent: number; // Position on leaf image
  yPercent: number;
  diseaseName: string;
  matchRate: string; // /* VERIFY BEFORE LAUNCH: 94.8% match example */
  timeToResult: string; // /* VERIFY BEFORE LAUNCH: 2.4 seconds */
  severity: "high" | "medium" | "healthy";
  symptomNote: string;
  treatment: string;
  organicRecipe: string;
}

export const LEAF_HOTSPOTS: LeafHotspot[] = [
  {
    id: "spot-1",
    title: "Late Blight Lesion",
    hindiTitle: "पछेती झुलसा का धब्बा",
    xPercent: 38,
    yPercent: 32,
    diseaseName: "Tomato Late Blight",
    matchRate: "94.8%", /* VERIFY BEFORE LAUNCH: 94.8% match example */
    timeToResult: "2.4 seconds", /* VERIFY BEFORE LAUNCH: 2.4 seconds */
    severity: "high",
    symptomNote: "Water-soaked dark lesions spreading rapidly across leaf tips during moist weather.",
    treatment: "Apply copper soap or bio-fungicide (Trichoderma viride)",
    organicRecipe: "Mix 15ml copper octanoate soap in 4.5 litres of rainwater. Spray early morning on both sides of leaves. Prune infected stems with sterilized shears.",
  },
  {
    id: "spot-2",
    title: "Early Blight Ring",
    hindiTitle: "अगेती झुलसा का छल्ला",
    xPercent: 62,
    yPercent: 48,
    diseaseName: "Alternaria Early Leaf Spot",
    matchRate: "89.4%",
    timeToResult: "2.3 seconds",
    severity: "medium",
    symptomNote: "Concentric brown 'target-board' rings with yellowing margins on mature lower leaves.",
    treatment: "Cold-pressed Neem Oil + Potassium Bicarbonate",
    organicRecipe: "Dissolve 5ml neem oil and 2g baking soda in 1 litre water with 2 drops mild soap. Spray every 7 days.",
  },
  {
    id: "spot-3",
    title: "Rust Pustule",
    hindiTitle: "रतुआ का धब्बा",
    xPercent: 28,
    yPercent: 65,
    diseaseName: "Puccinia Leaf Rust",
    matchRate: "92.1%",
    timeToResult: "2.5 seconds",
    severity: "medium",
    symptomNote: "Raised powdery orange-brown spore pustules beneath the leaf surface.",
    treatment: "Bio-fungicide or wettable sulfur dusting",
    organicRecipe: "Dust finely ground agricultural sulfur in early morning while leaves are still dewy. Keep leaves aerated.",
  },
  {
    id: "spot-4",
    title: "Healthy Leaf Margin",
    hindiTitle: "स्वस्थ पत्ती का भाग",
    xPercent: 74,
    yPercent: 76,
    diseaseName: "Healthy Tissue (Optimum Health)",
    matchRate: "99.1%",
    timeToResult: "2.1 seconds",
    severity: "healthy",
    symptomNote: "Firm cell turgidity, deep chlorophyll green, no fungal spores or necrosis.",
    treatment: "No corrective treatment needed",
    organicRecipe: "Continue normal balanced compost tea feeding. Maintain good spacing for morning sunlight.",
  },
];

/* VERIFY BEFORE LAUNCH: 40+ leaf diseases across supported crops */
export const SUPPORTED_CROPS: CropCategory[] = [
  {
    id: "tomato",
    cropName: "Tomato",
    hindiName: "टमाटर",
    totalDiseasesDetected: 7,
    diseases: [
      {
        id: "tom-late-blight",
        name: "Tomato Late Blight",
        scientificName: "Phytophthora infestans",
        matchRate: "94.8%",
        severity: "high",
        symptoms: "Water-soaked dark lesions spreading rapidly across foliage.",
        ecoTreatment: "Copper soap spray or Trichoderma bio-fungicide.",
      },
      {
        id: "tom-early-blight",
        name: "Early Blight",
        scientificName: "Alternaria solani",
        matchRate: "91.2%",
        severity: "medium",
        symptoms: "Brown spots with concentric rings surrounded by yellow chlorosis.",
        ecoTreatment: "Neem seed extract (5%) or baking soda spray.",
      },
      {
        id: "tom-septoria",
        name: "Septoria Leaf Spot",
        scientificName: "Septoria lycopersici",
        matchRate: "88.6%",
        severity: "medium",
        symptoms: "Small circular spots with dark brown margins and grey centres.",
        ecoTreatment: "Remove bottom leaves, apply compost tea soil drench.",
      },
      {
        id: "tom-bacterial-spot",
        name: "Bacterial Spot",
        scientificName: "Xanthomonas campestris",
        matchRate: "86.4%",
        severity: "high",
        symptoms: "Small greasy water-soaked spots turning black with yellow halo.",
        ecoTreatment: "Copper hydroxide spray, avoid overhead sprinkler watering.",
      },
    ],
  },
  {
    id: "potato",
    cropName: "Potato",
    hindiName: "आलू",
    totalDiseasesDetected: 5,
    diseases: [
      {
        id: "pot-late-blight",
        name: "Potato Late Blight",
        scientificName: "Phytophthora infestans",
        matchRate: "95.1%",
        severity: "high",
        symptoms: "Dark necrotic spots on leaves and stems with white mold underneath.",
        ecoTreatment: "Preventive bio-fungicide before heavy monsoon drizzle.",
      },
      {
        id: "pot-early-blight",
        name: "Potato Early Blight",
        scientificName: "Alternaria solani",
        matchRate: "90.7%",
        severity: "medium",
        symptoms: "Target-board spots on older leaves, premature leaf drop.",
        ecoTreatment: "Neem cake soil amendment and copper spray.",
      },
    ],
  },
  {
    id: "apple",
    cropName: "Apple",
    hindiName: "सेब",
    totalDiseasesDetected: 4,
    diseases: [
      {
        id: "app-scab",
        name: "Apple Scab",
        scientificName: "Venturia inaequalis",
        matchRate: "93.4%",
        severity: "high",
        symptoms: "Olive-green to black velvety spots on leaves and fruit skin.",
        ecoTreatment: "Lime sulfur spray during bud break, rake fallen autumn leaves.",
      },
      {
        id: "app-rust",
        name: "Cedar Apple Rust",
        scientificName: "Gymnosporangium juniperi-virginianae",
        matchRate: "92.0%",
        severity: "medium",
        symptoms: "Bright yellow-orange spots on upper leaf surface.",
        ecoTreatment: "Sulfur bio-spray, clear nearby wild cedar hosts.",
      },
    ],
  },
  {
    id: "corn",
    cropName: "Maize / Corn",
    hindiName: "मक्का",
    totalDiseasesDetected: 5,
    diseases: [
      {
        id: "corn-common-rust",
        name: "Common Rust",
        scientificName: "Puccinia sorghi",
        matchRate: "94.0%",
        severity: "medium",
        symptoms: "Golden brown to dark red pustules scattered across leaves.",
        ecoTreatment: "Ensure adequate crop spacing and apply bio-fungicide early.",
      },
      {
        id: "corn-leaf-blight",
        name: "Northern Corn Leaf Blight",
        scientificName: "Exserohilum turcicum",
        matchRate: "89.5%",
        severity: "high",
        symptoms: "Long cigar-shaped grey-green lesions across leaf veins.",
        ecoTreatment: "Crop rotation with legumes, remove old stalk debris.",
      },
    ],
  },
  {
    id: "rice",
    cropName: "Rice / Paddy",
    hindiName: "धान",
    totalDiseasesDetected: 6,
    diseases: [
      {
        id: "rice-blast",
        name: "Rice Blast",
        scientificName: "Magnaporthe oryzae",
        matchRate: "92.8%",
        severity: "high",
        symptoms: "Spindle-shaped lesions with ash-grey centers and brownish margins.",
        ecoTreatment: "Seed treatment with Pseudomonas fluorescens, balanced nitrogen.",
      },
      {
        id: "rice-brown-spot",
        name: "Brown Spot",
        scientificName: "Bipolaris oryzae",
        matchRate: "88.9%",
        severity: "medium",
        symptoms: "Oval brown spots with grey or whitish centers.",
        ecoTreatment: "Zinc & potassium soil replenishment, organic seed soak.",
      },
    ],
  },
  {
    id: "cotton",
    cropName: "Cotton",
    hindiName: "कपास",
    totalDiseasesDetected: 5,
    diseases: [
      {
        id: "cot-bacterial-blight",
        name: "Bacterial Blight",
        scientificName: "Xanthomonas citri pv. malvacearum",
        matchRate: "91.5%",
        severity: "high",
        symptoms: "Angular water-soaked leaf spots bounded by veinlets.",
        ecoTreatment: "Copper oxychloride spray mixed with streptocycline alternative.",
      },
      {
        id: "cot-alternaria",
        name: "Alternaria Leaf Spot",
        scientificName: "Alternaria macrospora",
        matchRate: "87.3%",
        severity: "medium",
        symptoms: "Brown necrotic lesions with purple margins.",
        ecoTreatment: "Neem seed kernel extract (NSKE 5%) spray.",
      },
    ],
  },
  {
    id: "chili",
    cropName: "Chili Pepper",
    hindiName: "मिर्च",
    totalDiseasesDetected: 4,
    diseases: [
      {
        id: "chi-anthracnose",
        name: "Anthracnose Dieback",
        scientificName: "Colletotrichum capsici",
        matchRate: "93.1%",
        severity: "high",
        symptoms: "Sunken necrotic circular spots with concentric rings on pods and leaves.",
        ecoTreatment: "Trichoderma viride seed and foliage spray.",
      },
      {
        id: "chi-powdery-mildew",
        name: "Powdery Mildew",
        scientificName: "Leveillula taurica",
        matchRate: "90.2%",
        severity: "medium",
        symptoms: "White powdery fungal patches on leaf undersides, leaves curl up.",
        ecoTreatment: "Wettable sulfur spray (2g/L) or diluted milk spray (1:9 ratio).",
      },
    ],
  },
  {
    id: "grape",
    cropName: "Grapevine",
    hindiName: "अंगूर",
    totalDiseasesDetected: 4,
    diseases: [
      {
        id: "grp-downy-mildew",
        name: "Downy Mildew",
        scientificName: "Plasmopara viticola",
        matchRate: "94.2%",
        severity: "high",
        symptoms: "Yellow oily spots on top of leaves, white cottony growth underneath.",
        ecoTreatment: "Bordeaux mixture or copper octanoate spray.",
      },
      {
        id: "grp-powdery-mildew",
        name: "Powdery Mildew",
        scientificName: "Erysiphe necator",
        matchRate: "91.0%",
        severity: "medium",
        symptoms: "Grey-white dusty coating on young leaves and grape clusters.",
        ecoTreatment: "Potassium bicarbonate spray, prune leaves for airflow.",
      },
    ],
  },
];

export interface FAQItem {
  question: string;
  hindiQuestion: string;
  answer: string;
  hindiAnswer: string;
  category: "app" | "hardware" | "general";
}

export const FAQS: FAQItem[] = [
  {
    category: "app",
    question: "Does the app truly work when I have zero mobile network or WiFi?",
    hindiQuestion: "क्या ऐप वास्तव में तब भी काम करता है जब मोबाइल नेटवर्क या वाई-फाई बिल्कुल न हो?",
    answer: "Yes. The plant vision model runs directly on your smartphone processor. Once downloaded during setup, you do not need 4G, 5G, or WiFi to photograph a leaf and see the diagnosis. It works deep inside rural fields, basements, or valleys.",
    hindiAnswer: "हां। पौधा पहचान मॉडल सीधे आपके स्मार्टफोन प्रोसेसर पर चलता है। पहली बार ऐप डाउनलोड होने के बाद, पत्ती की जांच के लिए 4G, 5G या वाई-फाई की जरूरत नहीं होती। यह खेतों के सुदूर कोनों में भी तुरंत काम करता है।",
  },
  {
    category: "app",
    question: "How fast do I get a diagnosis on a basic smartphone?",
    hindiQuestion: "साधारण स्मार्टफोन पर कितनी देर में परिणाम मिलता है?",
    answer: "/* VERIFY BEFORE LAUNCH: 2.4 seconds */ On average, the diagnosis completes in about 2.4 seconds on a standard Android phone. You will see the disease name, confidence match, and safe organic remedy immediately.",
    hindiAnswer: "/* VERIFY BEFORE LAUNCH: 2.4 seconds */ औसतन 2.4 सेकंड में एक सामान्य एंड्रॉइड फोन पर परिणाम आ जाता है। आपको तुरंत बीमारी का नाम, प्रतिशत मिलान और जैविक उपचार मिल जाता है।",
  },
  {
    category: "app",
    question: "Are the treatment recommendations safe for organic farming?",
    hindiQuestion: "क्या बताए गए उपचार जैविक खेती के लिए सुरक्षित हैं?",
    answer: "Yes. Our agronomists focus strictly on eco-friendly, biological controls: neem oil emulsions, copper soaps, trichoderma biocontrol, sulfur dust, and compost teas. We do not promote heavy synthetic chemicals that pollute groundwater.",
    hindiAnswer: "हां। हमारे कृषि वैज्ञानिक केवल पर्यावरण-अनुकूल जैविक उपायों की सलाह देते हैं: नीम तेल, कॉपर सोप, ट्राइकोडर्मा और कम्पोस्ट टी। हम भूजल को दूषित करने वाले भारी रासायनिक कीटनाशकों का प्रचार नहीं करते।",
  },
  {
    category: "hardware",
    question: "How do your vertical farming racks save up to 95% water?",
    hindiQuestion: "आपके वर्टिकल फार्मिंग रैक 95% तक पानी कैसे बचाते हैं?",
    answer: "/* VERIFY BEFORE LAUNCH: 94.2% / 95% water savings */ Traditional field irrigation loses most water to soil evaporation and deep drainage runoff. Our vertical racks use a closed-loop hydroponic plumbing system where water continuously recirculates through root channels. Only the water transpired by the crop is consumed.",
    hindiAnswer: "पारंपरिक खुली खेती में अधिकांश पानी वाष्पीकरण और जमीन में बहकर बर्बाद हो जाता है। हमारे वर्टिकल रैक एक बंद हाइड्रोपोनिक चक्र का उपयोग करते हैं जिसमें पानी जड़ों में लगातार घूमता रहता है। केवल पौधों द्वारा सोखा गया पानी ही खर्च होता है।",
  },
  {
    category: "hardware",
    question: "Can I install a vertical farming rack on a home terrace or in a shipping container?",
    hindiQuestion: "क्या मैं इसे घर की छत पर या शिपिंग कंटेनर में लगा सकता हूँ?",
    answer: "Yes. Our racks are modular. The 4-tier terrace starter rack measures 1.2m wide by 0.6m deep and plugs into standard 220V household electricity. For commercial growers, our container modules fit standard 20ft or 40ft insulated shipping containers.",
    hindiAnswer: "हां। हमारे रैक मॉड्यूलर हैं। 4-स्तरीय छत स्टार्टर रैक 1.2 मीटर चौड़ा और 0.6 मीटर गहरा है और सामान्य घरेलू बिजली पर चलता है। व्यावसायिक उत्पादकों के लिए 20 या 40 फीट के शिपिंग कंटेनर मॉड्यूल उपलब्ध हैं।",
  },
  {
    category: "general",
    question: "When will the app and hardware racks become publicly available?",
    hindiQuestion: "ऐप और हार्डवेयर रैक आम लोगों के लिए कब उपलब्ध होंगे?",
    answer: "The diagnosis app is currently in closed beta testing with selected grower cooperatives in India. The vertical racks are in prototype hardware R&D. By joining the waitlist, you get priority invitation to the beta app release and early access to hardware info-packs.",
    hindiAnswer: "निदान ऐप वर्तमान में भारत की चुनिंदा किसान सहकारी समितियों के साथ बंद बीटा परीक्षण में है। वर्टिकल रैक अनुसंधान चरण में हैं। प्रतीक्षा सूची में शामिल होकर आप सबसे पहले ऐप और रैक की जानकारी प्राप्त कर सकते हैं।",
  },
];
