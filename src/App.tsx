import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, 
  Camera, 
  FileText, 
  History, 
  User, 
  ChevronRight, 
  Upload, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  Plus,
  Search,
  Zap,
  ShieldCheck,
  BarChart3,
  Scale,
  Target,
  LayoutDashboard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, Biomarker, FoodLog, FoodAnalysis } from './types';
import BodyGoalsInteractive from './components/BodyGoals/BodyGoalsInteractive';
import DashboardInteractive from './components/Dashboard/DashboardInteractive';
import HealthHistoryInteractive from './components/History/HealthHistoryInteractive';
import IngredientScannerInteractive from './components/Scanner/IngredientScannerInteractive';
import UploadMedicalReportInteractive from './components/MedicalReport/UploadMedicalReportInteractive';
import UserProfileInteractive from './components/Profile/UserProfileInteractive';
import NotFound from './components/NotFound';
import Header from './components/common/Header';
import MedicalDisclaimerBanner from './components/common/MedicalDisclaimerBanner';
import QuickActionMenu from './components/common/QuickActionMenu';

const ZYVAA_THEME = {
  bg: 'bg-[#F8FAFC]',
  card: 'bg-white',
  accent: 'text-[#0D7A6D]',
  accentBg: 'bg-[#0D7A6D]',
  border: 'border-[#E2E8F0]',
  textMuted: 'text-[#6B7280]',
  textPrimary: 'text-[#1F2937]'
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'scan' | 'report' | 'history' | 'profile' | 'goals'>('dashboard');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [biomarkers, setBiomarkers] = useState<Biomarker[]>([]);
  const [logs, setLogs] = useState<FoodLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<FoodAnalysis | null>(null);
  const [showProfileSetup, setShowProfileSetup] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, logsRes] = await Promise.all([
        fetch('/api/profile'),
        fetch('/api/logs')
      ]);
      const profileData = await profileRes.json();
      const logsData = await logsRes.json();
      
      if (profileData.profile) {
        setProfile({
          ...profileData.profile,
          conditions: JSON.parse(profileData.profile.conditions || '[]'),
          allergies: JSON.parse(profileData.profile.allergies || '[]'),
          dietary_restrictions: JSON.parse(profileData.profile.dietary_restrictions || '[]')
        });
        setShowProfileSetup(false);
      } else {
        setShowProfileSetup(true);
      }
      setBiomarkers(profileData.biomarkers || []);
      setLogs(logsData || []);
    } catch (err) {
      console.error("Error fetching data", err);
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      age: Number(formData.get('age')),
      gender: formData.get('gender'),
      height: Number(formData.get('height')),
      weight: Number(formData.get('weight')),
      conditions: formData.get('conditions')?.toString().split(',').map(s => s.trim()).filter(Boolean) || [],
      allergies: formData.get('allergies')?.toString().split(',').map(s => s.trim()).filter(Boolean) || [],
      dietary_restrictions: formData.get('dietary_restrictions')?.toString().split(',').map(s => s.trim()).filter(Boolean) || []
    };

    setLoading(true);
    try {
      await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      await fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFoodScan = async (file: File) => {
    setLoading(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const res = await fetch('/api/analyze-food', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ foodImage: reader.result })
        });
        const data = await res.json();
        setAnalysis(data);
        fetchData(); // Refresh logs
      };
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReportUpload = async (file: File) => {
    setLoading(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const res = await fetch('/api/analyze-report', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageData: reader.result })
        });
        await res.json();
        fetchData(); // Refresh biomarkers
        setActiveTab('dashboard');
      };
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${ZYVAA_THEME.bg} ${ZYVAA_THEME.textPrimary} font-sans selection:bg-[#0D7A6D] selection:text-white pt-16`}>
      <Header activeTab={activeTab} onNavigate={(tab: any) => setActiveTab(tab)} />

      <main className="pb-32 max-w-7xl mx-auto px-6 pt-8">
        <AnimatePresence mode="wait">
          {showProfileSetup && (
            <motion.div
              key="setup"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 z-[110] bg-white p-6 overflow-y-auto"
            >
              <div className="max-w-md mx-auto space-y-8 pt-12">
                <div className="text-center space-y-3">
                  <div className={`w-16 h-16 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm`}>
                    <User className="text-[#0D7A6D] w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight text-[#1F2937]">Biological Identity</h2>
                  <p className="text-[#6B7280] leading-relaxed">Initialize your metabolic profile for clinical-grade health analysis.</p>
                </div>

                <form onSubmit={handleProfileSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Age</label>
                      <input name="age" type="number" required className="w-full bg-white border border-[#E2E8F0] rounded-xl p-3 focus:border-[#0D7A6D] focus:ring-1 focus:ring-[#0D7A6D] outline-none transition-all" placeholder="25" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Gender</label>
                      <select name="gender" className="w-full bg-white border border-[#E2E8F0] rounded-xl p-3 focus:border-[#0D7A6D] focus:ring-1 focus:ring-[#0D7A6D] outline-none transition-all">
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Height (cm)</label>
                      <input name="height" type="number" required className="w-full bg-white border border-[#E2E8F0] rounded-xl p-3 focus:border-[#0D7A6D] focus:ring-1 focus:ring-[#0D7A6D] outline-none transition-all" placeholder="175" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Weight (kg)</label>
                      <input name="weight" type="number" required className="w-full bg-white border border-[#E2E8F0] rounded-xl p-3 focus:border-[#0D7A6D] focus:ring-1 focus:ring-[#0D7A6D] outline-none transition-all" placeholder="70" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Medical Conditions</label>
                    <input name="conditions" className="w-full bg-white border border-[#E2E8F0] rounded-xl p-3 focus:border-[#0D7A6D] focus:ring-1 focus:ring-[#0D7A6D] outline-none transition-all" placeholder="Diabetes, Hypertension, PCOS" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Allergies</label>
                    <input name="allergies" className="w-full bg-white border border-[#E2E8F0] rounded-xl p-3 focus:border-[#0D7A6D] focus:ring-1 focus:ring-[#0D7A6D] outline-none transition-all" placeholder="Peanuts, Lactose, Shellfish" />
                  </div>

                  <button type="submit" className={`w-full py-4 bg-[#0D7A6D] text-white font-bold rounded-2xl hover:bg-[#0A6358] shadow-lg shadow-[#0D7A6D]/20 transition-all active:scale-[0.98]`}>
                    Initialize Metabolic ID
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {activeTab === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <DashboardInteractive onNavigate={(tab) => setActiveTab(tab)} />
            </motion.div>
          )}

          {activeTab === 'scan' && (
            <motion.div 
              key="scan"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-6"
            >
              <IngredientScannerInteractive />
            </motion.div>
          )}

          {activeTab === 'report' && (
            <motion.div 
              key="report"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <UploadMedicalReportInteractive />
            </motion.div>
          )}

          {activeTab === 'goals' && (
            <motion.div
              key="goals"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2 mb-8">
                <h2 className="text-3xl font-bold tracking-tight">Body Transformation</h2>
                <p className="text-[#6B7280]">AI-powered visual previews and personalized action plans.</p>
              </div>
              <BodyGoalsInteractive />
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <HealthHistoryInteractive onNavigate={(tab) => setActiveTab(tab)} />
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <UserProfileInteractive />
            </motion.div>
          )}

          {!['dashboard', 'scan', 'report', 'goals', 'history', 'profile'].includes(activeTab) && (
            <motion.div
              key="not-found"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <NotFound onGoHome={() => setActiveTab('dashboard')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-white/90 backdrop-blur-md flex flex-col items-center justify-center gap-8"
          >
            <div className="relative">
              <div className="w-24 h-24 border-4 border-[#F8FAFC] rounded-full"></div>
              <div className="absolute inset-0 w-24 h-24 border-4 border-[#0D7A6D] rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Activity size={32} className="text-[#0D7A6D]" />
              </div>
            </div>
            <div className="text-center space-y-3">
              <p className="text-2xl font-bold tracking-tight text-[#1F2937]">Analyzing Biological Data</p>
              <p className="text-[#6B7280] font-medium">Gemini AI is processing your clinical markers...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <MedicalDisclaimerBanner />
      
      {/* Floating Action Button */}
      <button 
        onClick={() => setActiveTab('scan')}
        className="fixed bottom-8 right-8 w-14 h-14 bg-[#0D7A6D] text-white rounded-full flex items-center justify-center shadow-xl shadow-[#0D7A6D]/30 hover:bg-[#0A6358] hover:scale-110 transition-all active:scale-95 z-50"
      >
        <Plus size={28} />
      </button>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 transition-all relative ${active ? 'text-[#2F6BFF]' : 'text-[#9CA3AF]'}`}
    >
      <div className={`p-1 transition-all ${active ? 'scale-110' : 'hover:text-[#6B7280]'}`}>
        {React.cloneElement(icon as React.ReactElement, { 
          className: `w-6 h-6 ${active ? 'stroke-[2.5px]' : 'stroke-[1.5px]'}` 
        })}
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-widest transition-all ${active ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-underline"
          className="absolute -bottom-2 w-5 h-1 bg-[#2F6BFF] rounded-full"
        />
      )}
    </button>
  );
}
