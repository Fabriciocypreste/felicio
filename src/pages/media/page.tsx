
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MediaManagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('fotos');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedFiles, setSelectedFiles] = useState<number[]>([]);

  const fotos = [
    {
      id: 1,
      nome: 'inauguracao_escola_centro.jpg',
      categoria: 'Eventos',
      data: '2024-01-20',
      tamanho: '2.4 MB',
      dimensoes: '1920x1080',
      autor: 'Carlos Photographer',
      tags: ['educação', 'inauguração', 'escola'],
      src: 'https://readdy.ai/api/search-image?query=school%20inauguration%20ceremony%20Vila%20Velha%20Brazil%20mayor%20cutting%20ribbon%20new%20educational%20facility%20students%20families&width=400&height=300&seq=inauguracao1&orientation=landscape'
    },
    {
      id: 2,
      nome: 'campanha_vacinacao_idosos.jpg',
      categoria: 'Saúde',
      data: '2024-01-19',
      tamanho: '1.8 MB',
      dimensoes: '1920x1280',
      autor: 'Maria Santos',
      tags: ['saúde', 'vacinação', 'idosos'],
      src: 'https://readdy.ai/api/search-image?query=elderly%20vaccination%20campaign%20health%20center%20medical%20professional%20nurse%20applying%20vaccine%20senior%20citizen%20Vila%20Velha&width=400&height=300&seq=vacina2&orientation=landscape'
    },
    {
      id: 3,
      nome: 'obras_ciclovia_praia_costa.jpg',
      categoria: 'Infraestrutura',
      data: '2024-01-18',
      tamanho: '3.1 MB',
      dimensoes: '2400x1600',
      autor: 'Pedro Works',
      tags: ['obras', 'ciclovia', 'praia da costa'],
      src: 'https://readdy.ai/api/search-image?query=bicycle%20path%20construction%20beach%20coast%20Vila%20Velha%20Brazil%20infrastructure%20workers%20paving%20new%20bike%20lane%20ocean%20view&width=400&height=300&seq=ciclovia2&orientation=landscape'
    },
    {
      id: 4,
      nome: 'festival_inverno_palco_principal.jpg',
      categoria: 'Cultura',
      data: '2024-01-17',
      tamanho: '2.7 MB',
      dimensoes: '1920x1080',
      autor: 'Ana Cultural',
      tags: ['festival', 'cultura', 'música'],
      src: 'https://readdy.ai/api/search-image?query=winter%20music%20festival%20main%20stage%20Vila%20Velha%20Brazil%20cultural%20event%20people%20dancing%20live%20performance%20colorful%20lights&width=400&height=300&seq=festival2&orientation=landscape'
    },
    {
      id: 5,
      nome: 'limpeza_urbana_equipe_trabalho.jpg',
      categoria: 'Meio Ambiente',
      data: '2024-01-16',
      tamanho: '1.9 MB',
      dimensoes: '1800x1200',
      autor: 'Luis Environment',
      tags: ['limpeza', 'meio ambiente', 'equipe'],
      src: 'https://readdy.ai/api/search-image?query=urban%20cleaning%20team%20municipal%20workers%20garbage%20collection%20Vila%20Velha%20Brazil%20environmental%20program%20street%20cleaning%20truck&width=400&height=300&seq=limpeza2&orientation=landscape'
    },
    {
      id: 6,
      nome: 'prefeito_reuniao_secretarios.jpg',
      categoria: 'Institucional',
      data: '2024-01-15',
      tamanho: '2.2 MB',
      dimensoes: '1920x1280',
      autor: 'Official Photographer',
      tags: ['prefeito', 'reunião', 'governo'],
      src: 'https://readdy.ai/api/search-image?query=mayor%20meeting%20with%20city%20secretaries%20government%20office%20Vila%20Velha%20Brazil%20official%20political%20discussion%20conference%20room&width=400&height=300&seq=reuniao1&orientation=landscape'
    }
  ];

  const videos = [
    {
      id: 1,
      nome: 'cobertura_inauguracao_escola.mp4',
      categoria: 'Eventos',
      data: '2024-01-20',
      tamanho: '156 MB',
      duracao: '3:45',
      resolucao: '1080p',
      autor: 'Video Team',
      thumbnail: 'https://readdy.ai/api/search-image?query=school%20inauguration%20video%20thumbnail%20Vila%20Velha%20Brazil%20educational%20ceremony&width=300&height=200&seq=video1&orientation=landscape'
    },
    {
      id: 2,
      nome: 'drone_obras_ciclovia.mp4',
      categoria: 'Infraestrutura',
      data: '2024-01-18',
      tamanho: '89 MB',
      duracao: '2:15',
      resolucao: '4K',
      autor: 'Drone Operator',
      thumbnail: 'https://readdy.ai/api/search-image?query=aerial%20drone%20view%20bicycle%20path%20construction%20beach%20Vila%20Velha%20Brazil%20infrastructure%20development&width=300&height=200&seq=drone1&orientation=landscape'
    },
    {
      id: 3,
      nome: 'entrevista_prefeito_saude.mp4',
      categoria: 'Institucional',
      data: '2024-01-17',
      tamanho: '234 MB',
      duracao: '8:30',
      resolucao: '1080p',
      autor: 'Interview Team',
      thumbnail: 'https://readdy.ai/api/search-image?query=mayor%20interview%20health%20programs%20Vila%20Velha%20Brazil%20official%20government%20communication&width=300&height=200&seq=entrevista1&orientation=landscape'
    }
  ];

  const documentos = [
    {
      id: 1,
      nome: 'manual_identidade_visual_2024.pdf',
      categoria: 'Branding',
      data: '2024-01-15',
      tamanho: '8.5 MB',
      tipo: 'PDF',
      paginas: 45,
      autor: 'Design Team'
    },
    {
      id: 2,
      nome: 'template_press_release.docx',
      categoria: 'Templates',
      data: '2024-01-14',
      tamanho: '125 KB',
      tipo: 'Word',
      paginas: 2,
      autor: 'Communications'
    },
    {
      id: 3,
      nome: 'diretrizes_comunicacao_social.pdf',
      categoria: 'Normas',
      data: '2024-01-13',
      tamanho: '2.1 MB',
      tipo: 'PDF',
      paginas: 12,
      autor: 'Legal Team'
    }
  ];

  const handleFileSelect = (fileId: number) => {
    setSelectedFiles(prev => 
      prev.includes(fileId) 
        ? prev.filter(id => id !== fileId)
        : [...prev, fileId]
    );
  };

  const handleSelectAll = () => {
    const currentFiles = activeTab === 'fotos' ? fotos : 
                        activeTab === 'videos' ? videos : documentos;
    
    if (selectedFiles.length === currentFiles.length) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(currentFiles.map(file => file.id));
    }
  };

  const getFileIcon = (tipo: string) => {
    switch (tipo) {
      case 'PDF': return 'ri-file-pdf-line';
      case 'Word': return 'ri-file-word-line';
      default: return 'ri-file-line';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
      {/* Header */}
      <header className="bg-blue-900/90 backdrop-blur-xl border-b border-blue-700/50 shadow-lg shadow-blue-900/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="cursor-pointer hover:scale-105 transition-transform"
              >
                <img 
                  alt="Prefeitura de Vila Velha" 
                  className="h-12 w-12 object-contain" 
                  src="https://static.readdy.ai/image/df8cac4e7f634df43acfe72c95200b4a/b5ecf199b5418f70bacebaeb5e0dd42f.png"
                />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">Gestão de Mídia</h1>
                <p className="text-blue-200 text-sm font-medium">Vila Velha - ES</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar..."
                  className="w-64 pl-10 pr-4 py-2.5 border border-blue-700/50 bg-blue-800/50 text-white placeholder-blue-300 rounded-xl focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 text-sm transition-all duration-300 backdrop-blur-sm"
                />
                <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-300"></i>
              </div>

              {/* Profile */}
              <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-blue-800/50 transition-all duration-200 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                  CL
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white text-sm">Carlos Lima</p>
                  <p className="text-xs text-blue-300">Fotógrafo SEMCOM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-green-600/80 to-emerald-700/80 backdrop-blur-xl rounded-3xl p-8 text-white relative overflow-hidden border border-white/10">
            <div className="absolute inset-0 bg-blue-900/20"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Gestão de Mídia</h1>
                  <p className="text-green-100">Organize e gerencie fotos, vídeos e documentos da prefeitura</p>
                </div>
                <div className="flex space-x-3">
                  <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-xl font-semibold hover:bg-white/30 transition-all duration-200 cursor-pointer whitespace-nowrap">
                    <i className="ri-upload-cloud-line mr-2"></i>
                    Upload
                  </button>
                  <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-xl font-semibold hover:bg-white/30 transition-all duration-200 cursor-pointer whitespace-nowrap">
                    <i className="ri-folder-add-line mr-2"></i>
                    Nova Pasta
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Storage Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Armazenamento Total</p>
                <p className="text-2xl font-bold text-white">2.8 GB</p>
                <p className="text-sm text-blue-400">de 10 GB</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <i className="ri-hard-drive-line text-blue-400 text-xl"></i>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Total de Fotos</p>
                <p className="text-2xl font-bold text-white">{fotos.length}</p>
                <p className="text-sm text-green-400">+5 esta semana</p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <i className="ri-image-line text-green-400 text-xl"></i>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Total de Vídeos</p>
                <p className="text-2xl font-bold text-white">{videos.length}</p>
                <p className="text-sm text-purple-400">+2 esta semana</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <i className="ri-video-line text-purple-400 text-xl"></i>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Documentos</p>
                <p className="text-2xl font-bold text-white">{documentos.length}</p>
                <p className="text-sm text-orange-400">+1 esta semana</p>
              </div>
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <i className="ri-file-text-line text-orange-400 text-xl"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-white/10 backdrop-blur-sm p-1 rounded-xl mb-6">
          {[
            { id: 'fotos', label: 'Fotos', icon: 'ri-image-line', count: fotos.length },
            { id: 'videos', label: 'Vídeos', icon: 'ri-video-line', count: videos.length },
            { id: 'documentos', label: 'Documentos', icon: 'ri-file-text-line', count: documentos.length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-blue-200 hover:text-white'
              }`}
            >
              <i className={tab.icon}></i>
              <span>{tab.label}</span>
              <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleSelectAll}
                className="px-4 py-2 text-blue-200 hover:text-white font-medium transition-colors duration-200 cursor-pointer"
              >
                <i className="ri-checkbox-line mr-2"></i>
                {selectedFiles.length > 0 ? 'Desmarcar Todos' : 'Selecionar Todos'}
              </button>
              
              {selectedFiles.length > 0 && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-blue-200">{selectedFiles.length} selecionado(s)</span>
                  <button className="px-4 py-2 text-blue-200 hover:text-white font-medium transition-colors duration-200 cursor-pointer">
                    <i className="ri-download-line mr-2"></i>
                    Baixar
                  </button>
                  <button className="px-4 py-2 text-red-400 hover:text-red-300 font-medium transition-colors duration-200 cursor-pointer">
                    <i className="ri-delete-bin-line mr-2"></i>
                    Excluir
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <div className="flex bg-white/10 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded cursor-pointer ${viewMode === 'grid' ? 'bg-white/20 text-white' : 'text-blue-200'}`}
                >
                  <i className="ri-grid-line"></i>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded cursor-pointer ${viewMode === 'list' ? 'bg-white/20 text-white' : 'text-blue-200'}`}
                >
                  <i className="ri-list-check"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'fotos' && (
          <div className={`${viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6' : 'space-y-4'}`}>
            {fotos.map((foto) => (
              <div key={foto.id} className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 ${selectedFiles.includes(foto.id) ? 'ring-2 ring-green-500' : ''} cursor-pointer hover:bg-white/20 hover:shadow-lg transition-all`}>
                {viewMode === 'grid' ? (
                  <div>
                    <div className="relative">
                      <img 
                        src={foto.src}
                        alt={foto.nome}
                        className="w-full h-48 object-cover object-top rounded-lg mb-3"
                      />
                      <button
                        onClick={() => handleFileSelect(foto.id)}
                        className={`absolute top-2 right-2 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedFiles.includes(foto.id) 
                            ? 'bg-green-500 border-green-500 text-white' 
                            : 'bg-white border-gray-300'
                        }`}
                      >
                        {selectedFiles.includes(foto.id) && <i className="ri-check-line text-xs"></i>}
                      </button>
                      <div className="absolute bottom-2 left-2">
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold">{foto.categoria}</span>
                      </div>
                    </div>
                    <h3 className="font-medium text-white text-sm mb-1 truncate">{foto.nome}</h3>
                    <div className="text-xs text-blue-200">
                      <p>{foto.dimensoes} • {foto.tamanho}</p>
                      <p>{new Date(foto.data).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleFileSelect(foto.id)}
                      className={`w-6 h-6 rounded border-2 flex items-center justify-center cursor-pointer ${
                        selectedFiles.includes(foto.id) 
                          ? 'bg-green-500 border-green-500 text-white' 
                          : 'border-gray-300'
                      }`}
                    >
                      {selectedFiles.includes(foto.id) && <i className="ri-check-line text-xs"></i>}
                    </button>
                    
                    <img 
                      src={foto.src}
                      alt={foto.nome}
                      className="w-16 h-16 object-cover object-top rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <h3 className="font-medium text-white">{foto.nome}</h3>
                      <div className="flex items-center space-x-4 text-sm text-blue-200">
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold">{foto.categoria}</span>
                        <span>{foto.dimensoes}</span>
                        <span>{foto.tamanho}</span>
                        <span>{foto.autor}</span>
                        <span>{new Date(foto.data).toLocaleDateString('pt-BR')}</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="p-2 text-blue-200 hover:text-white transition-colors cursor-pointer">
                        <i className="ri-download-line"></i>
                      </button>
                      <button className="p-2 text-blue-200 hover:text-white transition-colors cursor-pointer">
                        <i className="ri-share-line"></i>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'videos' && (
          <div className={`${viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 gap-6' : 'space-y-4'}`}>
            {videos.map((video) => (
              <div key={video.id} className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 ${selectedFiles.includes(video.id) ? 'ring-2 ring-green-500' : ''} cursor-pointer hover:bg-white/20 hover:shadow-lg transition-all`}>
                {viewMode === 'grid' ? (
                  <div>
                    <div className="relative">
                      <img 
                        src={video.thumbnail}
                        alt={video.nome}
                        className="w-full h-48 object-cover object-top rounded-lg mb-3"
                      />
                      <div className="absolute inset-0 bg-black/20 rounded-lg flex items-center justify-center">
                        <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                          <i className="ri-play-fill text-gray-800 text-xl ml-1"></i>
                        </div>
                      </div>
                      <button
                        onClick={() => handleFileSelect(video.id)}
                        className={`absolute top-2 right-2 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedFiles.includes(video.id) 
                            ? 'bg-green-500 border-green-500 text-white' 
                            : 'bg-white border-gray-300'
                        }`}
                      >
                        {selectedFiles.includes(video.id) && <i className="ri-check-line text-xs"></i>}
                      </button>
                      <div className="absolute bottom-2 left-2 flex space-x-1">
                        <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-semibold">{video.categoria}</span>
                        <span className="px-2 py-1 bg-white/20 text-white rounded-full text-xs font-semibold">{video.duracao}</span>
                      </div>
                    </div>
                    <h3 className="font-medium text-white text-sm mb-1 truncate">{video.nome}</h3>
                    <div className="text-xs text-blue-200">
                      <p>{video.resolucao} • {video.tamanho}</p>
                      <p>{new Date(video.data).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleFileSelect(video.id)}
                      className={`w-6 h-6 rounded border-2 flex items-center justify-center cursor-pointer ${
                        selectedFiles.includes(video.id) 
                          ? 'bg-green-500 border-green-500 text-white' 
                          : 'border-gray-300'
                      }`}
                    >
                      {selectedFiles.includes(video.id) && <i className="ri-check-line text-xs"></i>}
                    </button>
                    
                    <div className="relative">
                      <img 
                        src={video.thumbnail}
                        alt={video.nome}
                        className="w-16 h-16 object-cover object-top rounded-lg"
                      />
                      <div className="absolute inset-0 bg-black/20 rounded-lg flex items-center justify-center">
                        <i className="ri-play-fill text-white text-lg"></i>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-medium text-white">{video.nome}</h3>
                      <div className="flex items-center space-x-4 text-sm text-blue-200">
                        <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-semibold">{video.categoria}</span>
                        <span>{video.resolucao}</span>
                        <span>{video.duracao}</span>
                        <span>{video.tamanho}</span>
                        <span>{video.autor}</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="p-2 text-blue-200 hover:text-white transition-colors cursor-pointer">
                        <i className="ri-play-line"></i>
                      </button>
                      <button className="p-2 text-blue-200 hover:text-white transition-colors cursor-pointer">
                        <i className="ri-download-line"></i>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'documentos' && (
          <div className="space-y-4">
            {documentos.map((doc) => (
              <div key={doc.id} className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 ${selectedFiles.includes(doc.id) ? 'ring-2 ring-green-500' : ''} cursor-pointer hover:bg-white/20 hover:shadow-lg transition-all`}>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleFileSelect(doc.id)}
                    className={`w-6 h-6 rounded border-2 flex items-center justify-center cursor-pointer ${
                      selectedFiles.includes(doc.id) 
                        ? 'bg-green-500 border-green-500 text-white' 
                        : 'border-gray-300'
                    }`}
                  >
                    {selectedFiles.includes(doc.id) && <i className="ri-check-line text-xs"></i>}
                  </button>
                  
                  <div className="w-16 h-16 bg-red-500/20 rounded-lg flex items-center justify-center">
                    <i className={`${getFileIcon(doc.tipo)} text-red-400 text-2xl`}></i>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-medium text-white">{doc.nome}</h3>
                    <div className="flex items-center space-x-4 text-sm text-blue-200">
                      <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded-full text-xs font-semibold">{doc.categoria}</span>
                      <span>{doc.tipo}</span>
                      <span>{doc.paginas} páginas</span>
                      <span>{doc.tamanho}</span>
                      <span>{doc.autor}</span>
                      <span>{new Date(doc.data).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="p-2 text-blue-200 hover:text-white transition-colors cursor-pointer">
                      <i className="ri-eye-line"></i>
                    </button>
                    <button className="p-2 text-blue-200 hover:text-white transition-colors cursor-pointer">
                      <i className="ri-download-line"></i>
                    </button>
                    <button className="p-2 text-blue-200 hover:text-white transition-colors cursor-pointer">
                      <i className="ri-share-line"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MediaManagement;
