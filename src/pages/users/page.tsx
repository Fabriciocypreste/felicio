
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const UserManagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('usuarios');
  const [showNewUserModal, setShowNewUserModal] = useState(false);

  const usuarios = [
    {
      id: 1,
      nome: 'Marco Antonio Antolini',
      email: 'marco.antolini@vilavelha.es.gov.br',
      cargo: 'Subsecretário da Imprensa',
      departamento: 'Comunicação',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 14:30',
      permissoes: ['admin', 'aprovar', 'publicar', 'gerenciar_usuarios'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20man%20in%20business%20suit%20with%20confident%20expression%20corporate%20headshot%20style%20clean%20white%20background%20formal%20attire%20executive%20appearance&width=400&height=400&seq=1&orientation=squarish',
      telefone: '(27) 99999-1111'
    },
    {
      id: 2,
      nome: 'Marco Valério Magalhães',
      email: 'marco.magalhaes@vilavelha.es.gov.br',
      cargo: 'Subsecretário de Marketing',
      departamento: 'Comunicação',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 13:45',
      permissoes: ['criar_arte', 'editar_arte', 'brand_kit', 'publicar_social'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20businessman%20in%20modern%20suit%20marketing%20executive%20corporate%20headshot%20clean%20background%20confident%20smile%20formal%20business%20attire&width=400&height=400&seq=2&orientation=squarish',
      telefone: '(27) 99999-2222'
    },
    {
      id: 3,
      nome: 'Rodrigo Elias',
      email: 'rodrigo.elias@vilavelha.es.gov.br',
      cargo: 'Ass. Serviços Urbanos: Meio Ambiente',
      departamento: 'Meio Ambiente',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 15:15',
      permissoes: ['criar_materia', 'editar_materia', 'publicar'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20man%20environmental%20specialist%20business%20casual%20attire%20corporate%20headshot%20clean%20background%20confident%20professional%20appearance&width=400&height=400&seq=3&orientation=squarish',
      telefone: '(27) 99999-3333'
    },
    {
      id: 4,
      nome: 'Angelo Beserra',
      email: 'angelo.beserra@vilavelha.es.gov.br',
      cargo: 'Ass. Obras: Planejamento',
      departamento: 'Obras e Planejamento',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 09:20',
      permissoes: ['criar_materia', 'editar_materia'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20engineer%20man%20in%20business%20suit%20planning%20specialist%20corporate%20headshot%20clean%20background%20formal%20attire%20confident%20expression&width=400&height=400&seq=4&orientation=squarish',
      telefone: '(27) 99999-4444'
    },
    {
      id: 5,
      nome: 'Paulo Borges',
      email: 'paulo.borges@vilavelha.es.gov.br',
      cargo: 'Ass. Assist. Social, Adm. e TI',
      departamento: 'Assistência Social',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 16:00',
      permissoes: ['admin', 'gerenciar_usuarios'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20man%20social%20services%20administrator%20business%20suit%20corporate%20headshot%20clean%20background%20formal%20professional%20appearance&width=400&height=400&seq=5&orientation=squarish',
      telefone: '(27) 99999-5555'
    },
    {
      id: 6,
      nome: 'Rábia Medina',
      email: 'rabia.medina@vilavelha.es.gov.br',
      cargo: 'Ass. Defesa Social e Trânsito',
      departamento: 'Defesa Social',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 11:15',
      permissoes: ['criar_materia', 'editar_materia'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20woman%20defense%20social%20services%20business%20suit%20corporate%20headshot%20clean%20background%20confident%20professional%20appearance&width=400&height=400&seq=6&orientation=squarish',
      telefone: '(27) 99999-6666'
    },
    {
      id: 7,
      nome: 'Luiz Eduardo Neves',
      email: 'luiz.neves@vilavelha.es.gov.br',
      cargo: 'Ass. Control. Trans./Cultura e Turismo',
      departamento: 'Cultura e Turismo',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 12:30',
      permissoes: ['criar_materia', 'publicar'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20man%20culture%20tourism%20specialist%20business%20suit%20corporate%20headshot%20clean%20background%20formal%20attire%20confident%20smile&width=400&height=400&seq=7&orientation=squarish',
      telefone: '(27) 99999-7777'
    },
    {
      id: 8,
      nome: 'Karol Bertordo',
      email: 'karol.bertordo@vilavelha.es.gov.br',
      cargo: 'Ass. Educação',
      departamento: 'Educação',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 10:45',
      permissoes: ['criar_materia', 'editar_materia'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20woman%20education%20administrator%20business%20suit%20corporate%20headshot%20clean%20background%20confident%20professional%20appearance&width=400&height=400&seq=8&orientation=squarish',
      telefone: '(27) 99999-8888'
    },
    {
      id: 9,
      nome: 'Márcia Almeida',
      email: 'marcia.almeida@vilavelha.es.gov.br',
      cargo: 'Ass. Saúde',
      departamento: 'Saúde',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 14:00',
      permissoes: ['criar_materia', 'editar_materia'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20woman%20health%20administrator%20business%20suit%20medical%20corporate%20headshot%20clean%20background%20confident%20professional%20appearance&width=400&height=400&seq=9&orientation=squarish',
      telefone: '(27) 99999-9999'
    },
    {
      id: 10,
      nome: 'Cláudio Figueiredo',
      email: 'claudio.figueiredo@vilavelha.es.gov.br',
      cargo: 'Ass. Desenvolvimento Econômico, Fin...',
      departamento: 'Desenvolvimento Econômico',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 13:20',
      permissoes: ['criar_materia', 'editar_materia'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20man%20economic%20development%20specialist%20business%20suit%20corporate%20headshot%20clean%20background%20formal%20attire%20confident%20expression&width=400&height=400&seq=10&orientation=squarish',
      telefone: '(27) 99999-1010'
    },
    {
      id: 11,
      nome: 'Jaqueline da Hora',
      email: 'jaqueline.hora@vilavelha.es.gov.br',
      cargo: 'Ass. Esporte e Lazer',
      departamento: 'Esporte e Lazer',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 15:45',
      permissoes: ['criar_materia', 'publicar'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20woman%20sports%20recreation%20administrator%20business%20suit%20corporate%20headshot%20clean%20background%20confident%20professional%20appearance&width=400&height=400&seq=11&orientation=squarish',
      telefone: '(27) 99999-1111'
    },
    {
      id: 12,
      nome: 'Vera Ferrago',
      email: 'vera.ferrago@vilavelha.es.gov.br',
      cargo: 'Governo e Imprensa',
      departamento: 'Governo',
      status: 'ativo',
      ultimoAcesso: '2024-01-20 16:30',
      permissoes: ['admin', 'aprovar', 'publicar'],
      foto: 'https://readdy.ai/api/search-image?query=professional%20woman%20government%20press%20administrator%20business%20suit%20corporate%20headshot%20clean%20background%20confident%20professional%20appearance&width=400&height=400&seq=12&orientation=squarish',
      telefone: '(27) 99999-1212'
    }
  ];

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
                <h1 className="text-2xl font-bold text-white">Gestão de Usuários</h1>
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
                  AC
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white text-sm">Ana Costa</p>
                  <p className="text-xs text-blue-300">Editor Chefe SEMCOM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Header com Logo */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 backdrop-blur-xl rounded-3xl p-8 text-white relative overflow-hidden border border-white/10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="cursor-pointer hover:scale-105 transition-transform">
                    <img 
                      alt="Prefeitura de Vila Velha" 
                      className="h-20 w-20 object-contain" 
                      src="https://static.readdy.ai/image/df8cac4e7f634df43acfe72c95200b4a/b5ecf199b5418f70bacebaeb5e0dd42f.png"
                    />
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold mb-2">Gestão de Equipe</h1>
                    <p className="text-blue-100 text-xl">SEMCOM - Sistema de Comunicação Integrada</p>
                    <p className="text-blue-200 text-lg">Prefeitura Municipal de Vila Velha</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <button 
                    onClick={() => setShowNewUserModal(true)}
                    className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-2xl font-semibold hover:bg-white/30 transition-all duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-user-add-line mr-2"></i>
                    Novo Membro
                  </button>
                  <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-2xl font-semibold hover:bg-white/30 transition-all duration-200 cursor-pointer whitespace-nowrap">
                    <i className="ri-download-line mr-2"></i>
                    Exportar Lista
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Total de Membros</p>
                <p className="text-3xl font-bold text-white">{usuarios.length}</p>
                <p className="text-sm text-blue-400">Equipe completa</p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <i className="ri-team-line text-white text-2xl"></i>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Membros Ativos</p>
                <p className="text-3xl font-bold text-white">{usuarios.filter(u => u.status === 'ativo').length}</p>
                <p className="text-sm text-green-400">100% Online</p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25">
                <i className="ri-user-star-line text-white text-2xl"></i>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Departamentos</p>
                <p className="text-3xl font-bold text-white">9</p>
                <p className="text-sm text-purple-400">Secretarias</p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/25">
                <i className="ri-building-line text-white text-2xl"></i>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-200">Cargos de Liderança</p>
                <p className="text-3xl font-bold text-white">12</p>
                <p className="text-sm text-orange-400">Gestores</p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/25">
                <i className="ri-vip-crown-line text-white text-2xl"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {usuarios.map((usuario) => (
            <div key={usuario.id} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/20 hover:shadow-lg transition-all duration-300 group">
              {/* Card com fundo azul degradê */}
              <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 rounded-2xl p-6 mb-4 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-12 translate-x-12"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full translate-y-8 -translate-x-8"></div>
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  {/* Foto em moldura redonda */}
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/30 shadow-lg shadow-black/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <img 
                      src={usuario.foto} 
                      alt={usuario.nome}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  
                  <h3 className="font-bold text-xl mb-1">{usuario.nome}</h3>
                  <p className="text-blue-100 text-sm font-medium mb-2">{usuario.cargo}</p>
                  <span className="px-3 py-1 bg-white/20 text-white border border-white/30 rounded-full text-xs font-semibold">
                    {usuario.departamento}
                  </span>
                </div>
              </div>

              {/* Informações de contato */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-blue-200">
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                    <i className="ri-mail-line text-sm"></i>
                  </div>
                  <span className="text-sm font-medium truncate">{usuario.email}</span>
                </div>
                
                <div className="flex items-center space-x-3 text-blue-200">
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                    <i className="ri-phone-line text-sm"></i>
                  </div>
                  <span className="text-sm font-medium">{usuario.telefone}</span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-semibold">Ativo</span>
                  </div>
                  <span className="text-xs text-blue-300">
                    {usuario.permissoes.length} permissões
                  </span>
                </div>
              </div>

              {/* Ações */}
              <div className="flex space-x-2 mt-6 pt-4 border-t border-white/10">
                <button className="flex-1 px-4 py-2 text-blue-200 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200 cursor-pointer text-sm font-medium">
                  <i className="ri-message-3-line mr-2"></i>
                  Contatar
                </button>
                <button className="flex-1 px-4 py-2 text-blue-200 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200 cursor-pointer text-sm font-medium">
                  <i className="ri-edit-line mr-2"></i>
                  Editar
                </button>
                <button className="px-3 py-2 text-blue-200 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200 cursor-pointer text-sm font-medium">
                  <i className="ri-more-line"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* New User Modal */}
        {showNewUserModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20">
              <div className="sticky top-0 bg-white/95 backdrop-blur-xl border-b border-gray-200 p-6 flex items-center justify-between rounded-t-3xl">
                <h2 className="text-xl font-bold text-gray-900">Novo Membro da Equipe</h2>
                <button
                  onClick={() => setShowNewUserModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                >
                  <i className="ri-close-line text-xl text-gray-500"></i>
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nome Completo</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Digite o nome completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="usuario@vilavelha.es.gov.br"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Cargo</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Ex: Assessor de Comunicação"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Departamento</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-8">
                      <option>Selecione o departamento</option>
                      <option>Comunicação</option>
                      <option>Educação</option>
                      <option>Saúde</option>
                      <option>Meio Ambiente</option>
                      <option>Obras e Planejamento</option>
                      <option>Assistência Social</option>
                      <option>Defesa Social</option>
                      <option>Cultura e Turismo</option>
                      <option>Esporte e Lazer</option>
                      <option>Desenvolvimento Econômico</option>
                      <option>Governo</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="(27) 99999-9999"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">URL da Foto</label>
                  <input
                    type="url"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://exemplo.com/foto.jpg"
                  />
                </div>

                <div className="flex space-x-3 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setShowNewUserModal(false)}
                    className="flex-1 px-6 py-3 text-gray-700 hover:text-gray-900 border border-gray-300 rounded-xl font-medium transition-colors duration-200 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 cursor-pointer whitespace-nowrap">
                    <i className="ri-user-add-line mr-2"></i>
                    Adicionar Membro
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default UserManagement;
