
import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';

const SEMCOMCreatives = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const creatives = [
    {
      id: 1,
      nome: 'Vídeo - Apresentação SEMCOM',
      tipo: 'Vídeo',
      formato: '1:1',
      dimensoes: '1080x1080',
      performance: 'Alta',
      ctr: 4.2,
      cpc: 1.89,
      impressoes: 25400,
      status: 'Ativo',
      campanhasUsando: 3,
      dataUpload: '5 dias atrás',
      thumbnail: 'https://readdy.ai/api/search-image?query=professional%20business%20presentation%20video%20thumbnail%20with%20modern%20blue%20gradient%20background%2C%20SEMCOM%20logo%2C%20corporate%20style%2C%20high%20quality&width=400&height=400&seq=creative1&orientation=squarish'
    },
    {
      id: 2,
      nome: 'Carrossel - Funcionalidades',
      tipo: 'Carrossel',
      formato: '1:1',
      dimensoes: '1080x1080',
      performance: 'Média',
      ctr: 2.8,
      cpc: 2.45,
      impressoes: 18200,
      status: 'Ativo',
      campanhasUsando: 2,
      dataUpload: '1 semana atrás',
      thumbnail: 'https://readdy.ai/api/search-image?query=professional%20carousel%20ad%20design%20showing%20multiple%20software%20features%2C%20clean%20modern%20interface%2C%20blue%20corporate%20colors%2C%20dashboard%20screenshots&width=400&height=400&seq=creative2&orientation=squarish'
    },
    {
      id: 3,
      nome: 'Imagem - CTA Demonstração',
      tipo: 'Imagem',
      formato: '16:9',
      dimensoes: '1200x628',
      performance: 'Baixa',
      ctr: 1.5,
      cpc: 4.20,
      impressoes: 8900,
      status: 'Pausado',
      campanhasUsando: 1,
      dataUpload: '2 semanas atrás',
      thumbnail: 'https://readdy.ai/api/search-image?query=professional%20call-to-action%20advertisement%20with%20demonstration%20button%2C%20corporate%20blue%20design%2C%20clean%20minimal%20layout%2C%20business%20software%20promotion&width=400&height=400&seq=creative3&orientation=squarish'
    },
    {
      id: 4,
      nome: 'Vídeo - Depoimento Cliente',
      tipo: 'Vídeo',
      formato: '9:16',
      dimensoes: '1080x1920',
      performance: 'Alta',
      ctr: 5.1,
      cpc: 1.45,
      impressoes: 32100,
      status: 'Ativo',
      campanhasUsando: 4,
      dataUpload: '3 dias atrás',
      thumbnail: 'https://readdy.ai/api/search-image?query=professional%20customer%20testimonial%20video%20thumbnail%2C%20satisfied%20business%20client%20speaking%2C%20office%20background%2C%20trustworthy%20corporate%20atmosphere&width=400&height=400&seq=creative4&orientation=squarish'
    },
    {
      id: 5,
      nome: 'Imagem - Resultados ROI',
      tipo: 'Imagem',
      formato: '1:1',
      dimensoes: '1080x1080',
      performance: 'Média',
      ctr: 3.2,
      cpc: 2.80,
      impressoes: 15600,
      status: 'Ativo',
      campanhasUsando: 2,
      dataUpload: '4 dias atrás',
      thumbnail: 'https://readdy.ai/api/search-image?query=professional%20ROI%20results%20infographic%20with%20charts%20and%20statistics%2C%20business%20growth%20metrics%2C%20blue%20corporate%20colors%2C%20clean%20data%20visualization&width=400&height=400&seq=creative5&orientation=squarish'
    },
    {
      id: 6,
      nome: 'Carrossel - Planos e Preços',
      tipo: 'Carrossel',
      formato: '1:1',
      dimensoes: '1080x1080',
      performance: 'Alta',
      ctr: 4.8,
      cpc: 2.10,
      impressoes: 28900,
      status: 'Ativo',
      campanhasUsando: 3,
      dataUpload: '1 semana atrás',
      thumbnail: 'https://readdy.ai/api/search-image?query=professional%20pricing%20plans%20carousel%20design%2C%20multiple%20subscription%20tiers%2C%20clean%20corporate%20layout%2C%20blue%20gradient%20background%2C%20pricing%20tables&width=400&height=400&seq=creative6&orientation=squarish'
    }
  ];

  const getPerformanceBadge = (performance: string) => {
    const colors = {
      'Alta': 'bg-green-100 text-green-800',
      'Média': 'bg-yellow-100 text-yellow-800',
      'Baixa': 'bg-red-100 text-red-800'
    };

    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${colors[performance as keyof typeof colors]}`}>
        {performance}
      </span>
    );
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      'Ativo': 'bg-green-100 text-green-800',
      'Pausado': 'bg-red-100 text-red-800',
      'Rascunho': 'bg-gray-100 text-gray-800'
    };

    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${colors[status as keyof typeof colors]}`}>
        {status}
      </span>
    );
  };

  const getTypeIcon = (tipo: string) => {
    const icons = {
      'Vídeo': 'ri-video-line',
      'Imagem': 'ri-image-line',
      'Carrossel': 'ri-slideshow-line'
    };

    return icons[tipo as keyof typeof icons] || 'ri-file-line';
  };

  const filteredCreatives = creatives.filter(creative => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'video') return creative.tipo === 'Vídeo';
    if (activeFilter === 'image') return creative.tipo === 'Imagem';
    if (activeFilter === 'carousel') return creative.tipo === 'Carrossel';
    if (activeFilter === 'high') return creative.performance === 'Alta';
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 flex">
      <Sidebar activeItem="creatives" />
      
      <div className="flex-1 flex flex-col">
        <TopBar title="Biblioteca de Criativos" />
        
        <main className="flex-1 p-8 overflow-auto">
          {/* Header */}
          <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Criativos</h2>
                <p className="text-gray-600">Gerencie todos os seus materiais para campanhas</p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium shadow-lg"
                >
                  <i className="ri-upload-line mr-2"></i>
                  Upload Criativo
                </button>
                <button className="px-4 py-3 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors font-medium">
                  <i className="ri-palette-line mr-2"></i>
                  Criar com IA
                </button>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeFilter === 'all' 
                    ? 'bg-indigo-100 text-indigo-700' 
                    : 'bg-gray-100 text-gray-600 hover:bg-indigo-50'
                }`}
              >
                Todos ({creatives.length})
              </button>
              <button
                onClick={() => setActiveFilter('video')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeFilter === 'video' 
                    ? 'bg-indigo-100 text-indigo-700' 
                    : 'bg-gray-100 text-gray-600 hover:bg-indigo-50'
                }`}
              >
                <i className="ri-video-line mr-1"></i>
                Vídeos ({creatives.filter(c => c.tipo === 'Vídeo').length})
              </button>
              <button
                onClick={() => setActiveFilter('image')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeFilter === 'image' 
                    ? 'bg-indigo-100 text-indigo-700' 
                    : 'bg-gray-100 text-gray-600 hover:bg-indigo-50'
                }`}
              >
                <i className="ri-image-line mr-1"></i>
                Imagens ({creatives.filter(c => c.tipo === 'Imagem').length})
              </button>
              <button
                onClick={() => setActiveFilter('carousel')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeFilter === 'carousel' 
                    ? 'bg-indigo-100 text-indigo-700' 
                    : 'bg-gray-100 text-gray-600 hover:bg-indigo-50'
                }`}
              >
                <i className="ri-slideshow-line mr-1"></i>
                Carrosséis ({creatives.filter(c => c.tipo === 'Carrossel').length})
              </button>
              <button
                onClick={() => setActiveFilter('high')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeFilter === 'high' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-100 text-gray-600 hover:bg-green-50'
                }`}
              >
                <i className="ri-star-line mr-1"></i>
                Alta Performance
              </button>
            </div>

            <div className="flex items-center space-x-3">
              <div className="relative">
                <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="text"
                  placeholder="Buscar criativos..."
                  className="pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <select className="px-4 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                <option>Ordenar por: Mais recente</option>
                <option>Ordenar por: Performance</option>
                <option>Ordenar por: CTR</option>
                <option>Ordenar por: Nome</option>
              </select>
            </div>
          </div>

          {/* Creatives Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCreatives.map((creative) => (
              <div key={creative.id} className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
                {/* Creative Preview */}
                <div className="relative h-64 bg-gradient-to-br from-indigo-100 to-purple-100 overflow-hidden">
                  <img 
                    src={creative.thumbnail}
                    alt={creative.nome}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        const iconContainer = document.createElement('div');
                        iconContainer.className = 'w-full h-full flex items-center justify-center';
                        iconContainer.innerHTML = `<i class="${getTypeIcon(creative.tipo)} text-6xl text-indigo-400"></i>`;
                        parent.appendChild(iconContainer);
                      }
                    }}
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-lg bg-white/90 backdrop-blur-sm ${
                      creative.tipo === 'Vídeo' ? 'text-red-700' :
                      creative.tipo === 'Carrossel' ? 'text-purple-700' :
                      'text-blue-700'
                    }`}>
                      <i className={`${getTypeIcon(creative.tipo)} mr-1`}></i>
                      {creative.tipo}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    {getPerformanceBadge(creative.performance)}
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="px-2 py-1 text-xs font-medium rounded-lg bg-black/50 text-white backdrop-blur-sm">
                      {creative.formato}
                    </span>
                  </div>
                </div>

                {/* Creative Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-900 text-sm leading-tight">{creative.nome}</h3>
                    {getStatusBadge(creative.status)}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-gray-600">CTR:</span>
                      <span className={`ml-2 font-semibold ${
                        creative.ctr >= 4 ? 'text-green-600' : 
                        creative.ctr >= 2 ? 'text-yellow-600' : 
                        'text-red-600'
                      }`}>
                        {creative.ctr}%
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">CPC:</span>
                      <span className="ml-2 font-semibold text-blue-600">R$ {creative.cpc}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Impressões:</span>
                      <span className="ml-2 font-semibold text-gray-800">{creative.impressoes.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Campanhas:</span>
                      <span className="ml-2 font-semibold text-purple-600">{creative.campanhasUsando}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{creative.dimensoes}</span>
                    <span>{creative.dataUpload}</span>
                  </div>

                  <div className="flex space-x-2">
                    <button className="flex-1 px-3 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors text-sm font-medium">
                      <i className="ri-play-line mr-1"></i>
                      Usar
                    </button>
                    <button className="flex-1 px-3 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium">
                      <i className="ri-edit-line mr-1"></i>
                      Editar
                    </button>
                    <button className="px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                      <i className="ri-download-line"></i>
                    </button>
                    <button className="px-3 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors text-sm font-medium">
                      <i className="ri-share-line"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Upload Modal */}
          {showUploadModal && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-white rounded-3xl p-8 max-w-2xl w-full mx-4 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Upload Novo Criativo</h3>
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="text-gray-500 hover:text-gray-700 p-2"
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Upload Area */}
                  <div className="border-2 border-dashed border-indigo-300 rounded-2xl p-12 text-center hover:border-indigo-400 transition-colors">
                    <i className="ri-upload-cloud-line text-6xl text-indigo-400 mb-4 block"></i>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Arraste arquivos aqui ou clique para upload</h4>
                    <p className="text-gray-600 mb-4">Suporta JPG, PNG, MP4, GIF até 50MB</p>
                    <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium">
                      Selecionar Arquivos
                    </button>
                  </div>

                  {/* Creative Details */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Nome do Criativo
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="Ex: Vídeo - Apresentação SEMCOM"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Tipo de Criativo
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        <option>Imagem</option>
                        <option>Vídeo</option>
                        <option>Carrossel</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Tags (opcional)
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Ex: apresentação, demo, leads"
                    />
                    <p className="text-sm text-gray-500 mt-1">Separe as tags por vírgula</p>
                  </div>

                  <div className="flex space-x-4">
                    <button className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-semibold">
                      <i className="ri-upload-line mr-2"></i>
                      Fazer Upload
                    </button>
                    <button
                      onClick={() => setShowUploadModal(false)}
                      className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-semibold"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SEMCOMCreatives;
