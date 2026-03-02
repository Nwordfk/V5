export enum Tab {
  Indicators = 'Indicators',
  Diseases = 'Diseases',
  MeasureLibrary = 'MeasureLibrary',
  DecisionModel = 'DecisionModel',
  Chatbot = 'Chatbot',
  CaseLibrary = 'CaseLibrary',
  HistoryLibrary = 'HistoryLibrary',
  CaseGenerator = 'CaseGenerator' // New Tab
}

export interface Indicator {
  name: string;
  symbol?: string;
  description: string;
  method: string;
  standard?: string;
  category: 'Structure' | 'Strength' | 'Performance' | 'Material';
}

export interface Disease {
  name: string;
  category: string;
  indicators: string[];
  description: string;
  characteristics: string;
}

export interface ReinforcementMeasure {
  id: string;
  name: string;
  suitability: string[];
  bestFor: string[]; 
  unitCostCNY: number; 
  costIndex: number; 
  timeIndex: number; 
  difficultyIndex: number; 
  description?: string; 
  isNewTech?: boolean;
  // TOPSIS Vectors (0-10 scale)
  technicalReliability: number; 
  durability: number; 
  ecoFriendliness: number;
  // Machinery info for optimization
  requiredMachinery: string[]; 
}

export interface CaseStudy {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  cause: string;
  mechanism: string;
  damageStats: {
    length: number;
    width: number;
    area: number;
    depth: number;
  };
  environment: {
    rainfall: number;
    geology: string;
  };
  measuresUsed: string[];
  lessonsLearned: string[];
  imageUrl?: string;
}

export interface HistoricalCase {
  id: string;
  // Basic & Geometry
  subgradeType: string;
  compaction: number;
  width: number;
  height: number;
  // Environment
  rainfall: number;
  groundWater: number;
  temperature: number;
  load: number;
  // Geology
  rockType: string;
  // Visual
  hasVisualFeatures: boolean; // "Yes" or "No"
  disasterArea: number | null; // Null if "No"
  collapseRatio: number | null;
  settlementLevel: string | null;
  crackDensity: number | null;
  // Outcome
  actualMeasures: string[];
  repairTime: number; // hours
  successRate?: number;
}

export interface PredictionInput {
  // Basic Attributes
  roadLevel: 'highway' | 'first' | 'second';
  subgradeType: 'fill' | 'cut' | 'half';
  rockType: 'granite' | 'clay' | 'soft_rock' | 'sand';
  compaction: number; // % (85-100)
  
  // Geometry
  width: number; // m (Roadbed width)
  height: number; // m (Embankment height or Cut depth)

  // Environmental Conditions
  rainfall: number; // mm (Last 3 days)
  groundWater: number; // m (Depth)
  temperature: number; // °C
  load: number; // 10k times (Equivalent single axle loads, 100kN)

  // Visual Information
  disasterArea: number; // m²
  crackDensity: number; // m/m²
  crackWidth: number; // cm
  collapseRatio: number; // %
  settlementLevel: 'light' | 'medium' | 'heavy';
  selectedDiseases?: string[]; // IDs of selected diseases
}

export interface SegmentInput extends PredictionInput {
  id: string;
  name: string; 
}

export interface MeasureUsage {
  measureId: string;
  measureName: string;
  area: number;
  cost: number;
  time: number; 
}

export interface RepairPrediction {
  disasterType: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  damageLevel: 'A' | 'B' | 'C' | 'D'; 
  recommendedMeasures: (ReinforcementMeasure & { 
    topsisScore: number; 
    reason: string; 
    isCombo?: boolean; 
    comboDetails?: string 
  })[];
  baseManHours: number; // Total man-hours required
  estimatedTime: number; // Adjusted by personnel
  personnelCount: number; // Configurable
  estimatedCost: number; 
  confidence: number;
  factors: { name: string; value: number }[]; 
  timeBreakdown?: { step: string; time: number }[];
  // Optimization Suggestions
  optimization?: {
    suggestedPersonnel: number;
    suggestedMachinery: { name: string; count: number }[];
    optimizedTime: number;
    note: string;
  };
  sciResult?: {
    before: any; // SCICalculationResult
    after: any; // SCICalculationResult
    improvement: number; // %
  };
  indicatorResult?: {
    before: Record<string, number>;
    after: Record<string, number>;
  };
}

export interface SegmentResult extends RepairPrediction {
  segmentId: string;
  segmentName: string;
  measureDetails: MeasureUsage[]; 
}

export interface ProjectResult {
  totalTime: number; 
  totalCost: number;
  criticalSegmentsCount: number;
  segmentResults: SegmentResult[];
  projectMeasureSummary: MeasureUsage[]; 
}