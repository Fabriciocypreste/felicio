
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ContentManagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('materias');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const materias = [
    {
      id: 1,
      titulo: 'Nova escola será inaugurada no Centro de Vila Velha',
      autor: 'Maria Santos',
      data: '2024-01-20',
      status: 'publicado',
      visualizacoes: 1250,
      categoria: 'Educação',
      imagem: 'https://readdy.ai/api/search-image?query=modern%20school%20building%20Vila%20Velha%20Brazil%20children%20students%20happy%20education%20facility&width=400&height=250&seq=escola1&orientation=landscape'
    },
    {
      id: 2,
      titulo: 'Campanha de vacinação contra gripe atinge 80% da meta',
      autor: 'Carlos Lima',
      data: '2024-01-19',
      status: 'revisao',
      visualizacoes: 890,
      categoria: 'Saúde',
      imagem: 'https://readdy.ai/api/search-image?query=vaccination%20campaign%20health%20center%20medical%20professional%20applying%20vaccine%20elderly%20person%20Vila%20Velha&width=400&height=250&seq=vacina1&orientation=landscape'
    },
    {
      id: 3,
      titulo: 'Obras da ciclovia da Praia da Costa em fase final',
      autor: 'Ana Costa',
      data: '2024-01-18',
      status: 'rascunho',
      visualizacoes: 0,
      categoria: 'Obras',
      imagem: 'https://readdy.ai/api/search-image?query=bicycle%20path%20construction%20beach%20coast%20Vila%20Velha%20Brazil%20infrastructure%20urban%20development&width=400&height=250&seq=ciclovia1&orientation=landscape'
    },
    {
      id: 4,
      titulo: 'Festival de Inverno 2024 terá programação especial',
      autor: 'Pedro Oliveira',
      data: '2024-01-17',
      status: 'aprovado',
      visualizacoes: 2100,
      categoria: 'Cultura',
      imagem: 'https://readdy.ai/api/search-image?query=winter%20festival%20cultural%20event%20music%20performance%20Vila%20Velha%20Brazil%20people%20celebrating%20outdoor%20stage&width=400&height=250&seq=festival1&orientation=landscape'
    },
    {
      id: 5,
      titulo: 'Programa Cidade Limpa remove 50 toneladas de lixo',
      autor: 'Lucia Fernandes',
      data: '2024-01-16',
      status: 'publicado',
      visualizacoes: 750,
      categoria: 'Meio Ambiente',
      imagem: 'https://readdy.ai/api/search-image?query=waste%20collection%20cleaning%20program%20municipal%20workers%20garbage%20truck%20Vila%20Velha%20clean%20city%20environment&width=400&height=250&seq=limpeza1&orientation=landscape'
    }
  ];

  const releases = [
    {
      id: 1,
      titulo: 'Prefeito anuncia investimento de R$ 10 milhões em saúde',
      data: '2024-01-20',
      status: 'publicado',
      prioridade: 'alta',
      canais: ['Site', 'Imprensa', 'Redes Sociais']
    },
    {
      id: 2,
      titulo: 'Vila Velha recebe certificação de cidade sustentável',
      data: '2024-01-19',
      status: 'agendado',
      prioridade: 'media',
      canais: ['Site', 'Imprensa']
    },
    {
      id: 3,
      titulo: 'Inauguração do novo centro de atendimento ao cidadão',
      data: '2024-01-18',
      status: 'rascunho',
      prioridade: 'baixa',
      canais: ['Site']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'publicado': return 'bg-emerald-500/20 text-emerald-400';
      case 'aprovado': return 'bg-blue-500/20 text-blue-400';
      case 'revisao': return 'bg-orange-500/20 text-orange-400';
      case 'rascunho': return 'bg-gray-500/20 text-gray-400';
      case 'agendado': return 'bg-indigo-500/20 text-indigo-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'publicado': return 'Publicado';
      case 'aprovado': return 'Aprovado';
      case 'revisao': return 'Em Revisão';
      case 'rascunho': return 'Rascunho';
      case 'agendado': return 'Agendado';
      default: return status;
    }
  };

  const getPriorityColor = (prioridade: string) => {
    switch (prioridade) {
      case 'alta': return 'bg-red-500/20 text-red-400';
      case 'media': return 'bg-orange-500/20 text-orange-400';
      case 'baixa': return 'bg-emerald-500/20 text-emerald-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const filteredMaterias = materias.filter(materia => {
    const matchesSearch = materia.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         materia.categoria.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'todos' || materia.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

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
                <h1 className="text-2xl font-bold text-white">Gestão de Conteúdo</h1>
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
                  ED
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white text-sm">Editor SEMCOM</p>
                  <p className="text-xs text-blue-300">Editor de Conteúdo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-purple-500/80 to-indigo-600/80 backdrop-blur-xl rounded-3xl p-8 text-white relative overflow-hidden border border-white/10">
            <div className="absolute inset-0 bg-blue-900/20"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Gestão de Conteúdo</h1>
                  <p className="text-purple-100">Crie, edite e publique matérias e releases com eficiência</p>
                </div>
                <div className="flex space-x-3">
                  <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-xl font-semibold hover:bg-white/30 transition-all duration-200 cursor-pointer whitespace-nowrap">
                    <i className="ri-file-add-line mr-2"></i>
                    Nova Matéria
                  </button>
                  <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-xl font-semibold hover:bg-white/30 transition-all duration-200 cursor-pointer whitespace-nowrap">
                    <i className="ri-megaphone-line mr-2"></i>
                    Novo Release
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Total de Matérias</p>
                <p className="text-3xl font-bold text-white">124</p>
                <p className="text-sm text-green-400">+12 este mês</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <i className="ri-file-text-line text-blue-400 text-xl"></i>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Em Revisão</p>
                <p className="text-3xl font-bold text-white">8</p>
                <p className="text-sm text-orange-400">Aguardando</p>
              </div>
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <i className="ri-edit-line text-orange-400 text-xl"></i>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Publicadas Hoje</p>
                <p className="text-3xl font-bold text-white">3</p>
                <p className="text-sm text-green-400">Meta: 5/dia</p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <i className="ri-checkbox-circle-line text-green-400 text-xl"></i>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Visualizações</p>
                <p className="text-3xl font-bold text-white">15.2K</p>
                <p className="text-sm text-blue-400">Esta semana</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <i className="ri-eye-line text-purple-400 text-xl"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className={`flex space-x-1 bg-white/10 backdrop-blur-sm p-1 rounded-xl mb-6 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {[
            { id: 'materias', label: 'Matérias', icon: 'ri-file-text-line', count: materias.length },
            { id: 'releases', label: 'Press Releases', icon: 'ri-megaphone-line', count: releases.length },
            { id: 'editor', label: 'Editor IA', icon: 'ri-robot-line' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'text-blue-200 hover:text-white'
              }`}
            >
              <i className={tab.icon}></i>
              <span>{tab.label}</span>
              {tab.count && <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-bold">{tab.count}</span>}
            </button>
          ))}
        </div>

        {/* Content based on active tab */}
        {activeTab === 'materias' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Buscar matérias..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-blue-700/50 bg-blue-800/50 text-white placeholder-blue-300 rounded-lg focus:ring-2 focus:ring-purple-500 w-64"
                    />
                    <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-300"></i>
                  </div>
                  
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-4 py-2 border border-blue-700/50 bg-blue-800/50 text-white rounded-lg focus:ring-2 focus:ring-purple-500 pr-8"
                  >
                    <option value="todos">Todos os Status</option>
                    <option value="publicado">Publicado</option>
                    <option value="aprovado">Aprovado</option>
                    <option value="revisao">Em Revisão</option>
                    <option value="rascunho">Rascunho</option>
                  </select>
                </div>

                <div className="flex space-x-2">
                  <button className="px-4 py-2 text-blue-200 hover:text-white font-medium transition-colors duration-200 cursor-pointer">
                    <i className="ri-filter-line mr-2"></i>
                    Filtros
                  </button>
                  <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 cursor-pointer whitespace-nowrap">
                    <i className="ri-add-line mr-2"></i>
                    Nova Matéria
                  </button>
                </div>
              </div>
            </div>

            {/* Articles List */}
            <div className="grid gap-6">
              {filteredMaterias.map((materia) => (
                <div key={materia.id} className="bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 hover:shadow-lg transition-all cursor-pointer rounded-2xl p-6">
                  <div className="grid md:grid-cols-4 gap-6">
                    <div className="md:col-span-1">
                      <img 
                        src={materia.imagem}
                        alt={materia.titulo}
                        className="w-full h-32 object-cover object-top rounded-lg"
                      />
                    </div>
                    
                    <div className="md:col-span-3">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold">{materia.categoria}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(materia.status)}`}>
                            {getStatusLabel(materia.status)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-blue-300">
                          <i className="ri-eye-line text-sm"></i>
                          <span className="text-sm">{materia.visualizacoes.toLocaleString()}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-white mb-2">{materia.titulo}</h3>
                      
                      <div className="flex items-center justify-between text-sm text-blue-200 mb-4">
                        <div className="flex items-center space-x-4">
                          <span>Por {materia.autor}</span>
                          <span>{new Date(materia.data).toLocaleDateString('pt-BR')}</span>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <button className="px-4 py-2 text-blue-200 hover:text-white font-medium transition-colors duration-200 cursor-pointer">
                          <i className="ri-edit-line mr-2"></i>
                          Editar
                        </button>
                        <button className="px-4 py-2 text-blue-200 hover:text-white font-medium transition-colors duration-200 cursor-pointer">
                          <i className="ri-eye-line mr-2"></i>
                          Visualizar
                        </button>
                        <button className="px-4 py-2 text-blue-200 hover:text-white font-medium transition-colors duration-200 cursor-pointer">
                          <i className="ri-share-line mr-2"></i>
                          Publicar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'releases' && (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Press Releases</h3>
                <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 cursor-pointer whitespace-nowrap">
                  <i className="ri-add-line mr-2"></i>
                  Novo Release
                </button>
              </div>

              <div className="space-y-4">
                {releases.map((release) => (
                  <div key={release.id} className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-white flex-1">{release.titulo}</h4>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(release.prioridade)}`}>
                          {release.prioridade === 'alta' ? 'Alta' : release.prioridade === 'media' ? 'Média' : 'Baixa'}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(release.status)}`}>
                          {getStatusLabel(release.status)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-blue-200 mb-3">
                      <span>{new Date(release.data).toLocaleDateString('pt-BR')}</span>
                      <div className="flex items-center space-x-2">
                        <span>Canais:</span>
                        {release.canais.map((canal, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-600/30 text-blue-200 rounded text-xs">
                            {canal}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button className="px-4 py-2 text-blue-200 hover:text-white font-medium transition-colors duration-200 cursor-pointer">
                        <i className="ri-edit-line mr-2"></i>
                        Editar
                      </button>
                      <button className="px-4 py-2 text-blue-200 hover:text-white font-medium transition-colors duration-200 cursor-pointer">
                        <i className="ri-send-plane-line mr-2"></i>
                        Enviar
                      </button>
                      <button className="px-4 py-2 text-blue-200 hover:text-white font-medium transition-colors duration-200 cursor-pointer">
                        <i className="ri-calendar-line mr-2"></i>
                        Agendar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'editor' && (
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-robot-line text-3xl text-purple-400"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Editor IA Inteligente</h3>
              <p className="text-blue-200 mb-6">Crie matérias e releases com auxílio da inteligência artificial</p>
              <div className="flex justify-center space-x-4">
                <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 cursor-pointer whitespace-nowrap">
                  <i className="ri-file-add-line mr-2"></i>
                  Criar Matéria com IA
                </button>
                <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-lg font-semibold hover:bg-white/30 transition-all duration-200 cursor-pointer whitespace-nowrap">
                  <i className="ri-megaphone-line mr-2"></i>
                  Criar Release com IA
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ContentManagement;
