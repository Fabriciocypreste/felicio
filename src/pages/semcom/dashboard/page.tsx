
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';

const SEMCOMDashboard = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const stats = {
    campanhasAtivas: 8,
    gastoDiario: 450.80,
    leadsHoje: 23,
    roas: 4.2,
    totalCampanhas: 15,
    orcamentoMensal: 12500,
    conversoes: 156,
    ctr: 3.2
  };

  const recentCampaigns = [
    {
      id: 1,
      nome: 'SEMCOM - Leads Qualificados',
      status: 'Ativa',
      gasto: 127.45,
      leads: 23,
      ctr: 3.17
    },
    {
      id: 2,
      nome: 'Remarketing - Visitantes',
      status: 'Ativa',
      gasto: 73.20,
      leads: 8,
      ctr: 2.61
    },
    {
      id: 3,
      nome: 'Lookalike Premium',
      status: 'Pausada',
      gasto: 0,
      leads: 0,
      ctr: 0
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 flex">
      <Sidebar activeItem="dashboard" />
      
      <div className="flex-1 flex flex-col">
        <TopBar title="Dashboard Principal" />
        
        <main className="flex-1 p-8 overflow-auto">
          {/* Hero Stats */}
          <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h1 className="text-4xl font-bold mb-2">SEMCOM Dashboard</h1>
                    <p className="text-blue-100 text-xl">Gestão Completa de Tráfego Pago</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">R$ {stats.gastoDiario.toFixed(2)}</div>
                    <div className="text-blue-200">Gasto hoje</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-4 gap-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                    <i className="ri-rocket-line text-3xl text-white mb-3 block"></i>
                    <div className="text-2xl font-bold text-white">{stats.campanhasAtivas}</div>
                    <div className="text-blue-200 text-sm">Campanhas Ativas</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                    <i className="ri-user-add-line text-3xl text-white mb-3 block"></i>
                    <div className="text-2xl font-bold text-white">{stats.leadsHoje}</div>
                    <div className="text-blue-200 text-sm">Leads Hoje</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                    <i className="ri-money-dollar-circle-line text-3xl text-white mb-3 block"></i>
                    <div className="text-2xl font-bold text-white">{stats.roas.toFixed(1)}x</div>
                    <div className="text-blue-200 text-sm">ROAS</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                    <i className="ri-line-chart-line text-3xl text-white mb-3 block"></i>
                    <div className="text-2xl font-bold text-white">{stats.ctr.toFixed(1)}%</div>
                    <div className="text-blue-200 text-sm">CTR Médio</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid lg:grid-cols-4 gap-6 mb-8">
            <button 
              onClick={() => navigate('/semcom/campaigns')}
              className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <i className="ri-add-line text-white text-xl"></i>
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">Nova Campanha</h3>
                  <p className="text-gray-600 text-sm">Criar campanha</p>
                </div>
              </div>
            </button>

            <button 
              onClick={() => navigate('/semcom/audiences')}
              className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <i className="ri-group-line text-white text-xl"></i>
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">Públicos</h3>
                  <p className="text-gray-600 text-sm">Gerenciar públicos</p>
                </div>
              </div>
            </button>

            <button 
              onClick={() => navigate('/semcom/creatives')}
              className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <i className="ri-image-2-line text-white text-xl"></i>
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">Criativos</h3>
                  <p className="text-gray-600 text-sm">Biblioteca de ads</p>
                </div>
              </div>
            </button>

            <button 
              onClick={() => navigate('/semcom/reports')}
              className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <i className="ri-line-chart-line text-white text-xl"></i>
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">Relatórios</h3>
                  <p className="text-gray-600 text-sm">Performance</p>
                </div>
              </div>
            </button>
          </div>

          {/* Recent Campaigns */}
          <div className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Campanhas Recentes</h2>
                <button 
                  onClick={() => navigate('/semcom/campaigns')}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  Ver todas <i className="ri-arrow-right-line ml-1"></i>
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/80">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Campanha</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Gasto</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Leads</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">CTR</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentCampaigns.map((campaign) => (
                    <tr key={campaign.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{campaign.nome}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          campaign.status === 'Ativa' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {campaign.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-900">R$ {campaign.gasto.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-blue-600">{campaign.leads}</span>
                      </td>
                      <td className="px-6 py-4 text-gray-900">{campaign.ctr.toFixed(2)}%</td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-800 p-1">
                            <i className="ri-edit-line"></i>
                          </button>
                          <button className="text-orange-600 hover:text-orange-800 p-1">
                            <i className="ri-pause-circle-line"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SEMCOMDashboard;
