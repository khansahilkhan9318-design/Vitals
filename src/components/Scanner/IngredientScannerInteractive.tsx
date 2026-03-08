import React, { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import ScanMethodSelector from './ScanMethodSelector';
import BarcodeScanner from './BarcodeScanner';
import ManualEntry from './ManualEntry';
import ImageUpload from './ImageUpload';
import AnalysisResults from './AnalysisResults';
import ScanHistory from './ScanHistory';
import MealAnalysisInteractive from '../MealAnalysis/MealAnalysisInteractive';
import UploadMedicalReportInteractive from '../MedicalReport/UploadMedicalReportInteractive';
import { analyzeIngredients } from '../../services/geminiService';

interface NutritionalInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
}

interface Allergen {
  name: string;
  severity: 'high' | 'medium' | 'low';
}

interface Alternative {
  name: string;
  reason: string;
}

interface AnalysisData {
  productName: string;
  productImage: string;
  productImageAlt: string;
  brand: string;
  category: string;
  ingredients: string[];
  nutritionalInfo: NutritionalInfo;
  allergens: Allergen[];
  healthScore: number;
  compatibility: 'safe' | 'caution' | 'avoid';
  compatibilityReason: string;
  alternatives: Alternative[];
  dietaryFlags: string[];
}

const IngredientScannerInteractive = () => {
  const [selectedMethod, setSelectedMethod] = useState<'barcode' | 'manual' | 'image' | 'meal' | 'report'>('meal');
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const mockAnalysisData: Record<string, AnalysisData> = {
    default: {
      productName: 'Organic Whole Wheat Bread',
      productImage: "https://picsum.photos/seed/bread/800/800",
      productImageAlt: 'Whole wheat bread',
      brand: 'Nature\'s Best',
      category: 'Bakery - Bread',
      ingredients: [
        'Whole Wheat Flour',
        'Water',
        'Yeast',
        'Salt',
        'Honey',
        'Olive Oil',
        'Wheat Gluten',
        'Vinegar'
      ],
      nutritionalInfo: {
        calories: 120,
        protein: 5,
        carbs: 22,
        fat: 2,
        fiber: 4,
        sugar: 3
      },
      allergens: [
        { name: 'Contains Gluten (Wheat)', severity: 'high' }
      ],
      healthScore: 78,
      compatibility: 'safe',
      compatibilityReason:
        'This product is biologically compatible with your profile. High fiber content supports your metabolic goals, though gluten presence is noted for your sensitivity profile.',
      alternatives: [
        {
          name: 'Gluten-Free Multigrain Bread',
          reason: 'Suitable for gluten-sensitive individuals with similar nutritional profile'
        },
        {
          name: 'Sprouted Grain Bread',
          reason: 'Higher protein content and easier to digest'
        }
      ],
      dietaryFlags: ['Vegetarian', 'Contains Gluten', 'No Artificial Preservatives']
    },
    sugar: {
      productName: 'Refined White Sugar',
      productImage: "https://picsum.photos/seed/sugar/800/800",
      productImageAlt: 'White sugar',
      brand: 'Sweet Valley',
      category: 'Sweeteners',
      ingredients: ['Refined Cane Sugar'],
      nutritionalInfo: {
        calories: 387,
        protein: 0,
        carbs: 100,
        fat: 0,
        fiber: 0,
        sugar: 100
      },
      allergens: [],
      healthScore: 25,
      compatibility: 'caution',
      compatibilityReason:
        'High glycemic impact detected. This ingredient may cause insulin spikes that conflict with your current metabolic stabilization goals.',
      alternatives: [
        {
          name: 'Stevia',
          reason: 'Zero-calorie natural sweetener with no blood sugar impact'
        },
        {
          name: 'Monk Fruit',
          reason: 'Natural sweetener with zero glycemic index'
        }
      ],
      dietaryFlags: ['Vegan', 'Gluten-Free', 'High Glycemic']
    },
    milk: {
      productName: 'Full Cream Milk',
      productImage: "https://picsum.photos/seed/milk/800/800",
      productImageAlt: 'Fresh milk',
      brand: 'Dairy Fresh',
      category: 'Dairy Products',
      ingredients: ['Pasteurized Full Cream Milk', 'Vitamin D3'],
      nutritionalInfo: {
        calories: 150,
        protein: 8,
        carbs: 12,
        fat: 8,
        fiber: 0,
        sugar: 12
      },
      allergens: [
        { name: 'Contains Milk/Dairy', severity: 'high' },
        { name: 'Contains Lactose', severity: 'medium' }
      ],
      healthScore: 65,
      compatibility: 'avoid',
      compatibilityReason:
        'Clinical conflict detected. Your profile indicates lactose intolerance; this product will likely cause digestive inflammation.',
      alternatives: [
        {
          name: 'Almond Milk',
          reason: 'Lactose-free with similar calcium content'
        },
        {
          name: 'Oat Milk',
          reason: 'Creamy texture, lactose-free, and environmentally friendly'
        }
      ],
      dietaryFlags: ['Vegetarian', 'Contains Dairy', 'Contains Lactose']
    }
  };

  const handleBarcodeComplete = async (barcode: string) => {
    setIsAnalyzing(true);
    try {
      const profileRes = await fetch('/api/profile');
      const userContext = await profileRes.json();
      const result = await analyzeIngredients({ text: `Barcode: ${barcode}` }, userContext);
      setAnalysisData(result);
    } catch (error) {
      console.error(error);
      alert("Analysis failed.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleManualSearch = async (ingredient: string) => {
    setIsAnalyzing(true);
    try {
      const profileRes = await fetch('/api/profile');
      const userContext = await profileRes.json();
      const result = await analyzeIngredients({ text: ingredient }, userContext);
      setAnalysisData(result);
    } catch (error) {
      console.error(error);
      alert("Analysis failed.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleImageAnalyze = async (imageUrl: string) => {
    setIsAnalyzing(true);
    try {
      const profileRes = await fetch('/api/profile');
      const userContext = await profileRes.json();
      const result = await analyzeIngredients({ image: imageUrl }, userContext);
      setAnalysisData(result);
    } catch (error) {
      console.error(error);
      alert("Analysis failed.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleNewScan = () => {
    setAnalysisData(null);
    setIsAnalyzing(false);
  };

  const handleHistoryItemClick = (item: any) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setAnalysisData(mockAnalysisData.default);
      setIsAnalyzing(false);
    }, 1000);
  };

  return (
    <div className="space-y-12">
      {!analysisData && !isAnalyzing && (
        <>
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-[#1F2937] tracking-tight">Ingredient Intelligence</h1>
            <p className="text-[#6B7280] font-medium max-w-2xl mx-auto leading-relaxed">
              Analyze ingredients through clinical-grade barcode scanning, manual entry, or visual recognition for personalized biological insights.
            </p>
          </div>
          
          <ScanMethodSelector selectedMethod={selectedMethod} onMethodChange={setSelectedMethod} />
          
          <div className="mt-12">
            {selectedMethod === 'meal' && <MealAnalysisInteractive />}
            {selectedMethod === 'report' && <UploadMedicalReportInteractive />}
            {selectedMethod === 'barcode' && <BarcodeScanner onScanComplete={handleBarcodeComplete} />}
            {selectedMethod === 'manual' && <ManualEntry onSearch={handleManualSearch} />}
            {selectedMethod === 'image' && <ImageUpload onImageAnalyze={handleImageAnalyze} />}
          </div>
          
          <ScanHistory onItemClick={handleHistoryItemClick} />
        </>
      )}

      {isAnalyzing && (
        <div className="flex flex-col items-center justify-center py-32 space-y-8">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-[#F5F9FF] rounded-full"></div>
            <div className="absolute inset-0 w-24 h-24 border-4 border-[#2F6BFF] rounded-full border-t-transparent animate-spin"></div>
            <Sparkles className="absolute inset-0 m-auto text-[#2F6BFF] w-8 h-8 animate-pulse" />
          </div>
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-[#1F2937] tracking-tight">Processing Bio-Data</h2>
            <p className="text-[#6B7280] font-medium">Cross-referencing ingredients with your clinical profile...</p>
          </div>
        </div>
      )}

      {analysisData && !isAnalyzing && (
        <AnalysisResults data={analysisData} onNewScan={handleNewScan} />
      )}
    </div>
  );
};

export default IngredientScannerInteractive;
