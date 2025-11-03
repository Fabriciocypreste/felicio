import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const VideoGenerator = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  const [videoScript, setVideoScript] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('institucional');
  const [selectedDuration, setSelectedDuration] = useState('30s');
  const [selectedFormat, setSelectedFormat] = useState('horizontal');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideos, setGeneratedVideos] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('generator');

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const videoStyles = [
    { 
      id: 'institucional', 
      name: 'Institucional', 
      description: 'Elegante e profissional',
      preview: 'https://readdy.ai/api/search-image?query=institutional%20government%20video%20style%20professional%20elegant%20Vila%20Velha%20communication&width=200&height=150&seq=video_inst&orientation=landscape'
    },
    { 
      id: 'moderno', 
      name: 'Moderno', 
      description: 'Visual contemporâneo',
      preview: 'https://readdy.ai/api/search-image?query=modern%20contemporary%20video%20design%20municipal%20communication%20dynamic%20motion%20graphics&width=200&height=150&seq=video_modern&orientation=landscape'
    },
    { 
      id: 'animado', 
      name: 'Animado', 
      description: 'Com animações dinâmicas',
      preview: 'https://readdy.ai/api/search-image?query=animated%20motion%20graphics%20government%20video%20colorful%20dynamic%20presentation%20style&width=200&height=150&seq=video_anim&orientation=landscape'
    },
    { 
      id: 'documentario', 
      name: 'Documentário', 
      description: 'Narrativa informativa',
      preview: 'https://readdy.ai/api/search-image?query=documentary%20style%20government%20video%20informative%20narrative%20professional%20filming&width=200&height=150&seq=video_doc&orientation=landscape'
    },
    { 
      id: 'social', 
      name: 'Redes Sociais', 
      description: 'Otimizado para social media',
      preview: 'https://readdy.ai/api/search-image?query=social%20media%20video%20style%20engaging%20colorful%20government%20communication%20instagram%20facebook&width=200&height=150&seq=video_social&orientation=landscape'
    },
    { 
      id: 'educativo', 
      name: 'Educativo', 
      description: 'Didático e explicativo',
      preview: 'https://readdy.ai/api/search-image?query=educational%20video%20style%20government%20tutorial%20informative%20teaching%20presentation&width=200&height=150&seq=video_edu&orientation=landscape'
    }
  ];

  const videoDurations = [
    { id: '15s', name: '15 segundos', description: 'Stories, TikTok' },
    { id: '30s', name: '30 segundos', description: 'Instagram, Facebook' },
    { id: '60s', name: '1 minuto', description: 'YouTube, LinkedIn' },
    { id: '120s', name: '2 minutos', description: 'Apresentações' },
    { id: '300s', name: '5 minutos', description: 'Conteúdo longo' }
  ];

  const videoFormats = [
    { id: 'horizontal', name: '16:9 Horizontal', description: 'YouTube, Facebook' },
    { id: 'vertical', name: '9:16 Vertical', description: 'Stories, TikTok' },
    { id: 'square', name: '1:1 Quadrado', description: 'Instagram Feed' }
  ];

  const videoTemplates = [
    {
      category: 'Institucional',
      templates: [
        'Apresentação da nova gestão municipal de Vila Velha',
        'Relatório anual de realizações da prefeitura',
        'Transparência na gestão pública municipal',
        'Mensagem do prefeito para a população'
      ]
    },
    {
      category: 'Serviços Públicos',
      templates: [
        'Como solicitar serviços online da prefeitura',
        'Guia de atendimento nos postos de saúde',
        'Processo de matrícula escolar municipal',
        'Serviços de limpeza urbana e coleta'
      ]
    },
    {
      category: 'Eventos e Campanhas',
      templates: [
        'Festival de inverno Vila Velha 2024',
        'Campanha de vacinação contra gripe',
        'Evento cultural no centro histórico',
        'Campanha de conscientização ambiental'
      ]
    },
    {
      category: 'Obras e Desenvolvimento',
      templates: [
        'Nova escola municipal em construção',
        'Revitalização da orla da Praia da Costa',
        'Obras de pavimentação nos bairros',
        'Novo centro de saúde em funcionamento'
      ]
    }
  ];

  const recentVideos = [
    {
      id: 1,
      title: 'Festival de Inverno Vila Velha',
      script: 'Divulgação do maior festival cultural da cidade',
      style: 'Animado',
      duration: '30s',
      format: '16:9',
      thumbnail: 'https://readdy.ai/api/search-image?query=Vila%20Velha%20winter%20festival%20cultural%20event%20video%20thumbnail%20colorful%20stage%20performance&width=400&height=225&seq=video_thumb1&orientation=landscape',
      views: 2340,
      date: '2024-01-20'
    },
    {
      id: 2,
      title: 'Nova Escola Municipal',
      script: 'Inauguração da escola do bairro Jardim Asteca',
      style: 'Institucional',
      duration: '60s',
      format: '16:9',
      thumbnail: 'https://readdy.ai/api/search-image?query=modern%20school%20building%20Vila%20Velha%20inauguration%20ceremony%20education%20facility%20video%20thumbnail&width=400&height=225&seq=video_thumb2&orientation=landscape',
      views: 1890,
      date: '2024-01-18'
    },
    {
      id: 3,
      title: 'Campanha Vacinação',
      script: 'Importância da vacinação infantil',
      style: 'Educativo',
      duration: '45s',
      format: '1:1',
      thumbnail: 'https://readdy.ai/api/search-image?query=vaccination%20campaign%20children%20health%20care%20Vila%20Velha%20medical%20video%20thumbnail&width=400&height=400&seq=video_thumb3&orientation=squarish',
      views: 3120,
      date: '2024-01-15'
    },
    {
      id: 4,
      title: 'Meio Ambiente',
      script: 'Preservação das áreas verdes da cidade',
      style: 'Documentário',
      duration: '120s',
      format: '16:9',
      thumbnail: 'https://readdy.ai/api/search-image?query=Vila%20Velha%20environmental%20conservation%20green%20areas%20nature%20preservation%20video%20thumbnail&width=400&height=225&seq=video_thumb4&orientation=landscape',
      views: 1567,
      date: '2024-01-12'
    }
  ];

  const handleGenerateVideo = async () => {
    if (!videoScript.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate video generation
    setTimeout(() => {
      const newVideo = {
        id: Date.now(),
        title: videoScript.substring(0, 50) + '...',
        script: videoScript,
        style: selectedStyle,
        duration: selectedDuration,
        format: selectedFormat,
        thumbnail: `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28videoScript%20%20%20%20Vila%20Velha%20government%20video%20thumbnail%29%7D&width=400&height=${selectedFormat === 'vertical' ? '711' : selectedFormat === 'square' ? '400' : '225'}&seq=generated_video_${Date.now()}&orientation=${selectedFormat === 'vertical' ? 'portrait' : selectedFormat === 'square' ? 'squarish' : 'landscape'}`,
        views: 0,
        date: new Date().toISOString().split('T')[0],
        status: 'Processando...'
      };
      setGeneratedVideos([newVideo, ...generatedVideos]);
      setIsGenerating(false);
    }, 5000);
  };

  const videoFeatures = [
    {
      icon: 'ri-video-line',
      title: 'Geração Automática',
      description: 'Crie vídeos profissionais apenas descrevendo o conteúdo'
    },
    {
      icon: 'ri-voice-recognition-line',
      title: 'Narração IA',
      description: 'Vozes naturais e profissionais em português'
    },
    {
      icon: 'ri-music-2-line',
      title: 'Trilha Sonora',
      description: 'Música de fundo automática e adequada ao contexto'
    },
    {
      icon: 'ri-image-2-line',
      title: 'Imagens Contextuais',
      description: 'Imagens relacionadas ao conteúdo inseridas automaticamente'
    },
    {
      icon: 'ri-text',
      title: 'Legendas Automáticas',
      description: 'Legendas geradas automaticamente para acessibilidade'
    },
    {
      icon: 'ri-download-line',
      title: 'Multi-formato',
      description: 'Exporte em diversos formatos e resoluções'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl p-2 shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                <img 
                  alt="Prefeitura de Vila Velha" 
                  className="w-full h-full object-contain brightness-0 invert" 
                  src="https://vagaescolar.vilavelha.es.gov.br/assets/logo-93ce299a.svg"
                />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Gerador de Vídeos IA</h1>
                <p className="text-gray-600 text-sm font-medium">Crie vídeos profissionais com inteligência artificial</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              {/* Navigation */}
              <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-xl">
                <button
                  onClick={() => setActiveTab('generator')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all cursor-pointer ${
                    activeTab === 'generator' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-600 hover:text-red-600'
                  }`}
                >
                  <i className="ri-video-add-line mr-2"></i>
                  Gerador
                </button>
                <button
                  onClick={() => setActiveTab('library')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all cursor-pointer ${
                    activeTab === 'library' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-600 hover:text-red-600'
                  }`}
                >
                  <i className="ri-video-line mr-2"></i>
                  Biblioteca
                </button>
                <button
                  onClick={() => navigate('/art-generator')}
                  className="px-4 py-2 rounded-lg font-medium text-gray-600 hover:text-red-600 transition-all cursor-pointer"
                >
                  <i className="ri-image-line mr-2"></i>
                  Artes
                </button>
              </div>

              {/* User Profile */}
              <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-100/80 transition-all duration-200 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                  VE
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 text-sm">Video Editor</p>
                  <p className="text-xs text-gray-600">Editor de Vídeo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="px-6 py-8">
        {activeTab === 'generator' && (
          <>
            {/* Welcome Section */}
            <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="bg-gradient-to-r from-red-600 via-pink-600 to-red-700 rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-4">
                        <i className="ri-sparkling-line mr-2"></i>
                        NOVIDADE
                      </div>
                      <h1 className="text-4xl font-bold mb-3">Gerador de Vídeos com IA</h1>
                      <p className="text-red-100 text-lg mb-6">Crie vídeos profissionais para comunicação institucional usando inteligência artificial</p>
                      
                      {/* Features Grid */}
                      <div className="grid md:grid-cols-3 gap-4">
                        {videoFeatures.slice(0, 3).map((feature, index) => (
                          <div key={index} className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                            <i className={`${feature.icon} text-2xl text-red-200`}></i>
                            <div>
                              <h3 className="font-semibold text-sm">{feature.title}</h3>
                              <p className="text-xs text-red-200">{feature.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="w-32 h-32 bg-red-500/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <i className="ri-video-line text-6xl text-red-200"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
              {/* Generation Panel */}
              <div className="lg:col-span-2 space-y-6">
                {/* Script Input */}
                <div className={`bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Roteiro do Vídeo</h3>
                  <div className="space-y-6">
                    <textarea
                      value={videoScript}
                      onChange={(e) => setVideoScript(e.target.value)}
                      placeholder="Descreva o conteúdo do seu vídeo... Ex: Vídeo institucional sobre a inauguração da nova escola municipal no bairro Jardim Asteca, mostrando as instalações modernas e entrevistas com diretora e pais de alunos"
                      className="w-full h-32 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none transition-all duration-200"
                    />
                    
                    {/* Configuration Options */}
                    <div className="grid md:grid-cols-3 gap-6">
                      {/* Style Selection */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Estilo do Vídeo</label>
                        <div className="space-y-2">
                          {videoStyles.map((style) => (
                            <button
                              key={style.id}
                              onClick={() => setSelectedStyle(style.id)}
                              className={`w-full p-3 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                                selectedStyle === style.id
                                  ? 'bg-red-100 border-2 border-red-400 text-red-700'
                                  : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'
                              }`}
                            >
                              <div className="font-semibold text-sm">{style.name}</div>
                              <div className="text-xs opacity-75">{style.description}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Duration Selection */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Duração</label>
                        <div className="space-y-2">
                          {videoDurations.map((duration) => (
                            <button
                              key={duration.id}
                              onClick={() => setSelectedDuration(duration.id)}
                              className={`w-full p-3 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                                selectedDuration === duration.id
                                  ? 'bg-red-100 border-2 border-red-400 text-red-700'
                                  : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'
                              }`}
                            >
                              <div className="font-semibold text-sm">{duration.name}</div>
                              <div className="text-xs opacity-75">{duration.description}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Format Selection */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Formato</label>
                        <div className="space-y-2">
                          {videoFormats.map((format) => (
                            <button
                              key={format.id}
                              onClick={() => setSelectedFormat(format.id)}
                              className={`w-full p-3 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                                selectedFormat === format.id
                                  ? 'bg-red-100 border-2 border-red-400 text-red-700'
                                  : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'
                              }`}
                            >
                              <div className="font-semibold text-sm">{format.name}</div>
                              <div className="text-xs opacity-75">{format.description}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Generate Button */}
                    <button
                      onClick={handleGenerateVideo}
                      disabled={!videoScript.trim() || isGenerating}
                      className="w-full px-8 py-4 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-2xl font-bold hover:from-red-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer whitespace-nowrap shadow-lg shadow-red-600/25"
                    >
                      {isGenerating ? (
                        <>
                          <i className="ri-loader-4-line mr-2 animate-spin"></i>
                          Gerando Vídeo... (Tempo estimado: 2-5 min)
                        </>
                      ) : (
                        <>
                          <i className="ri-video-add-line mr-2"></i>
                          Gerar Vídeo com IA
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Generated Video Preview */}
                {(generatedVideos.length > 0 || isGenerating) && (
                  <div className={`bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Vídeo Gerado</h3>
                    
                    {isGenerating ? (
                      <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center">
                        <div className="text-center">
                          <i className="ri-video-line text-4xl text-gray-400 mb-4 animate-pulse"></i>
                          <p className="text-gray-600 font-medium">Processando vídeo...</p>
                          <p className="text-sm text-gray-500 mt-2">Isso pode levar alguns minutos</p>
                          <div className="w-64 bg-gray-200 rounded-full h-2 mt-4">
                            <div className="bg-red-500 h-2 rounded-full animate-pulse" style={{width: '45%'}}></div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      generatedVideos.length > 0 && (
                        <div className="space-y-4">
                          {generatedVideos.slice(0, 1).map((video) => (
                            <div key={video.id} className="border border-gray-200 rounded-xl overflow-hidden">
                              <div className="aspect-video bg-gray-100 flex items-center justify-center relative">
                                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                  <button className="w-16 h-16 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center text-white transition-all duration-200 cursor-pointer">
                                    <i className="ri-play-fill text-2xl ml-1"></i>
                                  </button>
                                </div>
                                <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/70 text-white text-sm rounded">
                                  {video.duration}
                                </div>
                              </div>
                              <div className="p-4">
                                <h4 className="font-semibold text-gray-900 mb-2">{video.title}</h4>
                                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                                  <span>Estilo: {video.style}</span>
                                  <span>Formato: {video.format}</span>
                                  <span className="text-orange-600">{video.status || 'Concluído'}</span>
                                </div>
                                <div className="flex space-x-2">
                                  <button className="flex-1 px-4 py-2 bg-red-50 text-red-600 rounded-xl font-semibold hover:bg-red-100 transition-all duration-200 cursor-pointer whitespace-nowrap">
                                    <i className="ri-download-line mr-2"></i>
                                    Baixar MP4
                                  </button>
                                  <button className="flex-1 px-4 py-2 bg-gray-50 text-gray-600 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 cursor-pointer whitespace-nowrap">
                                    <i className="ri-share-line mr-2"></i>
                                    Compartilhar
                                  </button>
                                  <button className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl font-semibold hover:bg-blue-100 transition-all duration-200 cursor-pointer whitespace-nowrap">
                                    <i className="ri-edit-line mr-2"></i>
                                    Editar
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Video Templates */}
                <div className={`bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Templates de Vídeo</h3>
                  <div className="space-y-4">
                    {videoTemplates.map((category, catIndex) => (
                      <div key={catIndex}>
                        <h4 className="font-semibold text-gray-800 mb-2 text-sm">{category.category}</h4>
                        <div className="space-y-2">
                          {category.templates.slice(0, 2).map((template, index) => (
                            <button
                              key={index}
                              onClick={() => setVideoScript(template)}
                              className="w-full text-left p-3 bg-gray-50 hover:bg-red-50 hover:text-red-700 rounded-xl text-sm transition-all duration-200 cursor-pointer border border-gray-100 hover:border-red-200"
                            >
                              <i className="ri-video-line mr-2"></i>
                              {template}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Video Features */}
                <div className={`bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Recursos Avançados</h3>
                  <div className="space-y-4">
                    {videoFeatures.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50/50 rounded-xl">
                        <i className={`${feature.icon} text-red-600 text-xl mt-0.5`}></i>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-sm">{feature.title}</h4>
                          <p className="text-xs text-gray-600">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className={`bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Estatísticas</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Vídeos Gerados</span>
                      <span className="font-bold text-gray-900">127</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Este Mês</span>
                      <span className="font-bold text-green-600">+34</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Tempo Médio</span>
                      <span className="font-bold text-gray-900">3.2 min</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Taxa de Sucesso</span>
                      <span className="font-bold text-green-600">98.5%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Visualizações</span>
                      <span className="font-bold text-gray-900">45.7k</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'library' && (
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Biblioteca de Vídeos</h2>
              <p className="text-gray-600">Seus vídeos criados e mais populares</p>
            </div>

            {/* Video Library Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentVideos.map((video) => (
                <div key={video.id} className="group bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="aspect-video overflow-hidden relative">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button className="w-16 h-16 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center text-white transition-all duration-200 cursor-pointer">
                        <i className="ri-play-fill text-2xl ml-1"></i>
                      </button>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 text-white text-xs rounded">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{video.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{video.script}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span>{video.style}</span>
                      <span>{video.format}</span>
                      <span>{new Date(video.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-xs text-gray-500">
                        <i className="ri-eye-line mr-1"></i>
                        {video.views.toLocaleString()} views
                      </div>
                      <div className="flex space-x-1">
                        <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 cursor-pointer">
                          <i className="ri-download-line"></i>
                        </button>
                        <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 cursor-pointer">
                          <i className="ri-share-line"></i>
                        </button>
                        <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 cursor-pointer">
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
      </main>
    </div>
  );
};

export default VideoGenerator;