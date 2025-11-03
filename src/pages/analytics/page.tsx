import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Analytics = () => {
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [activeChart, setActiveChart] = useState('overview');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const performanceMetrics = [
    {
      title: 'Visualizações Totais',
      value: '47.2K',
      change: '+23.5%',
      trend: 'up',
      icon: 'ri-eye-line',
      color: 'blue',
      description: 'Visualizações em matérias e posts'
    },
    {
      title: 'Engajamento',
      value: '12.8K',
      change: '+18.2%',
      trend: 'up',
      icon: 'ri-heart-line',
      color: 'red',
      description: 'Curtidas, comentários e compartilhamentos'
    },
    {
      title: 'Alcance',
      value: '89.5K',
      change: '+12.3%',
      trend: 'up',
      icon: 'ri-share-line',
      color: 'green',
      description: 'Pessoas alcançadas nas redes sociais'
    },
    {
      title: 'Taxa de Conversão',
      value: '4.7%',
      change: '-2.1%',
      trend: 'down',
      icon: 'ri-arrow-right-up-line',
      color: 'purple',
      description: 'Visitantes que realizaram ações'
    }
  ];

  const socialMediaStats = [
    {
      platform: 'Instagram',
      followers: '45.2K',
      growth: '+1.2K',
      engagement: '8.5%',
      posts: 156,
      icon: 'ri-instagram-line',
      color: 'pink',
      change: '+15.2%'
    },
    {
      platform: 'Facebook',
      followers: '67.8K',
      growth: '+890',
      engagement: '6.2%',
      posts: 98,
      icon: 'ri-facebook-line',
      color: 'blue',
      change: '+8.7%'
    },
    {
      platform: 'Twitter/X',
      followers: '23.1K',
      growth: '+456',
      engagement: '4.1%',
      posts: 234,
      icon: 'ri-twitter-x-line',
      color: 'gray',
      change: '+12.3%'
    },
    {
      platform: 'LinkedIn',
      followers: '12.4K',
      growth: '+234',
      engagement: '7.8%',
      posts: 45,
      icon: 'ri-linkedin-line',
      color: 'blue',
      change: '+18.9%'
    }
  ];

  const topContent = [
    {
      id: 1,
      titulo: 'Nova escola inaugurada no Centro',
      tipo: 'Matéria',
      visualizacoes: 5420,
      engajamento: 892,
      data: '2024-01-20',
      categoria: 'Educação',
      performance: 'excellent'
    },
    {
      id: 2,
      titulo: 'Festival de Inverno 2024',
      tipo: 'Post Instagram',
      visualizacoes: 3210,
      engajamento: 654,
      data: '2024-01-19',
      categoria: 'Cultura',
      performance: 'good'
    },
    {
      id: 3,
      titulo: 'Campanha de vacinação',
      tipo: 'Release',
      visualizacoes: 2890,
      engajamento: 423,
      data: '2024-01-18',
      categoria: 'Saúde',
      performance: 'good'
    },
    {
      id: 4,
      titulo: 'Obras da ciclovia avançam',
      tipo: 'Matéria',
      visualizacoes: 1870,
      engajamento: 287,
      data: '2024-01-17',
      categoria: 'Infraestrutura',
      performance: 'average'
    }
  ];

  const audienceDemographics = {
    ageGroups: [
      { range: '18-24', percentage: 15, color: 'blue' },
      { range: '25-34', percentage: 28, color: 'green' },
      { range: '35-44', percentage: 25, color: 'purple' },
      { range: '45-54', percentage: 20, color: 'orange' },
      { range: '55+', percentage: 12, color: 'red' }
    ],
    locations: [
      { city: 'Vila Velha', percentage: 45, visitors: '12.5K' },
      { city: 'Vitória', percentage: 25, visitors: '7.8K' },
      { city: 'Serra', percentage: 15, visitors: '4.2K' },
      { city: 'Cariacica', percentage: 10, visitors: '2.8K' },
      { city: 'Outros', percentage: 5, visitors: '1.4K' }
    ]
  };

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'excellent': return 'bg-emerald-500/20 text-emerald-400';
      case 'good': return 'bg-blue-500/20 text-blue-400';
      case 'average': return 'bg-orange-500/20 text-orange-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getPerformanceLabel = (performance: string) => {
    switch (performance) {
      case 'excellent': return 'Excelente';
      case 'good': return 'Boa';
      case 'average': return 'Média';
      default: return 'Baixa';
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
                className="w-12 h-12 bg-gradient-to-br from-white to-blue-100 rounded-2xl p-2 shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                <img 
                  alt="Prefeitura de Vila Velha" 
                  className="w-full h-full object-contain" 
                  src="https://static.readdy.ai/image/df8cac4e7f634df43acfe72c95200b4a/b5ecf199b5418f70bacebaeb5e0dd42f.png"
                />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">Relatórios e Analytics</h1>
                <p className="text-blue-200 text-sm font-medium">Prefeitura de Vila Velha</p>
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
                  AN
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white text-sm">Analista SEMCOM</p>
                  <p className="text-xs text-blue-300">Analista de Dados</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-blue-600/80 to-indigo-700/80 backdrop-blur-xl rounded-3xl p-8 text-white relative overflow-hidden border border-white/10">
            <div className="absolute inset-0 bg-blue-900/20"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Relatórios e Analytics</h1>
                  <p className="text-blue-100">Acompanhe o desempenho da comunicação da prefeitura</p>
                </div>
                <div className="flex items-center space-x-3">
                  <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur-sm"
                  >
                    <option value="7d" className="text-gray-900">Últimos 7 dias</option>
                    <option value="30d" className="text-gray-900">Últimos 30 dias</option>
                    <option value="90d" className="text-gray-900">Últimos 90 dias</option>
                    <option value="1y" className="text-gray-900">Último ano</option>
                  </select>
                  <button className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-lg font-semibold hover:bg-white/30 transition-all duration-200 cursor-pointer whitespace-nowrap">
                    <i className="ri-download-line mr-2"></i>
                    Exportar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {performanceMetrics.map((metric, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/20 hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <p className="text-sm font-medium text-blue-200">{metric.title}</p>
                    <div className={`w-6 h-6 rounded-full bg-${metric.color}-500/20 flex items-center justify-center`}>
                      <i className={`${metric.icon} text-${metric.color}-400 text-xs`}></i>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-white mb-1">{metric.value}</p>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                      <i className={`ri-arrow-${metric.trend === 'up' ? 'up' : 'down'}-line mr-1`}></i>
                      {metric.change}
                    </span>
                    <span className="text-xs text-blue-300">vs período anterior</span>
                  </div>
                  <p className="text-xs text-blue-300 mt-2">{metric.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className={`grid lg:grid-cols-3 gap-6 mb-8 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Main Chart */}
          <div className="lg:col-span-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Visão Geral</h3>
              <div className="flex space-x-1 bg-white/10 rounded-lg p-1">
                {[
                  { id: 'overview', label: 'Geral' },
                  { id: 'engagement', label: 'Engajamento' },
                  { id: 'reach', label: 'Alcance' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveChart(tab.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all cursor-pointer ${
                      activeChart === tab.id
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-blue-200 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Chart Placeholder */}
            <div className="h-64 bg-gradient-to-br from-blue-800/50 to-indigo-800/50 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <div className="text-center">
                <i className="ri-bar-chart-line text-4xl text-blue-400 mb-2 block"></i>
                <p className="text-blue-300 font-medium">Gráfico de {activeChart === 'overview' ? 'Visão Geral' : activeChart === 'engagement' ? 'Engajamento' : 'Alcance'}</p>
                <p className="text-sm text-blue-400">Dados dos últimos {selectedPeriod === '7d' ? '7 dias' : selectedPeriod === '30d' ? '30 dias' : selectedPeriod === '90d' ? '90 dias' : 'ano'}</p>
              </div>
            </div>
          </div>

          {/* Demographics */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Demografia da Audiência</h3>
            
            {/* Age Groups */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-blue-200 mb-3">Faixa Etária</h4>
              <div className="space-y-2">
                {audienceDemographics.ageGroups.map((group, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-blue-300">{group.range}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 h-2 bg-blue-800/50 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-${group.color}-500`}
                          style={{ width: `${group.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-white">{group.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Locations */}
            <div>
              <h4 className="text-sm font-medium text-blue-200 mb-3">Principais Localidades</h4>
              <div className="space-y-2">
                {audienceDemographics.locations.map((location, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-blue-300">{location.city}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-blue-400">{location.visitors}</span>
                      <span className="text-sm font-medium text-white">{location.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Social Media Performance */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {socialMediaStats.map((platform, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/20 hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 bg-${platform.color}-500/20 rounded-lg flex items-center justify-center`}>
                    <i className={`${platform.icon} text-${platform.color}-400 text-lg`}></i>
                  </div>
                  <span className="font-semibold text-white">{platform.platform}</span>
                </div>
                <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-semibold">{platform.change}</span>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-blue-200">Seguidores</span>
                  <span className="font-semibold text-white">{platform.followers}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-blue-200">Crescimento</span>
                  <span className="font-semibold text-green-400">{platform.growth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-blue-200">Engajamento</span>
                  <span className="font-semibold text-white">{platform.engagement}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-blue-200">Posts</span>
                  <span className="font-semibold text-white">{platform.posts}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Top Performing Content */}
        <div className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 transition-all duration-1000 delay-800 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Conteúdo com Melhor Performance</h3>
            <button className="px-4 py-2 text-blue-200 hover:text-white font-medium transition-colors duration-200 cursor-pointer">
              <i className="ri-external-link-line mr-2"></i>
              Ver Todos
            </button>
          </div>

          <div className="space-y-4">
            {topContent.map((content) => (
              <div key={content.id} className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="font-semibold text-white">{content.titulo}</h4>
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold">{content.tipo}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPerformanceColor(content.performance)}`}>
                      {getPerformanceLabel(content.performance)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-6 text-sm text-blue-300">
                    <span className="flex items-center">
                      <i className="ri-eye-line mr-1"></i>
                      {content.visualizacoes.toLocaleString()} visualizações
                    </span>
                    <span className="flex items-center">
                      <i className="ri-heart-line mr-1"></i>
                      {content.engajamento} engajamentos
                    </span>
                    <span className="flex items-center">
                      <i className="ri-calendar-line mr-1"></i>
                      {new Date(content.data).toLocaleDateString('pt-BR')}
                    </span>
                    <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded-full text-xs font-semibold">{content.categoria}</span>
                  </div>
                </div>
                
                <button className="p-2 text-blue-200 hover:text-white transition-colors duration-200 cursor-pointer">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analytics;
