import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import FacebookPixel from './components/FacebookPixel';
import GTMContainer from './components/GTMContainer';
import { useTracking } from './hooks/useTracking';

const LandingPage = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState('campaigns');
  const [showPixelSetup, setShowPixelSetup] = useState(false);
  const [pixelConfig, setPixelConfig] = useState({
    pixelId: '',
    accessToken: '',
    gtmId: ''
  });

  // Configuração de tracking
  const { trackLead, trackCustomEvent } = useTracking({
    pixelId: pixelConfig.pixelId,
    accessToken: pixelConfig.accessToken,
    gtmId: pixelConfig.gtmId
  });

  useEffect(() => {
    setIsLoaded(true);
    // Carregar configurações salvas
    const savedConfig = localStorage.getItem('fb_ads_config');
    if (savedConfig) {
      setPixelConfig(JSON.parse(savedConfig));
    }
  }, []);

  // Dados simulados para demonstração
  const campaignData = {
    ativas: 8,
    pausadas: 3,
    rascunhos: 2,
    gastoDiario: 450.80,
    cpm: 12.45,
    cpc: 2.35,
    ctr: 3.2,
    leads: 156,
    conversoes: 23,
    roas: 4.2
  };

  const campaigns = [
    {
      id: 1,
      nome: 'SEMCOM - Leads Qualificados',
      status: 'Ativa',
      orcamento: 150,
      gastoHoje: 127.45,
      impressoes: 15420,
      cliques: 489,
      leads: 23,
      ctr: 3.17,
      cpc: 2.60,
      statusColor: 'green'
    },
    {
      id: 2,
      nome: 'Remarketing - Visitantes Site',
      status: 'Ativa',
      orcamento: 80,
      gastoHoje: 73.20,
      impressoes: 8950,
      cliques: 234,
      leads: 8,
      ctr: 2.61,
      cpc: 3.13,
      statusColor: 'green'
    },
    {
      id: 3,
      nome: 'Lookalike - Clientes Premium',
      status: 'Pausada',
      orcamento: 200,
      gastoHoje: 0,
      impressoes: 0,
      cliques: 0,
      leads: 0,
      ctr: 0,
      cpc: 0,
      statusColor: 'red'
    }
  ];

  const audiences = [
    {
      nome: 'Gestores Públicos - ES',
      tamanho: '45.000',
      tipo: 'Interesse',
      status: 'Ativa'
    },
    {
      nome: 'Visitantes Site - 30 dias',
      tamanho: '2.300',
      tipo: 'Custom',
      status: 'Ativa'
    },
    {
      nome: 'Lookalike Clientes 1%',
      tamanho: '890.000',
      tipo: 'Lookalike',
      status: 'Ativa'
    }
  ];

  const creatives = [
    {
      id: 1,
      nome: 'Aniversário Vila Velha - Balões Azuis',
      tipo: 'Imagem',
      formato: '1:1',
      performance: 'Alta',
      ctr: 4.8,
      cpc: 1.65,
      preview: 'https://readdy.ai/api/search-image?query=city%20anniversary%20celebration%20design%20blue%20sky%20balloons%20modern%20typography%20white%20bold%20text%20Vila%20Velha%20municipal%20branding%20professional%20layout%20institutional&width=300&height=300&seq=creative1&orientation=squarish'
    },
    {
      id: 2,
      nome: 'Comunicação Institucional Moderna',
      tipo: 'Imagem',
      formato: '16:9',
      performance: 'Alta',
      ctr: 4.2,
      cpc: 1.89,
      preview: 'https://readdy.ai/api/search-image?query=modern%20municipal%20government%20design%20layout%20clean%20typography%20blue%20gradient%20professional%20institutional%20communication%20Vila%20Velha%20official&width=300&height=200&seq=creative2&orientation=landscape'
    },
    {
      id: 3,
      nome: 'Celebração Municipal - Vista Aérea',
      tipo: 'Imagem',
      formato: '4:3',
      performance: 'Média',
      ctr: 3.6,
      cpc: 2.15,
      preview: 'https://readdy.ai/api/search-image?query=municipal%20celebration%20design%20cityscape%20aerial%20view%20modern%20layout%20blue%20tones%20anniversary%20celebration%20Vila%20Velha%20Brazil%20professional&width=300&height=225&seq=creative3&orientation=landscape'
    },
    {
      id: 4,
      nome: 'Arte Comemorativa - Tipografia',
      tipo: 'Imagem',
      formato: '1:1',
      performance: 'Alta',
      ctr: 4.5,
      cpc: 1.78,
      preview: 'https://readdy.ai/api/search-image?query=commemorative%20art%20design%20modern%20typography%20Vila%20Velha%20anniversary%20celebration%20municipal%20branding%20clean%20layout%20professional%20institutional&width=300&height=300&seq=creative4&orientation=squarish'
    },
    {
      id: 5,
      nome: 'Evento Municipal - Design Limpo',
      tipo: 'Imagem',
      formato: '3:4',
      performance: 'Média',
      ctr: 3.2,
      cpc: 2.35,
      preview: 'https://readdy.ai/api/search-image?query=municipal%20event%20design%20clean%20modern%20layout%20professional%20typography%20Vila%20Velha%20government%20communication%20institutional%20branding&width=300&height=400&seq=creative5&orientation=portrait'
    },
    {
      id: 6,
      nome: 'Campanha Institucional - Gradiente',
      tipo: 'Imagem',
      formato: '16:9',
      performance: 'Alta',
      ctr: 4.1,
      cpc: 1.92,
      preview: 'https://readdy.ai/api/search-image?query=institutional%20campaign%20design%20blue%20gradient%20modern%20typography%20Vila%20Velha%20municipal%20government%20communication%20professional%20layout&width=300&height=200&seq=creative6&orientation=landscape'
    }
  ];

  const handlePixelSetup = () => {
    localStorage.setItem('fb_ads_config', JSON.stringify(pixelConfig));
    setShowPixelSetup(false);
    // Reinicializar tracking com nova configuração
    window.location.reload();
  };

  const trackCampaignAction = (action: string, campaignId?: number) => {
    trackCustomEvent(`Campaign${action}`, {
      campaign_id: campaignId,
      timestamp: Date.now()
    });
  };

  const sidebarItems = [
    { id: 'campaigns', label: 'Campanhas', icon: 'ri-rocket-line', badge: '8' },
    { id: 'audiences', label: 'Públicos', icon: 'ri-group-line', badge: '12' },
    { id: 'creatives', label: 'Criativos', icon: 'ri-image-2-line', badge: '25' },
    { id: 'pixels', label: 'Pixel & Eventos', icon: 'ri-code-s-slash-line', badge: 'Setup' },
    { id: 'reports', label: 'Relatórios', icon: 'ri-line-chart-line' },
    { id: 'automation', label: 'Automações', icon: 'ri-robot-line', badge: 'NOVO' },
    { id: 'landing-pages', label: 'Landing Pages', icon: 'ri-pages-line', badge: '3' },
    { id: 'leads', label: 'Leads & CRM', icon: 'ri-contacts-line', badge: '156' },
    { id: 'billing', label: 'Faturamento', icon: 'ri-money-dollar-circle-line' },
    { id: 'settings', label: 'Configurações', icon: 'ri-settings-3-line' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative">
      {/* Background image with opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'url(https://static.readdy.ai/image/df8cac4e7f634df43acfe72c95200b4a/523fd338a4c1084d3cbd9bc9bfd5e365.png)'
        }}
      />

      {/* Facebook Pixel & GTM */}
      {pixelConfig.pixelId && (
        <FacebookPixel 
          pixelId={pixelConfig.pixelId} 
          accessToken={pixelConfig.accessToken} 
        />
      )}
      {pixelConfig.gtmId && <GTMContainer gtmId={pixelConfig.gtmId} />}

      {/* Header */}
      <header className="bg-blue-900/90 backdrop-blur-xl border-b border-blue-700/50 shadow-lg relative z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl p-2 shadow-lg">
                <img 
                  alt="Prefeitura de Vila Velha" 
                  className="w-full h-full object-contain" 
                  src="https://storagenopapercloud.blob.core.windows.net/public/temas/vila-velha/logo.png"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Facebook Ads Manager</h1>
                <p className="text-blue-200 text-sm font-medium">Gestão Completa de Tráfego Pago</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowPixelSetup(true)}
                className="px-4 py-2 bg-white/20 text-white rounded-xl hover:bg-white/30 transition-colors font-medium"
              >
                <i className="ri-settings-line mr-2"></i>
                Configurar Pixel
              </button>
              <div className="flex items-center space-x-2 px-4 py-2 bg-green-500/20 border border-green-400/50 rounded-xl">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-300 font-medium text-sm">Pixel Ativo</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex relative z-10">
        {/* Sidebar */}
        <aside className="w-64 bg-blue-900/80 backdrop-blur-xl border-r border-blue-700/50 min-h-screen">
          <div className="p-6">
            <nav className="space-y-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-xl transition-all duration-200 cursor-pointer group ${
                    activeTab === item.id 
                      ? 'bg-white/20 text-white shadow-sm' 
                      : 'hover:bg-white/10 text-blue-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <i className={`${item.icon} ${activeTab === item.id ? 'text-white' : 'text-blue-200 group-hover:text-white'} transition-colors`}></i>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                      activeTab === item.id 
                        ? 'bg-white/30 text-white' 
                        : 'bg-white/20 text-blue-200'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <main className="flex-1 p-8 overflow-auto">
          {/* Dashboard Overview */}
          <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h1 className="text-4xl font-bold mb-2">Gestão de Tráfego Pago</h1>
                    <p className="text-blue-100 text-xl">Facebook Ads & Instagram Ads Profissional</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">R$ {campaignData.gastoDiario.toFixed(2)}</div>
                    <div className="text-blue-200">Gasto hoje</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-5 gap-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                    <i className="ri-rocket-line text-2xl text-white mb-2 block"></i>
                    <div className="text-2xl font-bold text-white">{campaignData.ativas}</div>
                    <div className="text-blue-200 text-sm">Campanhas Ativas</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                    <i className="ri-eye-line text-2xl text-white mb-2 block"></i>
                    <div className="text-2xl font-bold text-white">{campaignData.cpm.toFixed(2)}</div>
                    <div className="text-blue-200 text-sm">CPM Médio</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                    <i className="ri-cursor-line text-2xl text-white mb-2 block"></i>
                    <div className="text-2xl font-bold text-white">R$ {campaignData.cpc.toFixed(2)}</div>
                    <div className="text-blue-200 text-sm">CPC Médio</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                    <i className="ri-user-add-line text-2xl text-white mb-2 block"></i>
                    <div className="text-2xl font-bold text-white">{campaignData.leads}</div>
                    <div className="text-blue-200 text-sm">Leads Hoje</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                    <i className="ri-money-dollar-circle-line text-2xl text-white mb-2 block"></i>
                    <div className="text-2xl font-bold text-white">{campaignData.roas.toFixed(1)}x</div>
                    <div className="text-blue-200 text-sm">ROAS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Area - aplicar tema azul em todas as seções */}
          {activeTab === 'campaigns' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Campanhas Ativas</h2>
                <div className="flex space-x-3">
                  <button
                    onClick={() => trackCampaignAction('Create')}
                    className="px-4 py-2 bg-green-500/20 text-green-300 rounded-xl hover:bg-green-500/30 transition-colors font-medium"
                  >
                    <i className="ri-add-line mr-2"></i>
                    Nova Campanha
                  </button>
                  <button className="px-4 py-2 bg-white/10 text-blue-200 rounded-xl hover:bg-white/20 transition-colors font-medium">
                    <i className="ri-download-line mr-2"></i>
                    Exportar
                  </button>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-white/5">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-white">Campanha</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-white">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-white">Orçamento</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-white">Gasto Hoje</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-white">Impressões</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-white">Cliques</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-white">CTR</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-white">CPC</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-white">Leads</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-white">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {campaigns.map((campaign) => (
                        <tr key={campaign.id} className="hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-medium text-white">{campaign.nome}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              campaign.status === 'Ativa' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
                            }`}>
                              {campaign.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-blue-200">R$ {campaign.orcamento}</td>
                          <td className="px-6 py-4 text-blue-200">R$ {campaign.gastoHoje.toFixed(2)}</td>
                          <td className="px-6 py-4 text-blue-200">{campaign.impressoes.toLocaleString()}</td>
                          <td className="px-6 py-4 text-blue-200">{campaign.cliques}</td>
                          <td className="px-6 py-4 text-blue-200">{campaign.ctr.toFixed(2)}%</td>
                          <td className="px-6 py-4 text-blue-200">R$ {campaign.cpc.toFixed(2)}</td>
                          <td className="px-6 py-4">
                            <span className="font-semibold text-blue-300">{campaign.leads}</span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => trackCampaignAction('Edit', campaign.id)}
                                className="text-blue-300 hover:text-white p-1"
                              >
                                <i className="ri-edit-line"></i>
                              </button>
                              <button
                                onClick={() => trackCampaignAction('Pause', campaign.id)}
                                className="text-orange-300 hover:text-orange-100 p-1"
                              >
                                <i className="ri-pause-circle-line"></i>
                              </button>
                              <button
                                onClick={() => trackCampaignAction('Duplicate', campaign.id)}
                                className="text-green-300 hover:text-green-100 p-1"
                              >
                                <i className="ri-file-copy-line"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'audiences' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Públicos Salvos</h2>
                <button className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-xl hover:bg-purple-500/30 transition-colors font-medium">
                  <i className="ri-add-line mr-2"></i>
                  Criar Público
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {audiences.map((audience, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-white">{audience.nome}</h3>
                      <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                        {audience.tipo}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Tamanho:</span>
                        <span className="font-semibold text-purple-300">{audience.tamanho}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Status:</span>
                        <span className="font-semibold text-green-300">{audience.status}</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/20 flex space-x-2">
                      <button className="flex-1 px-3 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors text-sm font-medium">
                        Editar
                      </button>
                      <button className="flex-1 px-3 py-2 bg-white/10 text-blue-200 rounded-lg hover:bg-white/20 transition-colors text-sm font-medium">
                        Duplicar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'creatives' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Biblioteca de Criativos</h2>
                <button className="px-4 py-2 bg-indigo-500/20 text-indigo-300 rounded-xl hover:bg-indigo-500/30 transition-colors font-medium">
                  <i className="ri-add-line mr-2"></i>
                  Novo Criativo
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {creatives.map((creative) => (
                  <div key={creative.id} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-lg">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={creative.preview} 
                        alt={creative.nome}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-white text-sm">{creative.nome}</h3>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          creative.performance === 'Alta' ? 'bg-green-500/20 text-green-300' :
                          creative.performance === 'Média' ? 'bg-yellow-500/20 text-yellow-300' :
                          'bg-red-500/20 text-red-300'
                        }`}>
                          {creative.performance}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Tipo:</span>
                          <span className="font-medium">{creative.tipo}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Formato:</span>
                          <span className="font-medium">{creative.formato}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">CTR:</span>
                          <span className="font-medium text-blue-300">{creative.ctr}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">CPC:</span>
                          <span className="font-medium text-green-300">R$ {creative.cpc}</span>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-white/20 flex space-x-2">
                        <button className="flex-1 px-3 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors text-sm font-medium">
                          Usar
                        </button>
                        <button className="flex-1 px-3 py-2 bg-white/10 text-blue-200 rounded-lg hover:bg-white/20 transition-colors text-sm font-medium">
                          Editar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'pixels' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Configuração do Pixel</h2>
                <button
                  onClick={() => setShowPixelSetup(true)}
                  className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-xl hover:bg-blue-500/30 transition-colors font-medium"
                >
                  <i className="ri-settings-line mr-2"></i>
                  Configurar
                </button>
              </div>

              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-lg">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-white">Status do Pixel</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <i className="ri-check-circle-fill text-green-500 text-xl"></i>
                          <span className="font-medium text-green-700">Pixel Instalado</span>
                        </div>
                        <span className="text-green-600 font-semibold">Ativo</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <i className="ri-eye-line text-blue-500 text-xl"></i>
                          <span className="font-medium text-blue-700">PageView</span>
                        </div>
                        <span className="text-blue-600 font-semibold">Funcionando</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <i className="ri-user-add-line text-yellow-500 text-xl"></i>
                          <span className="font-medium text-yellow-700">Lead</span>
                        </div>
                        <span className="text-yellow-600 font-semibold">Configurar</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-white">Eventos Personalizados</h3>
                    <div className="space-y-3">
                      {[
                        'FormSubmit',
                        'VideoView',
                        'ButtonClick',
                        'ScrollDepth',
                        'TimeOnPage'
                      ].map((event, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <i className="ri-code-s-slash-line text-gray-600"></i>
                          <span className="font-medium text-gray-700">{event}</span>
                          <span className="ml-auto text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                            Custom
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Pixel Setup Modal */}
          {showPixelSetup && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-white rounded-3xl p-8 max-w-2xl w-full mx-4 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Configurar Facebook Pixel</h3>
                  <button
                    onClick={() => setShowPixelSetup(false)}
                    className="text-gray-500 hover:text-gray-700 p-2"
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Facebook Pixel ID
                    </label>
                    <input
                      type="text"
                      value={pixelConfig.pixelId}
                      onChange={(e) => setPixelConfig({...pixelConfig, pixelId: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Ex: 1234567890123456"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Access Token (Conversions API)
                    </label>
                    <input
                      type="text"
                      value={pixelConfig.accessToken}
                      onChange={(e) => setPixelConfig({...pixelConfig, accessToken: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Ex: EAAxxxxxxx..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Google Tag Manager ID (Opcional)
                    </label>
                    <input
                      type="text"
                      value={pixelConfig.gtmId}
                      onChange={(e) => setPixelConfig({...pixelConfig, gtmId: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Ex: GTM-XXXXXXX"
                    />
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <div className="flex items-start space-x-3">
                      <i className="ri-information-line text-blue-500 text-xl mt-0.5"></i>
                      <div>
                        <h4 className="font-semibold text-blue-700 mb-1">Como obter essas informações:</h4>
                        <ul className="text-blue-600 text-sm space-y-1">
                          <li>• Pixel ID: Events Manager → Data Sources → Pixels</li>
                          <li>• Access Token: Business Settings → System Users → Generate Token</li>
                          <li>• GTM ID: Google Tag Manager → Container ID</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      onClick={handlePixelSetup}
                      className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold"
                    >
                      <i className="ri-save-line mr-2"></i>
                      Salvar Configuração
                    </button>
                    <button
                      onClick={() => setShowPixelSetup(false)}
                      className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-semibold"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer */}
          <footer className="mt-12 pt-8 border-t border-gray-200">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-6 mb-4">
                <div className="flex items-center space-x-2">
                  <img 
                    alt="Prefeitura de Vila Velha" 
                    className="h-8 w-8 object-contain" 
                    src="https://storagenopapercloud.blob.core.windows.net/public/temas/vila-velha/logo.png"
                  />
                  <span className="font-semibold text-gray-700">Prefeitura de Vila Velha</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm">
                © 2025 Sistema Avançado de Gestão de Tráfego Pago - Facebook Ads Manager
              </p>
            </div>
          </footer>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-gray-200/50 p-4 z-20">
        <div className="flex justify-around">
          {[
            { id: 'campaigns', icon: 'ri-rocket-line', label: 'Campanhas', color: 'blue' },
            { id: 'audiences', icon: 'ri-group-line', label: 'Públicos', color: 'purple' },
            { id: 'creatives', icon: 'ri-image-2-line', label: 'Criativos', color: 'indigo' },
            { id: 'pixels', icon: 'ri-code-s-slash-line', label: 'Pixel', color: 'green' },
            { id: 'reports', icon: 'ri-line-chart-line', label: 'Relatórios', color: 'orange' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center space-y-1 p-2 rounded-xl transition-all ${
                activeTab === item.id 
                  ? `bg-${item.color}-100 text-${item.color}-700` 
                  : 'text-gray-600'
              }`}
            >
              <i className={`${item.icon} text-xl`}></i>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
