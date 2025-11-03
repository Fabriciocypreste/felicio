
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import Badge from '../../components/base/Badge';

const PromptGenerator = () => {
  const navigate = useNavigate();
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const [formData, setFormData] = useState({
    tema: '',
    estiloArtistico: '',
    emocao: '',
    paletaCores: [] as string[],
    iluminacao: '',
    angulo: '',
    elementoPrincipal: '',
    elementosSecundarios: [] as string[],
    detalhesAdicionais: '',
    restricoes: '',
    resolucao: ''
  });

  const user = {
    name: 'Designer SEMCOM',
    email: 'designer@vilavelha.es.gov.br',
    role: 'Designer'
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-line', href: '/admin' },
    { id: 'content', label: 'Gestão de Conteúdo', icon: 'ri-edit-2-line', href: '/content', badge: '12' },
    { id: 'art-generator', label: 'Gerador de Artes', icon: 'ri-palette-line', href: '/art-generator', badge: 'IA' },
    { id: 'video-generator', label: 'Gerador de Vídeos', icon: 'ri-video-line', href: '/video-generator', badge: 'NOVO' },
    { id: 'prompt-generator', label: 'Gerador de Prompts', icon: 'ri-brain-line', href: '/prompt-generator' },
    { id: 'media', label: 'Banco de Mídia', icon: 'ri-folder-image-line', href: '/media', badge: '1.2k' },
    { id: 'users', label: 'Equipe', icon: 'ri-team-line', href: '/users', badge: '25' },
    { id: 'analytics', label: 'Analytics', icon: 'ri-line-chart-line', href: '/analytics' },
    { id: 'social', label: 'Redes Sociais', icon: 'ri-share-circle-line', href: '/social', badge: '8' },
    { id: 'calendar', label: 'Agenda', icon: 'ri-calendar-2-line', href: '/calendar' },
    { id: 'brand-kit', label: 'Kit da Marca', icon: 'ri-palette-line', href: '/brand-kit' },
    { id: 'settings', label: 'Configurações', icon: 'ri-settings-3-line', href: '/settings' }
  ];

  const estilosArtisticos = [
    { value: 'realistic', label: 'Realista', icon: 'ri-camera-line' },
    { value: 'futuristic', label: 'Futurista', icon: 'ri-rocket-line' },
    { value: 'cartoon', label: 'Cartoon', icon: 'ri-pencil-line' },
    { value: 'anime', label: 'Anime', icon: 'ri-star-smile-line' },
    { value: 'oil painting', label: 'Pintura a Óleo', icon: 'ri-brush-line' },
    { value: 'minimalist', label: 'Minimalista', icon: 'ri-subtract-line' },
    { value: 'watercolor', label: 'Aquarela', icon: 'ri-drop-line' },
    { value: 'digital art', label: 'Arte Digital', icon: 'ri-computer-line' },
    { value: 'photorealistic', label: 'Fotorrealista', icon: 'ri-camera-3-line' },
    { value: 'abstract', label: 'Abstrato', icon: 'ri-shape-line' },
    { value: 'vintage', label: 'Vintage', icon: 'ri-time-line' },
    { value: '3d render', label: 'Render 3D', icon: 'ri-3d-view' }
  ];

  const emocoes = [
    { value: 'epic', label: 'Épico', icon: 'ri-sword-line', color: 'red' },
    { value: 'calm', label: 'Calmo', icon: 'ri-leaf-line', color: 'green' },
    { value: 'dark', label: 'Sombrio', icon: 'ri-moon-line', color: 'gray' },
    { value: 'inspiring', label: 'Inspirador', icon: 'ri-lightbulb-line', color: 'yellow' },
    { value: 'joyful', label: 'Alegre', icon: 'ri-emotion-happy-line', color: 'orange' },
    { value: 'luxurious', label: 'Luxuoso', icon: 'ri-vip-crown-line', color: 'purple' },
    { value: 'mysterious', label: 'Misterioso', icon: 'ri-question-mark', color: 'indigo' },
    { value: 'romantic', label: 'Romântico', icon: 'ri-heart-line', color: 'pink' },
    { value: 'energetic', label: 'Energético', icon: 'ri-flashlight-line', color: 'blue' },
    { value: 'peaceful', label: 'Pacífico', icon: 'ri-dove-line', color: 'teal' }
  ];

  const coresPaleta = [
    { value: 'vibrant colors', label: 'Cores Vibrantes', color: 'bg-gradient-to-r from-red-500 to-yellow-500' },
    { value: 'monochrome', label: 'Monocromático', color: 'bg-gradient-to-r from-gray-800 to-gray-400' },
    { value: 'pastel colors', label: 'Cores Pastel', color: 'bg-gradient-to-r from-pink-200 to-blue-200' },
    { value: 'warm tones', label: 'Tons Quentes', color: 'bg-gradient-to-r from-orange-400 to-red-400' },
    { value: 'cool tones', label: 'Tons Frios', color: 'bg-gradient-to-r from-blue-400 to-purple-400' },
    { value: 'earth tones', label: 'Tons Terrosos', color: 'bg-gradient-to-r from-yellow-800 to-green-800' },
    { value: 'neon colors', label: 'Cores Neon', color: 'bg-gradient-to-r from-green-400 to-cyan-400' },
    { value: 'gold and silver', label: 'Dourado e Prata', color: 'bg-gradient-to-r from-yellow-400 to-gray-300' },
    { value: 'black and white', label: 'Preto e Branco', color: 'bg-gradient-to-r from-black to-white' },
    { value: 'sunset colors', label: 'Cores do Pôr do Sol', color: 'bg-gradient-to-r from-orange-500 to-pink-500' }
  ];

  const iluminacoes = [
    { value: 'natural lighting', label: 'Iluminação Natural', icon: 'ri-sun-line' },
    { value: 'soft lighting', label: 'Iluminação Suave', icon: 'ri-cloud-line' },
    { value: 'cinematic lighting', label: 'Iluminação Cinematográfica', icon: 'ri-movie-line' },
    { value: 'neon lighting', label: 'Iluminação Neon', icon: 'ri-flashlight-line' },
    { value: 'sunset lighting', label: 'Iluminação do Pôr do Sol', icon: 'ri-sun-cloudy-line' },
    { value: 'dramatic lighting', label: 'Iluminação Dramática', icon: 'ri-contrast-line' },
    { value: 'studio lighting', label: 'Iluminação de Estúdio', icon: 'ri-lightbulb-flash-line' },
    { value: 'candlelight', label: 'Luz de Vela', icon: 'ri-fire-line' },
    { value: 'moonlight', label: 'Luar', icon: 'ri-moon-clear-line' },
    { value: 'golden hour', label: 'Hora Dourada', icon: 'ri-sun-foggy-line' }
  ];

  const angulosCamera = [
    { value: 'close-up', label: 'Close-up', icon: 'ri-focus-3-line' },
    { value: 'aerial view', label: 'Vista Aérea', icon: 'ri-flight-takeoff-line' },
    { value: 'panoramic view', label: 'Vista Panorâmica', icon: 'ri-landscape-line' },
    { value: 'portrait shot', label: 'Retrato', icon: 'ri-user-line' },
    { value: 'wide angle', label: 'Ângulo Amplo', icon: 'ri-camera-lens-line' },
    { value: 'macro shot', label: 'Macro', icon: 'ri-search-eye-line' },
    { value: 'low angle', label: 'Ângulo Baixo', icon: 'ri-arrow-up-line' },
    { value: 'high angle', label: 'Ângulo Alto', icon: 'ri-arrow-down-line' },
    { value: 'dutch angle', label: 'Ângulo Holandês', icon: 'ri-rotate-lock-line' },
    { value: 'bird\'s eye view', label: 'Vista de Pássaro', icon: 'ri-eye-line' }
  ];

  const resolucoes = [
    { value: '1:1', label: 'Quadrado (1:1)', icon: 'ri-checkbox-blank-line', description: 'Instagram Post' },
    { value: '9:16', label: 'Retrato (9:16)', icon: 'ri-smartphone-line', description: 'Stories, TikTok' },
    { value: '16:9', label: 'Paisagem (16:9)', icon: 'ri-landscape-line', description: 'YouTube, TV' },
    { value: '21:9', label: 'Ultra Wide (21:9)', icon: 'ri-rectangle-line', description: 'Cinema' },
    { value: '4:3', label: 'Clássico (4:3)', icon: 'ri-tv-line', description: 'Tradicional' },
    { value: '3:2', label: 'Fotografia (3:2)', icon: 'ri-camera-line', description: 'DSLR Padrão' }
  ];

  const promptsPopulares = [
    'Professional government building with modern architecture, blue sky background',
    'Happy family receiving municipal services, warm lighting, community feeling',
    'City workers in safety equipment, urban development scene, professional photography',
    'Children in school uniforms at new municipal school, educational environment',
    'Healthcare workers at municipal clinic, medical equipment, clean environment',
    'Municipal park with families enjoying recreation, green spaces, natural lighting'
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayToggle = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item: string) => item !== value)
        : [...prev[field], value]
    }));
  };

  const addElementoSecundario = () => {
    const elemento = prompt('Digite o elemento secundário:');
    if (elemento && elemento.trim()) {
      handleInputChange('elementosSecundarios', [...formData.elementosSecundarios, elemento.trim()]);
    }
  };

  const removeElementoSecundario = (index: number) => {
    handleInputChange('elementosSecundarios', formData.elementosSecundarios.filter((_, i) => i !== index));
  };

  const generatePrompt = () => {
    if (!formData.tema || !formData.estiloArtistico || !formData.elementoPrincipal) {
      alert('Por favor, preencha pelo menos o tema, estilo artístico e elemento principal.');
      return;
    }

    const estiloLabel = estilosArtisticos.find(e => e.value === formData.estiloArtistico)?.value || formData.estiloArtistico;
    const emocaoLabel = emocoes.find(e => e.value === formData.emocao)?.value || formData.emocao;
    const iluminacaoLabel = iluminacoes.find(i => i.value === formData.iluminacao)?.value || formData.iluminacao;
    const anguloLabel = angulosCamera.find(a => a.value === formData.angulo)?.value || formData.angulo;
    
    let prompt = `A ${estiloLabel} image of ${formData.tema}`;
    
    if (formData.elementoPrincipal) {
      prompt += ` with ${formData.elementoPrincipal}`;
    }
    
    if (formData.elementosSecundarios.length > 0) {
      prompt += `, including ${formData.elementosSecundarios.join(', ')}`;
    }
    
    if (formData.emocao) {
      prompt += `, in a ${emocaoLabel} mood`;
    }
    
    if (formData.paletaCores.length > 0) {
      prompt += `, using ${formData.paletaCores.join(' and ')}`;
    }
    
    if (formData.iluminacao) {
      prompt += `, ${iluminacaoLabel}`;
    }
    
    if (formData.angulo) {
      prompt += `, ${anguloLabel}`;
    }
    
    prompt += ', ultra-detailed, 8K';
    
    if (formData.restricoes) {
      prompt += `, ${formData.restricoes}`;
    }
    
    if (formData.resolucao) {
      prompt += `, format ${formData.resolucao}`;
    }
    
    if (formData.detalhesAdicionais) {
      prompt += `. Extra details: ${formData.detalhesAdicionais}`;
    }

    setGeneratedPrompt(prompt);
    setShowResult(true);
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Erro ao copiar:', err);
    }
  };

  const clearForm = () => {
    setFormData({
      tema: '',
      estiloArtistico: '',
      emocao: '',
      paletaCores: [],
      iluminacao: '',
      angulo: '',
      elementoPrincipal: '',
      elementosSecundarios: [],
      detalhesAdicionais: '',
      restricoes: '',
      resolucao: ''
    });
    setGeneratedPrompt('');
    setShowResult(false);
  };

  const usePopularPrompt = (prompt: string) => {
    handleInputChange('tema', prompt);
    handleInputChange('estiloArtistico', 'photorealistic');
    handleInputChange('emocao', 'inspiring');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-2 shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                <img 
                  alt="Prefeitura de Vila Velha" 
                  className="w-full h-full object-contain brightness-0 invert" 
                  src="https://vagaescolar.vilavelha.es.gov.br/assets/logo-93ce299a.svg"
                />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Gerador de Prompts</h1>
                <p className="text-gray-600 text-sm font-medium">Sistema de Comunicação Integrada</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-100/80 transition-all duration-200 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900 text-sm">{user.name}</p>
                <p className="text-xs text-gray-600">{user.role}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 min-h-screen">
          <div className="p-6">
            <nav className="space-y-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.href)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left rounded-xl hover:bg-blue-50/80 transition-all duration-200 cursor-pointer group"
                >
                  <div className="flex items-center space-x-3">
                    <i className={`${item.icon} text-gray-600 group-hover:text-blue-600 transition-colors`}></i>
                    <span className="font-medium text-gray-700 group-hover:text-blue-700 transition-colors">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <main className="flex-1 p-8 overflow-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 rounded-3xl p-8 mb-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20"></div>
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
                  <i className="ri-brain-line text-3xl text-white"></i>
                </div>
                <div>
                  <h1 className="text-4xl font-bold mb-2">Gerador de Prompt Mestre</h1>
                  <p className="text-purple-100 text-lg mb-4">Crie prompts profissionais para IAs de geração de imagens</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                      <i className="ri-magic-line mr-2"></i>
                      IA Otimizado
                    </div>
                    <div className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                      <i className="ri-english-input mr-2"></i>
                      Saída em Inglês
                    </div>
                    <div className="flex items-center bg-white/20 px-3 py-1 rounded-full">
                      <i className="ri-government-line mr-2"></i>
                      Governo Municipal
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold mb-2">15 Campos</div>
                <div className="text-purple-200">Configuração Completa</div>
                <div className="text-sm text-purple-300 mt-2">+50 Opções Disponíveis</div>
              </div>
            </div>
          </div>

          {/* Popular Prompts */}
          <div className="mb-8">
            <Card variant="glass" className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <i className="ri-fire-line mr-3 text-red-600"></i>
                Prompts Populares para Governo Municipal
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                {promptsPopulares.map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => usePopularPrompt(prompt)}
                    className="p-4 text-left rounded-xl border-2 border-gray-200 hover:border-purple-300 hover:bg-purple-50/50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                        <i className="ri-lightbulb-line text-purple-600"></i>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-900 font-medium text-sm">{prompt}</p>
                        <p className="text-xs text-gray-500 mt-1">Clique para usar como base</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Formulário */}
            <div className="lg:col-span-2 space-y-6">
              {/* Informações Básicas */}
              <Card variant="glass" className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <i className="ri-edit-line mr-3 text-blue-600"></i>
                  Informações Básicas
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-lg font-semibold text-gray-900 mb-3">
                      Tema / Assunto Principal *
                    </label>
                    <input
                      type="text"
                      value={formData.tema}
                      onChange={(e) => handleInputChange('tema', e.target.value)}
                      placeholder="Ex: futuristic city, magical forest, vintage car..."
                      className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-lg font-semibold text-gray-900 mb-3">
                      Elemento Principal *
                    </label>
                    <input
                      type="text"
                      value={formData.elementoPrincipal}
                      onChange={(e) => handleInputChange('elementoPrincipal', e.target.value)}
                      placeholder="Ex: a majestic dragon, beautiful woman, modern building..."
                      className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-lg font-semibold text-gray-900 mb-3">
                      Elementos Secundários
                    </label>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {formData.elementosSecundarios.map((elemento, index) => (
                          <div key={index} className="flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                            <span>{elemento}</span>
                            <button
                              onClick={() => removeElementoSecundario(index)}
                              className="ml-2 text-blue-600 hover:text-blue-800 cursor-pointer"
                            >
                              <i className="ri-close-line"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                      <Button 
                        variant="ghost" 
                        onClick={addElementoSecundario}
                        className="w-full border-dashed border-2 border-gray-300 hover:border-blue-400"
                      >
                        <i className="ri-add-line mr-2"></i>
                        Adicionar Elemento
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Estilo Artístico */}
              <Card variant="glass" className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <i className="ri-palette-line mr-3 text-purple-600"></i>
                  Estilo Artístico *
                </h3>
                
                <div className="grid md:grid-cols-3 gap-3">
                  {estilosArtisticos.map((estilo) => (
                    <button
                      key={estilo.value}
                      onClick={() => handleInputChange('estiloArtistico', estilo.value)}
                      className={`p-4 rounded-xl border-2 transition-all cursor-pointer text-left ${
                        formData.estiloArtistico === estilo.value
                          ? 'border-purple-500 bg-purple-50 shadow-lg'
                          : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <i className={`${estilo.icon} text-purple-600 text-xl`}></i>
                        <span className="font-medium text-gray-900">{estilo.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </Card>

              {/* Emoção e Atmosfera */}
              <Card variant="glass" className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <i className="ri-emotion-line mr-3 text-orange-600"></i>
                  Emoção / Atmosfera
                </h3>
                
                <div className="grid md:grid-cols-2 gap-3">
                  {emocoes.map((emocao) => (
                    <button
                      key={emocao.value}
                      onClick={() => handleInputChange('emocao', emocao.value)}
                      className={`p-4 rounded-xl border-2 transition-all cursor-pointer text-left ${
                        formData.emocao === emocao.value
                          ? `border-${emocao.color}-500 bg-${emocao.color}-50 shadow-lg`
                          : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <i className={`${emocao.icon} text-${emocao.color}-600 text-xl`}></i>
                        <span className="font-medium text-gray-900">{emocao.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </Card>

              {/* Paleta de Cores */}
              <Card variant="glass" className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <i className="ri-contrast-drop-2-line mr-3 text-green-600"></i>
                  Paleta de Cores
                </h3>
                
                <div className="grid md:grid-cols-2 gap-3">
                  {coresPaleta.map((cor) => (
                    <label
                      key={cor.value}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.paletaCores.includes(cor.value)
                          ? 'border-green-500 bg-green-50 shadow-lg'
                          : 'border-gray-200 hover:border-green-300 hover:bg-green-50/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={formData.paletaCores.includes(cor.value)}
                          onChange={() => handleArrayToggle('paletaCores', cor.value)}
                          className="w-5 h-5 text-green-600 rounded focus:ring-green-500"
                        />
                        <div className={`w-8 h-8 rounded-lg ${cor.color} border border-gray-300`}></div>
                        <span className="font-medium text-gray-900">{cor.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </Card>

              {/* Configurações Técnicas */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Iluminação */}
                <Card variant="glass" className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <i className="ri-sun-line mr-2 text-yellow-600"></i>
                    Iluminação
                  </h3>
                  
                  <div className="space-y-2">
                    {iluminacoes.map((iluminacao) => (
                      <button
                        key={iluminacao.value}
                        onClick={() => handleInputChange('iluminacao', iluminacao.value)}
                        className={`w-full p-3 rounded-lg border-2 text-left transition-all cursor-pointer ${
                          formData.iluminacao === iluminacao.value
                            ? 'border-yellow-500 bg-yellow-50'
                            : 'border-gray-200 hover:border-yellow-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <i className={`${iluminacao.icon} text-yellow-600`}></i>
                          <span className="font-medium text-gray-900 text-sm">{iluminacao.label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </Card>

                {/* Ângulo da Câmera */}
                <Card variant="glass" className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <i className="ri-camera-line mr-2 text-indigo-600"></i>
                    Ângulo da Câmera
                  </h3>
                  
                  <div className="space-y-2">
                    {angulosCamera.map((angulo) => (
                      <button
                        key={angulo.value}
                        onClick={() => handleInputChange('angulo', angulo.value)}
                        className={`w-full p-3 rounded-lg border-2 text-left transition-all cursor-pointer ${
                          formData.angulo === angulo.value
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-gray-200 hover:border-indigo-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <i className={`${angulo.icon} text-indigo-600`}></i>
                          <span className="font-medium text-gray-900 text-sm">{angulo.label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Resolução */}
              <Card variant="glass" className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <i className="ri-aspect-ratio-line mr-3 text-pink-600"></i>
                  Resolução / Formato
                </h3>
                
                <div className="grid md:grid-cols-3 gap-4">
                  {resolucoes.map((resolucao) => (
                    <button
                      key={resolucao.value}
                      onClick={() => handleInputChange('resolucao', resolucao.value)}
                      className={`p-4 rounded-xl border-2 transition-all cursor-pointer text-center ${
                        formData.resolucao === resolucao.value
                          ? 'border-pink-500 bg-pink-50 shadow-lg'
                          : 'border-gray-200 hover:border-pink-300 hover:bg-pink-50/50'
                      }`}
                    >
                      <i className={`${resolucao.icon} text-2xl text-pink-600 mb-2 block`}></i>
                      <div className="font-semibold text-gray-900 mb-1">{resolucao.label}</div>
                      <div className="text-xs text-gray-600">{resolucao.description}</div>
                    </button>
                  ))}
                </div>
              </Card>

              {/* Campos Extras */}
              <Card variant="glass" className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <i className="ri-settings-3-line mr-3 text-gray-600"></i>
                  Configurações Extras
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-lg font-semibold text-gray-900 mb-3">
                      Detalhes Adicionais
                    </label>
                    <textarea
                      value={formData.detalhesAdicionais}
                      onChange={(e) => handleInputChange('detalhesAdicionais', e.target.value)}
                      placeholder="Ex: with flowing hair, wearing ancient armor, surrounded by magical particles..."
                      className="w-full h-24 p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent resize-none transition-all"
                      maxLength={300}
                    />
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-sm text-gray-500">Especifique detalhes únicos</p>
                      <span className="text-xs text-gray-400">{formData.detalhesAdicionais.length}/300</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-lg font-semibold text-gray-900 mb-3">
                      Restrições
                    </label>
                    <input
                      type="text"
                      value={formData.restricoes}
                      onChange={(e) => handleInputChange('restricoes', e.target.value)}
                      placeholder="Ex: no people, no animals, no text, no watermarks..."
                      className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all"
                    />
                    <p className="text-sm text-gray-500 mt-2">O que NÃO deve aparecer na imagem</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Painel Lateral */}
            <div className="space-y-6">
              {/* Resumo */}
              <Card variant="elevated" className="p-6 sticky top-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <i className="ri-file-list-3-line mr-2 text-blue-600"></i>
                  Resumo
                </h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tema:</span>
                    <span className="font-medium text-gray-900 text-right max-w-32 truncate">
                      {formData.tema || '-'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estilo:</span>
                    <span className="font-medium text-gray-900">
                      {estilosArtisticos.find(e => e.value === formData.estiloArtistico)?.label || '-'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Emoção:</span>
                    <span className="font-medium text-gray-900">
                      {emocoes.find(e => e.value === formData.emocao)?.label || '-'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cores:</span>
                    <span className="font-medium text-gray-900">
                      {formData.paletaCores.length || '0'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Resolução:</span>
                    <span className="font-medium text-gray-900">
                      {formData.resolucao || '-'}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600">Progresso:</span>
                    <span className="text-sm font-medium text-gray-900">
                      {[formData.tema, formData.estiloArtistico, formData.elementoPrincipal].filter(Boolean).length}/3 obrigatórios
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${([formData.tema, formData.estiloArtistico, formData.elementoPrincipal].filter(Boolean).length / 3) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button 
                    variant="primary" 
                    onClick={generatePrompt}
                    disabled={!formData.tema || !formData.estiloArtistico || !formData.elementoPrincipal}
                    className="w-full"
                    size="lg"
                  >
                    <i className="ri-magic-line mr-2"></i>
                    Gerar Prompt
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    onClick={clearForm}
                    className="w-full"
                  >
                    <i className="ri-refresh-line mr-2"></i>
                    Limpar Tudo
                  </Button>
                </div>
              </Card>

              {/* Estatísticas */}
              <Card variant="glass" className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <i className="ri-bar-chart-line mr-2 text-green-600"></i>
                  Estatísticas
                </h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Prompts Gerados Hoje</span>
                    <span className="font-bold text-gray-900">24</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Média de Qualidade</span>
                    <span className="font-bold text-green-600">9.2/10</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Tempo Médio</span>
                    <span className="font-bold text-gray-900">3.5min</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Taxa de Sucesso</span>
                    <span className="font-bold text-blue-600">94%</span>
                  </div>
                </div>
              </Card>

              {/* Dicas */}
              <Card variant="glass" className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <i className="ri-lightbulb-line mr-2 text-yellow-600"></i>
                  Dicas Profissionais
                </h3>
                
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-600 mr-2 mt-0.5 flex-shrink-0"></i>
                    Seja específico no tema para melhores resultados
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-600 mr-2 mt-0.5 flex-shrink-0"></i>
                    Combine cores e iluminação para criar atmosfera
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-600 mr-2 mt-0.5 flex-shrink-0"></i>
                    Use restrições para evitar elementos indesejados
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-600 mr-2 mt-0.5 flex-shrink-0"></i>
                    Teste diferentes estilos artísticos
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-600 mr-2 mt-0.5 flex-shrink-0"></i>
                    Para governo: use tons profissionais
                  </li>
                </ul>
              </Card>
            </div>
          </div>

          {/* Resultado */}
          {showResult && (
            <Card variant="elevated" className="mt-8 p-6 border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                  <i className="ri-file-text-line mr-3 text-blue-600"></i>
                  Prompt Gerado
                </h3>
                <Badge variant="success" size="lg">
                  <i className="ri-check-line mr-1"></i>
                  Pronto
                </Badge>
              </div>

              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-gray-600">PROMPT FINAL:</span>
                  <div className="flex items-center text-sm text-gray-500">
                    <i className="ri-english-input mr-1"></i>
                    Inglês • {generatedPrompt.length} caracteres
                  </div>
                </div>
                <p className="text-gray-900 font-mono text-sm leading-relaxed whitespace-pre-wrap bg-gray-50 p-4 rounded-lg">
                  {generatedPrompt}
                </p>
              </div>

              <div className="flex space-x-4">
                <Button 
                  variant="primary" 
                  onClick={copyPrompt}
                  className="flex-1"
                  size="lg"
                >
                  {copySuccess ? (
                    <>
                      <i className="ri-check-line mr-2"></i>
                      Copiado!
                    </>
                  ) : (
                    <>
                      <i className="ri-clipboard-line mr-2"></i>
                      Copiar Prompt
                    </>
                  )}
                </Button>
                
                <Button 
                  variant="ghost" 
                  onClick={() => setShowResult(false)}
                >
                  <i className="ri-close-line mr-2"></i>
                  Fechar
                </Button>
                
                <Button 
                  variant="secondary" 
                  onClick={clearForm}
                >
                  <i className="ri-refresh-line mr-2"></i>
                  Novo Prompt
                </Button>
              </div>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
};

export default PromptGenerator;
