import React, { useState, useRef, useEffect } from 'react';
import { Icons } from './components/Icons';
import { generateAppContent } from './services/geminiService';
import { AppIdeaCard, FeatureCard, GenerationState } from './types';

// --- Mock Data ---
const DISCOVER_APPS: AppIdeaCard[] = [
  {
    id: '1',
    title: 'Shader Pilot',
    description: 'Navigate a complex 3D world with customizable interactions.',
    image: 'https://picsum.photos/400/300?random=1',
    category: 'Graphics'
  },
  {
    id: '2',
    title: 'AlphaQubit',
    description: 'Research paper reimagined as an elegant, interactive narrative site.',
    image: 'https://picsum.photos/400/300?random=2',
    category: 'Education'
  },
  {
    id: '3',
    title: 'Bring Any Idea to Life',
    description: 'Upload an image of a board game, floor layout, or anything you can think of.',
    image: 'https://picsum.photos/400/300?random=3',
    category: 'Utility'
  },
  {
    id: '4',
    title: 'Voxel Toy Box',
    description: 'Create, visualize, and rebuild sculptures using the same set of blocks.',
    image: 'https://picsum.photos/400/300?random=4',
    category: 'Game'
  }
];

const FEATURES: FeatureCard[] = [
  {
    id: 'f1',
    title: 'Nano Banana 8K',
    description: 'Generate high-quality, smooth, clean 8K Full HD images.',
    iconName: 'Image'
  },
  {
    id: 'f2',
    title: 'Pro Voice Synthesis',
    description: 'Generate smooth, human-quality Male & Female voices.',
    iconName: 'Mic'
  }
];

// --- Sub Components ---

const Sidebar = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <div 
      className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#1E1F20] transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:relative md:translate-x-0 md:block hidden md:w-16 lg:w-72 flex-shrink-0 border-r border-[#3c4043]`}
    >
      <div className="h-16 flex items-center px-4 lg:px-6 border-b border-[#3c4043] md:justify-center lg:justify-between">
        <div className="md:hidden" onClick={onClose}>
          <Icons.X className="text-textSub cursor-pointer" />
        </div>
        <span className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 md:hidden lg:block">Gemini</span>
        <Icons.Menu className="text-textSub cursor-pointer hidden md:block lg:hidden" size={24} />
      </div>
      
      <div className="p-4 flex flex-col gap-2">
        <button className="flex items-center gap-3 px-4 py-3 rounded-full bg-[#2D2E2F] text-primary hover:bg-[#37393b] transition-all shadow-sm group">
          <Icons.Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
          <span className="md:hidden lg:block text-sm font-medium text-[#E3E3E3]">New Prompt</span>
        </button>

        <div className="mt-6">
           <div className="text-[11px] font-bold text-[#8e918f] uppercase tracking-wider mb-3 px-4 md:hidden lg:block">Recent</div>
           {[1, 2, 3].map((i) => (
             <div key={i} className="flex items-center gap-3 px-4 py-2 rounded-full hover:bg-[#333537] cursor-pointer text-[#C4C7C5] hover:text-white transition-colors group">
               <Icons.MessageSquare size={18} className="group-hover:text-primary transition-colors" />
               <span className="md:hidden lg:block text-sm truncate">App Concept {i}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

const Navbar = ({ onMenuClick }: { onMenuClick: () => void }) => {
  return (
    <nav className="h-16 flex items-center justify-between px-4 lg:px-6 bg-[#131314] sticky top-0 z-40">
      <div className="flex items-center gap-4 w-full">
        <button onClick={onMenuClick} className="md:hidden p-2 hover:bg-[#2D2E2F] rounded-full">
          <Icons.Menu className="text-textSub" />
        </button>
        <div className="hidden md:flex items-center text-[#C4C7C5] text-lg font-medium opacity-0">
            {/* Spacer for layout balance */}
            Gemini
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center justify-center h-9 px-4 rounded-lg bg-[#A8C7FA] text-[#041E49] text-sm font-semibold hover:bg-[#D3E3FD] transition-colors">
            <Icons.Sparkles size={16} className="mr-2" />
            Get Gemini Advanced
        </button>
        <div className="h-9 w-9 rounded-full bg-pink-600 text-white font-bold flex items-center justify-center border-2 border-[#131314] ring-2 ring-pink-600/30">
          U
        </div>
      </div>
    </nav>
  );
};

const FeatureCardComponent: React.FC<{ feature: FeatureCard }> = ({ feature }) => {
  const Icon = Icons[feature.iconName as keyof typeof Icons] || Icons.Sparkles;
  
  return (
    <div className="bg-[#1E1F20] rounded-2xl p-6 border border-transparent hover:border-[#444746] transition-all cursor-pointer flex flex-col h-full group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="mb-4 p-3 bg-[#2D2E2F] rounded-full w-fit text-[#A8C7FA] group-hover:scale-110 transition-transform">
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-semibold text-[#E3E3E3] mb-2">{feature.title}</h3>
      <p className="text-sm text-[#C4C7C5] leading-relaxed">{feature.description}</p>
      <div className="mt-auto pt-4 flex items-center text-[#A8C7FA] opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 text-sm font-medium">
        Try now <Icons.ArrowRight size={16} className="ml-1" />
      </div>
    </div>
  );
};

const AppCard: React.FC<{ app: AppIdeaCard }> = ({ app }) => {
  return (
    <div className="group relative rounded-xl overflow-hidden cursor-pointer aspect-[4/3] border border-[#3c4043]/50 hover:border-[#A8C7FA]/50 transition-colors">
      <img 
        src={app.image} 
        alt={app.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#131314] via-[#131314]/40 to-transparent flex flex-col justify-end p-4">
        <h3 className="text-white font-medium truncate drop-shadow-md">{app.title}</h3>
        <p className="text-[#C4C7C5] text-xs line-clamp-2 mt-1 drop-shadow-sm">{app.description}</p>
      </div>
      <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-2 py-1 rounded-md text-[10px] uppercase tracking-wider font-bold text-white border border-white/10">
        {app.category}
      </div>
    </div>
  );
};

const ResultViewer = ({ content, onClose }: { content: string; onClose: () => void }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#131314]/95 backdrop-blur-sm flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]">
      <div className="bg-[#1E1F20] w-full max-w-5xl h-[85vh] rounded-3xl border border-[#444746] flex flex-col shadow-2xl overflow-hidden ring-1 ring-white/10">
        <div className="h-16 border-b border-[#444746] flex items-center justify-between px-6 bg-[#2D2E2F]">
          <div className="flex items-center gap-3">
             <div className="bg-gradient-to-r from-blue-400 to-purple-400 p-1.5 rounded-lg">
                <Icons.Code className="text-[#131314]" size={18} />
             </div>
             <h2 className="font-semibold text-lg text-[#E3E3E3]">Generated App Code</h2>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#131314] hover:bg-[#3c4043] text-[#C4C7C5] hover:text-white transition-colors text-sm font-medium border border-[#444746]"
            >
              {copied ? <Icons.Check size={16} className="text-green-400" /> : <Icons.Copy size={16} />}
              {copied ? "Copied" : "Copy Code"}
            </button>
            <button onClick={onClose} className="p-2 hover:bg-[#3c4043] rounded-full text-[#C4C7C5] hover:text-white transition-colors">
              <Icons.X size={22} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-auto p-0 bg-[#131314]">
          <div className="p-6 font-mono text-sm text-[#A8C7FA]">
            <pre className="whitespace-pre-wrap">{content}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Component ---

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [generationState, setGenerationState] = useState<GenerationState>(GenerationState.IDLE);
  const [generatedContent, setGeneratedContent] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [prompt]);

  const handleBuild = async () => {
    if (!prompt.trim()) return;
    
    setGenerationState(GenerationState.LOADING);
    try {
      const result = await generateAppContent(prompt);
      setGeneratedContent(result);
      setGenerationState(GenerationState.COMPLETE);
    } catch (error) {
      console.error(error);
      setGenerationState(GenerationState.ERROR);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#131314] text-[#E3E3E3] font-sans selection:bg-[#A8C7FA]/30">
      
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto scroll-smooth custom-scrollbar">
          <div className="max-w-[900px] mx-auto px-4 lg:px-0 py-10 pb-32">
            
            {/* Hero Section */}
            <div className="flex flex-col items-start mb-10 animate-[fadeIn_0.8s_ease-out] w-full">
               <h1 className="text-[44px] md:text-[56px] font-medium leading-tight tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white to-[#757575]">
                 Build Your Ideas With <br />
                 <span className="text-[#4c8df6] font-semibold">Gemini Max Pro</span>
               </h1>
            </div>

            {/* Input Section - Gemini Style */}
            <div className="w-full mb-16 relative group">
              <div className={`bg-[#1E1F20] rounded-[32px] transition-all duration-300 overflow-hidden relative 
                ${generationState === GenerationState.LOADING ? 'ring-2 ring-[#A8C7FA]/50' : 'hover:bg-[#28292a]'}`}>
                
                <div className="p-4 pb-2">
                  <div className="flex items-center gap-3 mb-2 px-2">
                     <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-[#2D2E2F] border border-transparent hover:border-[#444746] cursor-pointer transition-colors">
                        <Icons.Sparkles size={14} className="text-[#A8C7FA]" />
                        <span className="text-xs font-medium text-[#E3E3E3]">Model: Gemini 3 Pro Preview</span>
                        <Icons.ArrowRight size={12} className="text-[#C4C7C5] rotate-90" />
                     </div>
                  </div>

                  <textarea
                    ref={textareaRef}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe your app or website idea..."
                    className="w-full bg-transparent text-lg px-2 outline-none resize-none min-h-[64px] placeholder-[#757575] text-[#E3E3E3] font-light"
                    rows={1}
                    disabled={generationState === GenerationState.LOADING}
                    style={{ maxHeight: '300px' }}
                  />
                </div>

                {/* Footer Actions */}
                <div className="flex items-center justify-between px-4 py-3">
                   <div className="flex items-center gap-1">
                      <button className="p-2 rounded-full hover:bg-[#333537] text-[#C4C7C5] transition-colors" title="Add Image">
                        <Icons.Plus size={20} />
                      </button>
                      <button className="p-2 rounded-full hover:bg-[#333537] text-[#C4C7C5] transition-colors" title="Voice">
                        <Icons.Mic size={20} />
                      </button>
                   </div>

                   <button 
                      onClick={handleBuild}
                      disabled={!prompt.trim() || generationState === GenerationState.LOADING}
                      className={`h-10 w-10 rounded-full flex items-center justify-center transition-all duration-200 
                        ${!prompt.trim() || generationState === GenerationState.LOADING 
                          ? 'bg-[#2D2E2F] text-[#757575]' 
                          : 'bg-[#E3E3E3] text-[#131314] hover:bg-white hover:shadow-lg hover:shadow-white/10 rotate-0'
                        }`}
                   >
                      {generationState === GenerationState.LOADING ? (
                        <div className="w-5 h-5 border-2 border-[#131314]/30 border-t-[#131314] rounded-full animate-spin"></div>
                      ) : (
                        <Icons.ArrowRight size={20} />
                      )}
                   </button>
                </div>
              </div>
              
              {/* Suggestion Chips */}
              {!prompt && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-2 no-scrollbar">
                  {['Create a crypto dashboard', 'Design a portfolio site', 'Build a snake game'].map((suggestion, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setPrompt(suggestion)}
                      className="whitespace-nowrap px-4 py-2 rounded-xl bg-[#1E1F20] border border-[#3c4043] text-[#C4C7C5] text-sm hover:bg-[#2D2E2F] transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Features Grid (Supercharge) */}
            <div className="mb-12">
               <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-normal text-[#E3E3E3]">Supercharge your apps with AI</h2>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {FEATURES.map(f => (
                    <FeatureCardComponent key={f.id} feature={f} />
                  ))}
               </div>
            </div>

            {/* Gallery Grid (Discover) */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                 <h2 className="text-xl font-normal text-[#E3E3E3]">Discover and remix app ideas</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {DISCOVER_APPS.map(app => (
                   <AppCard key={app.id} app={app} />
                 ))}
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* Result Modal */}
      {generationState === GenerationState.COMPLETE && (
        <ResultViewer 
          content={generatedContent} 
          onClose={() => setGenerationState(GenerationState.IDLE)} 
        />
      )}
      
      {/* Error Handling */}
      {generationState === GenerationState.ERROR && (
         <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#370000] text-[#ffb4ab] px-6 py-3 rounded-xl shadow-xl border border-[#690005] flex items-center gap-3 animate-in slide-in-from-bottom-5">
            <Icons.X size={18} />
            <span>Connection interrupted. Please check your network.</span>
            <button onClick={() => setGenerationState(GenerationState.IDLE)} className="ml-2 font-semibold hover:underline">Close</button>
         </div>
      )}
    </div>
  );
};

export default App;