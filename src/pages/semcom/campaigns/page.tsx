
import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';

const SEMCOMCampaigns = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCampaigns, setSelectedCampaigns] = useState<number[]>([]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const campaigns = [
    {
      id: 1,
      nome: 'SEMCOM - Leads Qualificados',
      objetivo: 'Geração de Leads',
      status: 'Ativa',
      orcamento: 150,
      gastoHoje: 127.45,
      impressoes: 15420,
      cliques: 489,
      leads: 23,
      ctr: 3.17,
      cpc: 2.60,
      cpl: 5.54,
      statusColor: 'green'
    },
    {
      id: 2,
      nome: 'Remarketing - Visitantes Site',
      objetivo: 'Conversões',
      status: 'Ativa',
      orcamento: 80,
      gastoHoje: 73.20,
      impressoes: 8950,
      cliques: 234,
      leads: 8,
      ctr: 2.61,
      cpc: 3.13,
      cpl: 9.15,
      statusColor: 'green'
    },
    {
      id: 3,
      nome: 'Lookalike - Clientes Premium',
      objetivo: 'Alcance',
      status: 'Pausada',
      orcamento: 200,
      gastoHoje: 0,
      impressoes: 0,
      cliques: 0,
      leads: 0,
      ctr: 0,
      cpc: 0,
      cpl: 0,
      statusColor: 'red'
    },
    {
      id: 4,
      nome: 'Público Frio - ES',
      objetivo: 'Reconhecimento',
      status: 'Ativa',
      orcamento: 120,
      gastoHoje: 98.35,
      impressoes: 12500,
      cliques: 156,
      leads: 4,
      ctr: 1.25,
      cpc: 6.31,
      cpl: 24.59,
      statusColor: 'green'
    },
    {
      id: 5,
      nome: 'Vídeo Engajamento',
      objetivo: 'Engajamento',
      status: 'Rascunho',
      orcamento: 90,
      gastoHoje: 0,
      impressoes: 0,
      cliques: 0,
      leads: 0,
      ctr: 0,
      cpc: 0,
      cpl: 0,
      statusColor: 'gray'
    }
  ];

  const handleSelectCampaign = (campaignId: number) => {
    setSelectedCampaigns(prev => 
      prev.includes(campaignId) 
        ? prev.filter(id => id !== campaignId)
        : [...prev, campaignId]
    );
  };

  const handleSelectAll = () => {
    if (selectedCampaigns.length === campaigns.length) {
      setSelectedCampaigns([]);
    } else {
      setSelectedCampaigns(campaigns.map(c => c.id));
    }
  };

  const getStatusBadge = (status: string, color: string) => {
    const colorClasses = {
      green: 'bg-green-100 text-green-800',
      red: 'bg-red-100 text-red-800',
      gray: 'bg-gray-100 text-gray-800'
    };

    return (
      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${colorClasses[color as keyof typeof colorClasses]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 flex">
      <Sidebar activeItem="campaigns" />
      
      <div className="flex-1 flex flex-col">
        <TopBar title="Gestão de Campanhas" />
        
        <main className="flex-1 p-8 overflow-auto">
          {/* Header Actions */}
          <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Campanhas Ativas</h2>
                <p className="text-gray-600">Gerencie todas as suas campanhas do Facebook Ads</p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium shadow-lg"
                >
                  <i className="ri-add-line mr-2"></i>
                  Nova Campanha
                </button>
                <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium">
                  <i className="ri-download-line mr-2"></i>
                  Exportar
                </button>
                <button className="px-4 py-3 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors font-medium">
                  <i className="ri-upload-line mr-2"></i>
                  Importar
                </button>
              </div>
            </div>
          </div>

          {/* Filters and Bulk Actions */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <select className="px-4 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option>Todos os Status</option>
                <option>Ativas</option>
                <option>Pausadas</option>
                <option>Rascunhos</option>
              </select>
              <select className="px-4 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option>Todos os Objetivos</option>
                <option>Geração de Leads</option>
                <option>Conversões</option>
                <option>Alcance</option>
                <option>Engajamento</option>
              </select>
              <div className="relative">
                <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="text"
                  placeholder="Buscar campanhas..."
                  className="pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {selectedCampaigns.length > 0 && (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600">{selectedCampaigns.length} selecionadas</span>
                <button className="px-3 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors text-sm font-medium">
                  <i className="ri-pause-circle-line mr-1"></i>
                  Pausar
                </button>
                <button className="px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm font-medium">
                  <i className="ri-play-circle-line mr-1"></i>
                  Ativar
                </button>
                <button className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium">
                  <i className="ri-delete-bin-line mr-1"></i>
                  Excluir
                </button>
              </div>
            )}
          </div>

          {/* Campaigns Table */}
          <div className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/80">
                  <tr>
                    <th className="px-6 py-4 text-left">
                      <input
                        type="checkbox"
                        checked={selectedCampaigns.length === campaigns.length}
                        onChange={handleSelectAll}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Campanha</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Orçamento</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Gasto Hoje</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Impressões</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Cliques</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">CTR</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">CPC</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Leads</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">CPL</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {campaigns.map((campaign) => (
                    <tr key={campaign.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedCampaigns.includes(campaign.id)}
                          onChange={() => handleSelectCampaign(campaign.id)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900">{campaign.nome}</div>
                          <div className="text-sm text-gray-500">{campaign.objetivo}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(campaign.status, campaign.statusColor)}
                      </td>
                      <td className="px-6 py-4 text-gray-900">R$ {campaign.orcamento}</td>
                      <td className="px-6 py-4">
                        <div className="text-gray-900">R$ {campaign.gastoHoje.toFixed(2)}</div>
                        <div className="text-xs text-gray-500">
                          {campaign.orcamento > 0 ? ((campaign.gastoHoje / campaign.orcamento) * 100).toFixed(0) : 0}% do orçamento
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-900">{campaign.impressoes.toLocaleString()}</td>
                      <td className="px-6 py-4 text-gray-900">{campaign.cliques}</td>
                      <td className="px-6 py-4">
                        <span className={`font-medium ${campaign.ctr >= 2 ? 'text-green-600' : campaign.ctr >= 1 ? 'text-yellow-600' : 'text-red-600'}`}>
                          {campaign.ctr.toFixed(2)}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-900">R$ {campaign.cpc.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-blue-600">{campaign.leads}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`font-medium ${campaign.cpl <= 10 ? 'text-green-600' : campaign.cpl <= 20 ? 'text-yellow-600' : 'text-red-600'}`}>
                          {campaign.cpl > 0 ? `R$ ${campaign.cpl.toFixed(2)}` : '-'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-800 p-1" title="Editar">
                            <i className="ri-edit-line"></i>
                          </button>
                          <button 
                            className={`p-1 ${campaign.status === 'Ativa' ? 'text-orange-600 hover:text-orange-800' : 'text-green-600 hover:text-green-800'}`}
                            title={campaign.status === 'Ativa' ? 'Pausar' : 'Ativar'}
                          >
                            <i className={campaign.status === 'Ativa' ? 'ri-pause-circle-line' : 'ri-play-circle-line'}></i>
                          </button>
                          <button className="text-indigo-600 hover:text-indigo-800 p-1" title="Duplicar">
                            <i className="ri-file-copy-line"></i>
                          </button>
                          <button className="text-gray-600 hover:text-gray-800 p-1" title="Relatório">
                            <i className="ri-bar-chart-line"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Create Campaign Modal */}
          {showCreateModal && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-white rounded-3xl p-8 max-w-2xl w-full mx-4 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Nova Campanha</h3>
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="text-gray-500 hover:text-gray-700 p-2"
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </div>

                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nome da Campanha
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Ex: SEMCOM - Leads Qualificados"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Objetivo da Campanha
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option>Geração de Leads</option>
                        <option>Conversões</option>
                        <option>Alcance</option>
                        <option>Reconhecimento</option>
                        <option>Engajamento</option>
                        <option>Tráfego</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Orçamento Diário (R$)
                      </label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="150.00"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Público-Alvo
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option>Gestores Públicos - ES</option>
                      <option>Visitantes Site - 30 dias</option>
                      <option>Lookalike Clientes 1%</option>
                      <option>Criar novo público</option>
                    </select>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold"
                    >
                      <i className="ri-rocket-line mr-2"></i>
                      Criar Campanha
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCreateModal(false)}
                      className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-semibold"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SEMCOMCampaigns;
