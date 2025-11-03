
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY
);

interface VoiceRecognition {
  start: () => void;
  stop: () => void;
  onresult?: (event: any) => void;
  onerror?: (event: any) => void;
  onend?: () => void;
  continuous?: boolean;
  interimResults?: boolean;
  lang?: string;
}

interface PostTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  search_query: string;
  style: string;
  prompt_template: string;
  tags: string[];
  usage_count: number;
}

const ArtGenerator = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('generator');
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Designi Premium');
  const [quality, setQuality] = useState('Designi Premium');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [templates, setTemplates] = useState<PostTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<PostTemplate | null>(null);
  const [bankImages, setBankImages] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const recognition = useRef<VoiceRecognition | null>(null);

  // Estatísticas atualizadas
  const [stats] = useState({
    totalArts: 342,
    voiceCommands: 98,
    qualityScore: 96.8,
    userSatisfaction: 97.3
  });

  useEffect(() => {
    // Configurar reconhecimento de voz
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognition.current = new SpeechRecognition();
      recognition.current!.continuous = false;
      recognition.current!.interimResults = false;
      recognition.current!.lang = 'pt-BR';

      recognition.current!.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        handleVoiceResult(transcript);
      };

      recognition.current!.onerror = () => {
        setIsListening(false);
      };

      recognition.current!.onend = () => {
        setIsListening(false);
      };
    }

    // Carregar templates
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      const response = await supabase.functions.invoke('post-templates', {
        method: 'GET'
      });

      if (response.data?.templates) {
        setTemplates(response.data.templates);
      }
    } catch (error) {
      console.error('Erro ao carregar templates:', error);
    }
  };

  const handleVoiceResult = (transcript: string) => {
    const analyzedPrompt = analyzeVoicePrompt(transcript);
    setPrompt(analyzedPrompt.prompt);
    setStyle(analyzedPrompt.style);
    
    // Buscar automaticamente no banco de dados com base no conteúdo
    searchInDatabase(analyzedPrompt.searchQuery);
  };

  const analyzeVoicePrompt = (transcript: string) => {
    const keywords = transcript.toLowerCase();
    let detectedStyle = 'Designi Premium';
    let searchQuery = transcript;

    // Detectar estilo baseado em palavras-chave
    if (keywords.includes('institucional') || keywords.includes('prefeitura') || keywords.includes('governo')) {
      detectedStyle = 'Institucional Premium';
      searchQuery += ' institutional government professional';
    } else if (keywords.includes('celebra') || keywords.includes('evento') || keywords.includes('festa')) {
      detectedStyle = 'Celebrativo Moderno';
      searchQuery += ' celebration event festive';
    } else if (keywords.includes('moderno') || keywords.includes('contemporâneo')) {
      detectedStyle = 'Design Contemporâneo';
      searchQuery += ' modern contemporary design';
    } else if (keywords.includes('empresa') || keywords.includes('negócio') || keywords.includes('corporativo')) {
      detectedStyle = 'Profissional Corporativo';
      searchQuery += ' corporate business professional';
    } else if (keywords.includes('redes sociais') || keywords.includes('instagram') || keywords.includes('facebook')) {
      detectedStyle = 'Redes Sociais Otimizado';
      searchQuery += ' social media optimized engaging';
    } else if (keywords.includes('promocional') || keywords.includes('desconto') || keywords.includes('oferta')) {
      detectedStyle = 'Promocional Comercial';
      searchQuery += ' promotional commercial offer';
    }

    // Gerar prompt otimizado no estilo do Designi
    const optimizedPrompt = `${transcript}, estilo premium do Designi com layout limpo, cards brancos, bordas suaves, tipografia moderna, grid visual organizado, acabamento profissional, qualidade premium, design contemporâneo`;

    return {
      prompt: optimizedPrompt,
      style: detectedStyle,
      searchQuery: searchQuery
    };
  };

  const searchInDatabase = async (query: string) => {
    setIsSearching(true);
    try {
      // Simular busca no banco de dados (aqui você integraria com seu banco real)
      const results = [
        {
          url: `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28query%20%20%20%20designi%20premium%20style%20clean%20white%20cards%20modern%20typography%29%7D&width=400&height=300&seq=db1&orientation=landscape`,
          title: 'Resultado Premium 1',
          description: 'Estilo Designi com layout limpo'
        },
        {
          url: `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28query%20%20%20%20professional%20institutional%20design%20clean%20background%29%7D&width=400&height=300&seq=db2&orientation=landscape`,
          title: 'Resultado Premium 2', 
          description: 'Design institucional premium'
        },
        {
          url: `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28query%20%20%20%20modern%20grid%20layout%20white%20background%20organized%29%7D&width=400&height=300&seq=db3&orientation=landscape`,
          title: 'Resultado Premium 3',
          description: 'Grid organizado moderno'
        }
      ];
      
      setBankImages(results);
    } catch (error) {
      console.error('Erro na busca:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const startVoiceRecognition = () => {
    if (recognition.current) {
      setIsListening(true);
      recognition.current.start();
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    
    try {
      // Simular geração com delay
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const newImages = [
        `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28prompt%20%20%20%20designi%20premium%20style%20professional%20quality%29%7D&width=512&height=512&seq=gen1&orientation=squarish`,
        `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28prompt%20%20%20%20clean%20modern%20layout%20white%20cards%20typography%29%7D&width=512&height=512&seq=gen2&orientation=squarish`,
        `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28prompt%20%20%20%20premium%20institutional%20design%20organized%20grid%29%7D&width=512&height=512&seq=gen3&orientation=squarish`,
        `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28prompt%20%20%20%20contemporary%20professional%20layout%29%7D&width=512&height=512&seq=gen4&orientation=squarish`
      ];
      
      setGeneratedImages(newImages);
    } catch (error) {
      console.error('Erro na geração:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const useTemplate = async (template: PostTemplate) => {
    setSelectedTemplate(template);
    setPrompt(template.prompt_template);
    setStyle(template.style);
    
    try {
      const response = await supabase.functions.invoke('post-templates', {
        method: 'POST',
        body: {
          template_id: template.id,
          search_query: template.search_query
        }
      });

      if (response.data) {
        setBankImages(response.data.searchResults || []);
        if (response.data.optimizedPrompt) {
          setPrompt(response.data.optimizedPrompt);
        }
      }
    } catch (error) {
      console.error('Erro ao usar template:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative">
      {/* Background image with opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'url(https://static.readdy.ai/image/df8cac4e7f634df43acfe72c95200b4a/523fd338a4c1084d3cbd9bc9bfd5e365.png)'
        }}
      />

      {/* Header */}
      <header className="bg-blue-900/90 backdrop-blur-xl border-b border-blue-700/50 shadow-lg relative z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="w-12 h-12 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl p-2 shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                <i className="ri-palette-line text-white text-2xl"></i>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">Gerador de Artes IA</h1>
                <p className="text-blue-200 text-sm font-medium">Criação Inteligente com Designi Premium</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-6 text-blue-200 text-sm">
                <div className="text-center">
                  <div className="text-xl font-bold text-white">+{stats.totalArts}</div>
                  <div>Artes Designi</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-white">+{stats.voiceCommands}</div>
                  <div>Comandos Voz</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-white">{stats.qualityScore}%</div>
                  <div>Qualidade Premium</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-white">{stats.userSatisfaction}%</div>
                  <div>Aprovação</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex relative z-10">
        {/* Sidebar */}
        <aside className="w-80 bg-blue-900/80 backdrop-blur-xl border-r border-blue-700/50 min-h-screen">
          <div className="p-6">
            <nav className="space-y-2">
              {[
                { id: 'generator', label: 'Gerador IA', icon: 'ri-magic-line' },
                { id: 'templates', label: 'Modelos', icon: 'ri-layout-grid-line' },
                { id: 'bank', label: 'Banco de Imagens', icon: 'ri-image-2-line' },
                { id: 'history', label: 'Histórico', icon: 'ri-history-line' },
                { id: 'designi', label: 'Referências Designi', icon: 'ri-star-line' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-xl transition-all duration-200 cursor-pointer ${
                    activeTab === item.id 
                      ? 'bg-white/20 text-white shadow-sm' 
                      : 'hover:bg-white/10 text-blue-200'
                  }`}
                >
                  <i className={`${item.icon} ${activeTab === item.id ? 'text-white' : 'text-blue-200'} transition-colors`}></i>
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <main className="flex-1 p-8 overflow-auto">
          {activeTab === 'generator' && (
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-lg">
                <h2 className="text-2xl font-bold text-white mb-6">Gerador Inteligente com Comando de Voz</h2>
                
                <div className="space-y-6">
                  {/* Voice Input */}
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={startVoiceRecognition}
                      disabled={isListening}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap cursor-pointer ${
                        isListening 
                          ? 'bg-red-500 text-white animate-pulse' 
                          : 'bg-blue-500 hover:bg-blue-600 text-white'
                      }`}
                    >
                      <i className="ri-mic-line mr-2"></i>
                      {isListening ? 'Ouvindo...' : 'Comando por Voz'}
                    </button>
                    <div className="text-blue-200 text-sm">
                      Fale naturalmente sobre a arte que deseja criar
                    </div>
                  </div>

                  {/* Text Input */}
                  <div>
                    <label className="block text-white text-sm font-semibold mb-2">Descrição da Arte</label>
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Descreva a arte que você quer criar ou use o comando por voz..."
                      className="w-full h-32 px-4 py-3 bg-white/10 border border-white/20 text-white placeholder-blue-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:bg-white/20 resize-none"
                    />
                  </div>

                  {/* Style and Quality Selection */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white text-sm font-semibold mb-2">Estilo</label>
                      <select
                        value={style}
                        onChange={(e) => setStyle(e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white rounded-xl focus:ring-2 focus:ring-blue-400 focus:bg-white/20 pr-8"
                      >
                        <option value="Designi Premium">Designi Premium</option>
                        <option value="Institucional Premium">Institucional Premium</option>
                        <option value="Celebrativo Moderno">Celebrativo Moderno</option>
                        <option value="Design Contemporâneo">Design Contemporâneo</option>
                        <option value="Profissional Corporativo">Profissional Corporativo</option>
                        <option value="Redes Sociais Otimizado">Redes Sociais Otimizado</option>
                        <option value="Promocional Comercial">Promocional Comercial</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white text-sm font-semibold mb-2">Qualidade</label>
                      <select
                        value={quality}
                        onChange={(e) => setQuality(e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white rounded-xl focus:ring-2 focus:ring-blue-400 focus:bg-white/20 pr-8"
                      >
                        <option value="Designi Premium">Designi Premium</option>
                        <option value="Alta Resolução">Alta Resolução</option>
                        <option value="Ultra HD">Ultra HD</option>
                        <option value="Print Ready">Print Ready</option>
                      </select>
                    </div>
                  </div>

                  {/* Generate Button */}
                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating || !prompt.trim()}
                    className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-lg font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
                  >
                    {isGenerating ? (
                      <>
                        <i className="ri-loader-4-line mr-2 animate-spin"></i>
                        Gerando Arte Designi Premium...
                      </>
                    ) : (
                      <>
                        <i className="ri-magic-line mr-2"></i>
                        Gerar Arte com IA
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Generated Images */}
              {generatedImages.length > 0 && (
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-lg">
                  <h3 className="text-xl font-bold text-white mb-6">Artes Geradas - Estilo Designi Premium</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {generatedImages.map((image, index) => (
                      <div key={index} className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/20 hover:bg-white/10 transition-all">
                        <img 
                          src={image} 
                          alt={`Arte gerada ${index + 1}`}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-white font-medium">Arte #{index + 1}</span>
                            <div className="flex space-x-2">
                              <button className="p-2 bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-colors">
                                <i className="ri-download-line"></i>
                              </button>
                              <button className="p-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-colors">
                                <i className="ri-edit-line"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'templates' && (
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-lg">
                <h2 className="text-2xl font-bold text-white mb-6">Modelos de Posts - Busca Automática no Banco</h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {templates.map((template) => (
                    <div key={template.id} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/10 transition-all group">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-white">{template.name}</h3>
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-full">
                          {template.category}
                        </span>
                      </div>
                      
                      <p className="text-blue-200 text-sm mb-4 leading-relaxed">
                        {template.description}
                      </p>
                      
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-blue-300">Estilo:</span>
                          <span className="text-white font-medium">{template.style}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-blue-300">Usado:</span>
                          <span className="text-white font-medium">{template.usage_count}x</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {template.tags.slice(0, 3).map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-white/10 text-blue-200 text-xs rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <button
                        onClick={() => useTemplate(template)}
                        className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all whitespace-nowrap cursor-pointer"
                      >
                        <i className="ri-magic-line mr-2"></i>
                        Usar Modelo
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bank' && (
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">Banco de Imagens - Busca Inteligente</h2>
                  {isSearching && (
                    <div className="flex items-center space-x-2 text-blue-300">
                      <i className="ri-loader-4-line animate-spin"></i>
                      <span>Buscando no banco...</span>
                    </div>
                  )}
                </div>
                
                {bankImages.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bankImages.map((image, index) => (
                      <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 hover:bg-white/10 transition-all group">
                        <img 
                          src={image.url} 
                          alt={image.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="p-4">
                          <h3 className="font-semibold text-white mb-2">{image.title}</h3>
                          <p className="text-blue-200 text-sm mb-3">{image.description}</p>
                          <button className="w-full px-4 py-2 bg-purple-500/20 text-purple-300 font-semibold rounded-xl hover:bg-purple-500/30 transition-all">
                            <i className="ri-add-line mr-2"></i>
                            Usar como Base
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <i className="ri-image-2-line text-6xl text-blue-300 mb-4"></i>
                    <h3 className="text-xl font-semibold text-white mb-2">Use comando de voz ou modelos</h3>
                    <p className="text-blue-200">As imagens aparecerão aqui automaticamente quando você usar os comandos</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'designi' && (
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-lg">
                <h2 className="text-2xl font-bold text-white mb-6">Referências de Design - Estilo Designi</h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      title: 'Layout Cards Brancos',
                      description: 'Balões azuis com tipografia limpa, layout institucional',
                      image: 'https://readdy.ai/api/search-image?query=designi%20website%20layout%20white%20cards%20clean%20typography%20modern%20grid%20professional&width=400&height=300&seq=ref1&orientation=landscape'
                    },
                    {
                      title: 'Grid Organizado',
                      description: 'Layout limpo, gradientes azuis profissionais',
                      image: 'https://readdy.ai/api/search-image?query=organized%20grid%20layout%20modern%20web%20design%20clean%20white%20background%20professional%20typography&width=400&height=300&seq=ref2&orientation=landscape'
                    },
                    {
                      title: 'Tipografia Premium',
                      description: 'Design moderno, visual governamental premium',
                      image: 'https://readdy.ai/api/search-image?query=premium%20typography%20design%20modern%20layout%20professional%20institutional%20clean&width=400&height=300&seq=ref3&orientation=landscape'
                    }
                  ].map((ref, index) => (
                    <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 hover:bg-white/10 transition-all group">
                      <img 
                        src={ref.image} 
                        alt={ref.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="p-4">
                        <h3 className="font-semibold text-white mb-2">{ref.title}</h3>
                        <p className="text-blue-200 text-sm mb-3">{ref.description}</p>
                        <button className="w-full px-4 py-2 bg-indigo-500/20 text-indigo-300 font-semibold rounded-xl hover:bg-indigo-500/30 transition-all">
                          <i className="ri-star-line mr-2"></i>
                          Aplicar Estilo
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ArtGenerator;
