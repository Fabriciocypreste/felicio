
import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';

const SEMCOMAudiences = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState('saved');

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const savedAudiences = [
    {
      id: 1,
      nome: 'Gestores Públicos - ES',
      tamanho: '45.000',
      tipo: 'Interesse',
      status: 'Ativa',
      descricao: 'Profissionais em cargos de gestão no setor público do ES',
      alcancePotencial: '42K - 48K',
      campanhasUsando: 3
    },
    {
      id: 2,
      nome: 'Visitantes Site - 30 dias',
      tamanho: '2.300',
      tipo: 'Custom',
      status: 'Ativa',
      descricao: 'Usuários que visitaram o site nos últimos 30 dias',
      alcancePotencial: '2.1K - 2.5K',
      campanhasUsando: 2
    },
    {
      id: 3,
      nome: 'Lookalike Clientes 1%',
      tamanho: '890.000',
      tipo: 'Lookalike',
      status: 'Ativa',
      descricao: 'Público similar aos melhores clientes (1% Brasil)',
      alcancePotencial: '850K - 950K',
      campanhasUsando: 1
    },
    {
      id: 4,
      nome: 'Prefeitos e Secretários - ES',
      tamanho: '850',
      tipo: 'Interesse',
      status: 'Ativa',
      descricao: 'Prefeitos, vice-prefeitos e secretários municipais do ES',
      alcancePotencial: '800 - 900',
      campanhasUsando: 1
    },
    {
      id: 5,
      nome: 'Engajaram com Vídeos',
      tamanho: '5.200',
      tipo: 'Custom',
      status: 'Ativa',
      descricao: 'Pessoas que assistiram pelo menos 50% dos vídeos',
      alcancePotencial: '4.8K - 5.6K',
      campanhasUsando: 0
    }
  ];

  const customAudiences = [
    {
      id: 1,
      nome: 'Lista de E-mails Clientes',
      origem: 'Customer File',
      tamanho: '1.234',
      status: 'Processando',
      dataUpload: '2 dias atrás'
    },
    {
      id: 2,
      nome: 'Pixel Website - Todas Páginas',
      origem: 'Website Traffic',
      tamanho: '3.456',
      status: 'Ativo',
      dataUpload: '1 semana atrás'
    },
    {
      id: 3,
      nome: 'Engajamento Instagram - 180 dias',
      origem: 'Instagram Engagement',
      tamanho: '892',
      status: 'Ativo',
      dataUpload: '3 dias atrás'
    }
  ];

  const lookalikesAudiences = [
    {
      id: 1,
      nome: 'LAL Clientes Premium 1%',
      origem: 'Lista de E-mails Clientes',
      pais: 'Brasil',
      porcentagem: '1%',
      tamanho: '890.000',
      status: 'Ativo'
    },
    {
      id: 2,
      nome: 'LAL Website Visitors 2%',
      origem: 'Pixel Website - Todas Páginas',
      pais: 'Brasil',
      porcentagem: '2%', 
      tamanho: '1.780.000',
      status: 'Ativo'
    },
    {
      id: 3,
      nome: 'LAL Engajamento Social 1%',
      origem: 'Engajamento Instagram - 180 dias',
      pais: 'Espírito Santo',
      porcentagem: '1%',
      tamanho: '45.000',
      status: 'Criando'
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusColors = {
      'Ativa': 'bg-green-100 text-green-800',
      'Ativo': 'bg-green-100 text-green-800',
      'Inativa': 'bg-red-100 text-red-800',
      'Processando': 'bg-yellow-100 text-yellow-800',
      'Criando': 'bg-blue-100 text-blue-800'
    };

    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[status as keyof typeof statusColors] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 flex">
      <Sidebar activeItem="audiences" />
      
      <div className="flex-1 flex flex-col">
        <TopBar title="Gestão de Públicos" />
        
        <main className="flex-1 p-8 overflow-auto">
          {/* Header */}
          <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Biblioteca de Públicos</h2>
                <p className="text-gray-600">Gerencie todos os seus públicos-alvo para campanhas</p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors font-medium shadow-lg"
                >
                  <i className="ri-add-line mr-2"></i>
                  Criar Público
                </button>
                <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium">
                  <i className="ri-download-line mr-2"></i>
                  Exportar
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-6">
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-fit">
              <button
                onClick={() => setActiveTab('saved')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'saved' 
                    ? 'bg-white text-purple-600 shadow-sm' 
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <i className="ri-bookmark-line mr-2"></i>
                Públicos Salvos
              </button>
              <button
                onClick={() => setActiveTab('custom')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'custom' 
                    ? 'bg-white text-purple-600 shadow-sm' 
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <i className="ri-user-settings-line mr-2"></i>
                Públicos Personalizados
              </button>
              <button
                onClick={() => setActiveTab('lookalike')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'lookalike' 
                    ? 'bg-white text-purple-600 shadow-sm' 
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <i className="ri-group-2-line mr-2"></i>
                Lookalike
              </button>
            </div>
          </div>

          {/* Saved Audiences */}
          {activeTab === 'saved' && (
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {savedAudiences.map((audience) => (
                <div key={audience.id} className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{audience.nome}</h3>
                      <p className="text-sm text-gray-600 mb-2">{audience.descricao}</p>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          audience.tipo === 'Interesse' ? 'bg-blue-100 text-blue-700' :
                          audience.tipo === 'Custom' ? 'bg-green-100 text-green-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {audience.tipo}
                        </span>
                        {getStatusBadge(audience.status)}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Tamanho:</span>
                      <span className="font-semibold text-purple-600">{audience.tamanho}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Alcance Potencial:</span>
                      <span className="font-semibold text-gray-800">{audience.alcancePotencial}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Campanhas Usando:</span>
                      <span className="font-semibold text-blue-600">{audience.campanhasUsando}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button className="flex-1 px-3 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors text-sm font-medium">
                      <i className="ri-edit-line mr-1"></i>
                      Editar
                    </button>
                    <button className="flex-1 px-3 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium">
                      <i className="ri-file-copy-line mr-1"></i>
                      Duplicar
                    </button>
                    <button className="px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                      <i className="ri-bar-chart-line"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Custom Audiences */}
          {activeTab === 'custom' && (
            <div className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50/80">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Nome do Público</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Origem</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tamanho</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Data Upload</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {customAudiences.map((audience) => (
                      <tr key={audience.id} className="hover:bg-purple-50/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{audience.nome}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-600">{audience.origem}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-semibold text-purple-600">{audience.tamanho}</span>
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(audience.status)}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{audience.dataUpload}</td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-800 p-1" title="Ver Detalhes">
                              <i className="ri-eye-line"></i>
                            </button>
                            <button className="text-green-600 hover:text-green-800 p-1" title="Criar Lookalike">
                              <i className="ri-group-2-line"></i>
                            </button>
                            <button className="text-gray-600 hover:text-gray-800 p-1" title="Atualizar">
                              <i className="ri-refresh-line"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Lookalike Audiences */}
          {activeTab === 'lookalike' && (
            <div className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50/80">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Nome</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Público de Origem</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">País/Região</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">%</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tamanho</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {lookalikesAudiences.map((audience) => (
                      <tr key={audience.id} className="hover:bg-purple-50/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{audience.nome}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-600">{audience.origem}</span>
                        </td>
                        <td className="px-6 py-4 text-gray-900">{audience.pais}</td>
                        <td className="px-6 py-4">
                          <span className="font-semibold text-purple-600">{audience.porcentagem}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-semibold text-gray-800">{audience.tamanho}</span>
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(audience.status)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-800 p-1" title="Editar">
                              <i className="ri-edit-line"></i>
                            </button>
                            <button className="text-green-600 hover:text-green-800 p-1" title="Duplicar">
                              <i className="ri-file-copy-line"></i>
                            </button>
                            <button className="text-gray-600 hover:text-gray-800 p-1" title="Atualizar">
                              <i className="ri-refresh-line"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Create Audience Modal */}
          {showCreateModal && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-white rounded-3xl p-8 max-w-2xl w-full mx-4 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Criar Novo Público</h3>
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="text-gray-500 hover:text-gray-700 p-2"
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 border-2 border-dashed border-purple-300 rounded-xl hover:border-purple-500 transition-colors cursor-pointer">
                    <div className="text-center">
                      <i className="ri-bookmark-line text-3xl text-purple-600 mb-2 block"></i>
                      <h4 className="font-semibold text-gray-900 mb-1">Público Salvo</h4>
                      <p className="text-sm text-gray-600">Criar com base em interesses e dados demográficos</p>
                    </div>
                  </div>

                  <div className="p-4 border-2 border-dashed border-green-300 rounded-xl hover:border-green-500 transition-colors cursor-pointer">
                    <div className="text-center">
                      <i className="ri-user-settings-line text-3xl text-green-600 mb-2 block"></i>
                      <h4 className="font-semibold text-gray-900 mb-1">Público Personalizado</h4>
                      <p className="text-sm text-gray-600">Usando dados do pixel, listas ou engajamento</p>
                    </div>
                  </div>

                  <div className="p-4 border-2 border-dashed border-blue-300 rounded-xl hover:border-blue-500 transition-colors cursor-pointer">
                    <div className="text-center">
                      <i className="ri-group-2-line text-3xl text-blue-600 mb-2 block"></i>
                      <h4 className="font-semibold text-gray-900 mb-1">Lookalike</h4>
                      <p className="text-sm text-gray-600">Encontrar pessoas similares aos seus clientes</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-semibold"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SEMCOMAudiences;
