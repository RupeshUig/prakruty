/**
 * ESTIMATOR CONFIGURATION - PRAKRUTY VERTICAL FARMING RACK RESOURCE ESTIMATOR
 *
 * =========================================================================================
 * TO CONFIRM WITH CLIENT:
 * 1. Which resource outputs the estimator should show (toggle flags below).
 * 2. The tested empirical numbers behind each placeholder [XX].
 * 3. Whether vertical farming should be shown publicly now or hidden until step 2.
 * 4. Spelling: Always verify "Chhattisgarh".
 * =========================================================================================
 *
 * NOTE: As required, ALL coefficients here are clearly marked placeholders [XX].
 * Do NOT invent real figures. Until the client supplies tested numbers,
 * the UI will display a visible "Sample values, not final" notice.
 */

export interface OutputToggleConfig {
  water: boolean;
  power: boolean;
  floorSpace: boolean;
  expectedYield: boolean;
}

export interface CropCoefficient {
  id: string;
  name: string;
  hindiName: string;
  sampleWaterPerRackPerMonthLiters: number; // Placeholder [XX]
  waterUnit: string;
  waterSourceNote: string;
  waterAsOfDate: string;

  samplePowerPerRackKWhPerMonth: number; // Placeholder [XX]
  powerUnit: string;
  powerSourceNote: string;
  powerAsOfDate: string;

  sampleFloorSpacePerRackSqM: number; // Placeholder [XX]
  floorSpaceUnit: string;
  floorSpaceSourceNote: string;
  floorSpaceAsOfDate: string;

  sampleYieldPerRackKgPerMonth: number; // Placeholder [XX]
  yieldUnit: string;
  yieldSourceNote: string;
  yieldAsOfDate: string;
}

export interface EstimatorConfig {
  // CLIENT TOGGLE: Turn individual outputs on or off based on client decision
  enabledOutputs: OutputToggleConfig;

  // Notice text displayed prominently on estimator
  statusNotice: {
    en: string;
    hi: string;
  };
  disclaimerNote: {
    en: string;
    hi: string;
  };

  // Water savings benchmark comparison (one figure only as required)
  // CLIENT TO CONFIRM: 94.2% versus "up to 95%"
  waterSavingPercentageSingleFigure: string; // e.g., "94.2%" or "95%"
  waterSavingNote: string;

  // Supported crops for the estimator
  crops: CropCoefficient[];
  defaultRackCount: number;
  minRacks: number;
  maxRacks: number;
}

export const ESTIMATOR_CONFIG: EstimatorConfig = {
  // CLIENT TOGGLE: Change true/false to show or hide specific outputs
  enabledOutputs: {
    water: true,        // Toggle Water savings output
    power: true,        // Toggle Power consumption output
    floorSpace: true,   // Toggle Floor space requirement output
    expectedYield: true // Toggle Expected harvest yield output
  },

  statusNotice: {
    en: "Sample values, not final. Pending verified pilot telemetry.",
    hi: "नमूना मान (अंतिम नहीं)। पायलट टेलीमेट्री परीक्षण के अधीन।"
  },

  disclaimerNote: {
    en: "Planning estimate only. Actual results depend on crop, climate and setup.",
    hi: "केवल योजना अनुमान। वास्तविक परिणाम फसल, जलवायु और सेटअप पर निर्भर करते हैं।"
  },

  // CLIENT TO CONFIRM: 94.2% versus "up to 95%"
  waterSavingPercentageSingleFigure: "94.2%",
  waterSavingNote: "CLIENT TO CONFIRM: Single figure chosen (94.2% vs up to 95%). Currently showing 94.2% based on closed-loop recirculating prototype.",

  defaultRackCount: 4,
  minRacks: 1,
  maxRacks: 30,

  crops: [
    {
      id: "leafy-greens",
      name: "Leafy Greens (Lettuce, Spinach, Methi)",
      hindiName: "पत्तेदार सब्जियां (सलाद पत्ता, पालक, मेथी)",
      // PLACEHOLDER COEFFICIENTS [XX]:
      sampleWaterPerRackPerMonthLiters: 45, // [XX] Placeholder
      waterUnit: "litres/month/rack",
      waterSourceNote: "[XX] Internal terrace prototype telemetry vs 900L flood baseline",
      waterAsOfDate: "October 2026",

      samplePowerPerRackKWhPerMonth: 68, // [XX] Placeholder
      powerUnit: "kWh/month/rack",
      powerSourceNote: "[XX] 14h photoperiod on narrow-spectrum LED bars",
      powerAsOfDate: "October 2026",

      sampleFloorSpacePerRackSqM: 0.72, // [XX] Placeholder (1.2m x 0.6m)
      floorSpaceUnit: "sq. metres/rack",
      floorSpaceSourceNote: "[XX] Structural footprint excluding aisle access",
      floorSpaceAsOfDate: "October 2026",

      sampleYieldPerRackKgPerMonth: 18, // [XX] Placeholder
      yieldUnit: "kg/month/rack",
      yieldSourceNote: "[XX] 72-cell 4-tier rack, 28-day harvest rotation",
      yieldAsOfDate: "October 2026"
    },
    {
      id: "culinary-herbs",
      name: "Culinary Herbs (Basil, Coriander, Mint)",
      hindiName: "जड़ी-बूटियां एवं मसाले (तुलसी, धनिया, पुदीना)",
      sampleWaterPerRackPerMonthLiters: 40, // [XX] Placeholder
      waterUnit: "litres/month/rack",
      waterSourceNote: "[XX] Sub-irrigation reservoir loop",
      waterAsOfDate: "October 2026",

      samplePowerPerRackKWhPerMonth: 62, // [XX] Placeholder
      powerUnit: "kWh/month/rack",
      powerSourceNote: "[XX] 12h daily photoperiod",
      powerAsOfDate: "October 2026",

      sampleFloorSpacePerRackSqM: 0.72, // [XX] Placeholder
      floorSpaceUnit: "sq. metres/rack",
      floorSpaceSourceNote: "[XX] Modular single-bay footprint",
      floorSpaceAsOfDate: "October 2026",

      sampleYieldPerRackKgPerMonth: 12, // [XX] Placeholder
      yieldUnit: "kg/month/rack",
      yieldSourceNote: "[XX] Continuous selective cut-and-come-again cycle",
      yieldAsOfDate: "October 2026"
    },
    {
      id: "fruiting-strawberries",
      name: "Fruiting Micro-Crops (Strawberries)",
      hindiName: "फलदार फसलें (स्ट्रॉबेरी)",
      sampleWaterPerRackPerMonthLiters: 65, // [XX] Placeholder
      waterUnit: "litres/month/rack",
      waterSourceNote: "[XX] Higher transpiration during fruiting stage",
      waterAsOfDate: "October 2026",

      samplePowerPerRackKWhPerMonth: 85, // [XX] Placeholder
      powerUnit: "kWh/month/rack",
      powerSourceNote: "[XX] Deep-red supplemental bloom spectrum",
      powerAsOfDate: "October 2026",

      sampleFloorSpacePerRackSqM: 0.72, // [XX] Placeholder
      floorSpaceUnit: "sq. metres/rack",
      floorSpaceSourceNote: "[XX] Standard rack frame with vertical spacing",
      floorSpaceAsOfDate: "October 2026",

      sampleYieldPerRackKgPerMonth: 8, // [XX] Placeholder
      yieldUnit: "kg/month/rack",
      yieldSourceNote: "[XX] Hydroponic runner rotation trials",
      yieldAsOfDate: "October 2026"
    }
  ]
};
