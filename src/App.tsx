import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Auth } from './components/Auth';
import { SolarForm } from './components/SolarForm';
import { Dashboard } from './components/Dashboard';
import { ProjectList } from './components/ProjectList';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SolarProject, EstimationResults } from './types';
import { calculateSolarPotential } from './services/solarService';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { collection, addDoc } from 'firebase/firestore';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Save, Share2, FileText, CheckCircle2, XCircle } from 'lucide-react';

const App: React.FC = () => {
  const [user, loading] = useAuthState(auth);
  const [activeTab, setActiveTab] = useState('calculator');
  const [currentProject, setCurrentProject] = useState<SolarProject | null>(null);
  const [results, setResults] = useState<EstimationResults | null>(null);
  const [aiAdvice, setAiAdvice] = useState<string>('');
  const [isGeneratingAdvice, setIsGeneratingAdvice] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleCalculate = (project: SolarProject) => {
    const calculationResults = calculateSolarPotential(project);
    setResults(calculationResults);
    setCurrentProject(project);
    setActiveTab('dashboard');
    generateAIAdvice(project, calculationResults);
  };

  const generateAIAdvice = async (project: SolarProject, results: EstimationResults) => {
    setIsGeneratingAdvice(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-latest',
        contents: `As a solar energy expert, provide a brief, professional recommendation for this solar project:
          System Size: ${project.system.sizeKw}kW
          Annual Production: ${results.production.annual.toFixed(0)}kWh
          Annual Savings: $${results.savings.annual.toFixed(0)}
          Payback Period: ${results.roi.paybackPeriod.toFixed(1)} years
          Location: ${project.location.address}
          
          Provide 3-4 bullet points on optimization, battery storage necessity, and environmental impact. Keep it concise and encouraging.`,
      });
      setAiAdvice(response.text || '');
    } catch (error) {
      console.error('AI Advice error:', error);
      setAiAdvice('Unable to generate AI advice at this time.');
    } finally {
      setIsGeneratingAdvice(false);
    }
  };

  const handleSaveProject = async () => {
    if (!user || !currentProject) return;
    const path = 'projects';
    try {
      await addDoc(collection(db, path), {
        ...currentProject,
        userId: user.uid,
        createdAt: new Date().toISOString(),
      });
      setNotification({ message: 'Project saved successfully!', type: 'success' });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      setNotification({ message: 'Failed to save project.', type: 'error' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        {notification && (
          <div className={`fixed top-20 right-4 z-[100] flex items-center space-x-2 px-6 py-3 rounded-xl shadow-lg border animate-in fade-in slide-in-from-top-4 duration-300 ${
            notification.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-red-50 border-red-100 text-red-800'
          }`}>
            {notification.type === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
            <span className="font-medium">{notification.message}</span>
          </div>
        )}
        {activeTab === 'auth' && <Auth />}
        
        {activeTab === 'calculator' && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-stone-900 mb-4 tracking-tight">
                Calculate Your Solar Potential
              </h1>
              <p className="text-lg text-stone-600 max-w-2xl mx-auto">
                Enter your details below to get a comprehensive estimate of your solar energy production and financial savings.
              </p>
            </div>
            <SolarForm onCalculate={handleCalculate} />
          </div>
        )}

        {activeTab === 'dashboard' && currentProject && results && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-stone-900">{currentProject.name}</h1>
                <p className="text-stone-500">Results based on {currentProject.system.sizeKw}kW system</p>
              </div>
              <div className="flex items-center space-x-3">
                {user && (
                  <button
                    onClick={handleSaveProject}
                    className="flex items-center space-x-2 bg-white border border-stone-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-stone-50 transition-colors"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save Project</span>
                  </button>
                )}
                <button className="flex items-center space-x-2 bg-white border border-stone-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-stone-50 transition-colors">
                  <Share2 className="h-4 w-4" />
                  <span>Share</span>
                </button>
                <button className="flex items-center space-x-2 bg-stone-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-stone-800 transition-colors">
                  <FileText className="h-4 w-4" />
                  <span>Report</span>
                </button>
              </div>
            </div>

            <Dashboard results={results} project={currentProject} />

            {/* AI Advisor Section */}
            <div className="bg-amber-50 border border-amber-100 p-8 rounded-3xl">
              <div className="flex items-center mb-6">
                <Sparkles className="h-6 w-6 text-amber-500 mr-2" />
                <h3 className="text-xl font-bold text-amber-900">AI Solar Advisor</h3>
              </div>
              {isGeneratingAdvice ? (
                <div className="flex items-center space-x-2 text-amber-700">
                  <div className="animate-pulse h-2 w-2 bg-amber-400 rounded-full"></div>
                  <div className="animate-pulse h-2 w-2 bg-amber-400 rounded-full"></div>
                  <div className="animate-pulse h-2 w-2 bg-amber-400 rounded-full"></div>
                  <span>Generating expert advice...</span>
                </div>
              ) : (
                <div className="prose prose-amber max-w-none text-amber-900/80">
                  {aiAdvice.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold text-stone-900">My Saved Projects</h1>
            {user ? (
              <ProjectList onSelect={(p) => {
                setCurrentProject(p);
                setResults(calculateSolarPotential(p));
                setActiveTab('dashboard');
              }} />
            ) : (
              <div className="text-center py-20">
                <p className="text-stone-500 mb-6">Sign in to view and manage your saved projects.</p>
                <button
                  onClick={() => setActiveTab('auth')}
                  className="bg-amber-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-amber-600 transition-colors"
                >
                  Sign In Now
                </button>
              </div>
            )}
          </div>
        )}
      </Layout>
    </ErrorBoundary>
  );
};

export default App;
