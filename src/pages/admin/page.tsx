import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d');
  const [selectedProfile, setSelectedProfile] = useState('admin');

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const profiles = [
    { id: 'admin', name: 'Administrador', icon: 'ri-shield-user-line' },
    { id: 'jornalista', name: 'Jornalista', icon: 'ri-edit-2-line' },
    { id: 'fotografo', name: 'Fotógrafo', icon: 'ri-camera-line' },
    { id: 'editor', name: 'Editor Chefe', icon: 'ri-user-star-line' },
    { id: 'social', name: 'Gerente Social Media', icon: 'ri-share-line' }
  ];

  const getDashboardData = () => {
    switch (selectedProfile) {
      case 'jornalista':
        return {
          user: { name: 'Maria Santos', email: 'maria@vilavelha.es.gov.br', role: 'Jornalista' },
          stats: [
            { title: 'Matérias Criadas', value: '28', change: '+12%', icon: 'ri-article-line', color: 'blue' },
            { title: 'Matérias Publicadas', value: '24', change: '+8%', icon: 'ri-send-plane-line', color: 'green' },
            { title: 'Em Revisão', value: '4', change: '+2', icon: 'ri-edit-circle-line', color: 'orange' },
            { title: 'Visualizações', value: '12.4k', change: '+15%', icon: 'ri-eye-line', color: 'purple' }
          ],
          quickActions: [
            { title: 'Nova Matéria', description: 'Criar matéria com IA', icon: 'ri-add-circle-line', color: 'blue', href: '/content' },
            { title: 'Minhas Matérias', description: 'Ver artigos criados', icon: 'ri-file-list-line', color: 'green', href: '/content' },
            { title: 'Banco de Mídia', description: 'Buscar imagens', icon: 'ri-image-line', color: 'purple', href: '/media' },
            { title: 'Agenda', description: 'Ver pautas do dia', icon: 'ri-calendar-line', color: 'orange', href: '/calendar' }
          ],
          activities: [
            { user: 'Maria Santos', action: 'finalizou matéria', target: 'Nova Escola Municipal', time: '10 min atrás', type: 'create' },
            { user: 'Editor Chefe', action: 'aprovou matéria', target: 'Festival de Inverno', time: '25 min atrás', type: 'approve' },
            { user: 'Maria Santos', action: 'solicitou revisão', target: 'Obras na Praia', time: '1h atrás', type: 'edit' }
          ]
        };
      case 'fotografo':
        return {
          user: { name: 'Carlos Lima', email: 'carlos@vilavelha.es.gov.br', role: 'Fotógrafo' },
          stats: [
            { title: 'Fotos Capturadas', value: '142', change: '+23%', icon: 'ri-camera-line', color: 'blue' },
            { title: 'Fotos Aprovadas', value: '128', change: '+18%', icon: 'ri-checkbox-circle-line', color: 'green' },
            { title: 'Em Edição', value: '14', change: '+5', icon: 'ri-edit-2-line', color: 'orange' },
            { title: 'Downloads', value: '2.8k', change: '+32%', icon: 'ri-download-line', color: 'purple' }
          ],
          quickActions: [
            { title: 'Upload Fotos', description: 'Enviar novas fotos', icon: 'ri-upload-cloud-line', color: 'blue', href: '/media' },
            { title: 'Editar Fotos', description: 'Editor integrado', icon: 'ri-image-edit-line', color: 'green', href: '/media' },
            { title: 'Galeria', description: 'Ver todas as fotos', icon: 'ri-gallery-line', color: 'purple', href: '/media' },
            { title: 'Agenda Shoots', description: 'Próximas coberturas', icon: 'ri-calendar-event-line', color: 'orange', href: '/calendar' }
          ],
          activities: [
            { user: 'Carlos Lima', action: 'enviou fotos', target: 'Evento Cultural Centro', time: '5 min atrás', type: 'create' },
            { user: 'Editor Chefe', action: 'aprovou fotos', target: 'Inauguração Posto', time: '20 min atrás', type: 'approve' },
            { user: 'Carlos Lima', action: 'recebeu solicitação', target: 'Cobertura Escolar', time: '45 min atrás', type: 'schedule' }
          ]
        };
      case 'editor':
        return {
          user: { name: 'Ana Costa', email: 'ana@vilavelha.es.gov.br', role: 'Editora Chefe' },
          stats: [
            { title: 'Matérias Revisadas', value: '89', change: '+15%', icon: 'ri-edit-circle-line', color: 'blue' },
            { title: 'Aprovações', value: '76', change: '+12%', icon: 'ri-check-double-line', color: 'green' },
            { title: 'Pendências', value: '13', change: '+3', icon: 'ri-time-line', color: 'orange' },
            { title: 'Equipe Ativa', value: '8', change: '100%', icon: 'ri-team-line', color: 'purple' }
          ],
          quickActions: [
            { title: 'Revisar Matérias', description: 'Aprovar conteúdo', icon: 'ri-file-check-line', color: 'blue', href: '/content' },
            { title: 'Gerenciar Equipe', description: 'Status da equipe', icon: 'ri-user-settings-line', color: 'green', href: '/users' },
            { title: 'Relatórios', description: 'Performance geral', icon: 'ri-bar-chart-line', color: 'purple', href: '/analytics' },
            { title: 'Planejamento', description: 'Calendário editorial', icon: 'ri-calendar-schedule-line', color: 'orange', href: '/calendar' }
          ],
          activities: [
            { user: 'Ana Costa', action: 'revisou matéria', target: 'Projeto Ambiental', time: '2 min atrás', type: 'approve' },
            { user: 'Maria Santos', action: 'submeteu matéria', target: 'Nova Creche', time: '15 min atrás', type: 'create' },
            { user: 'Ana Costa', action: 'definiu prazo', target: 'Release Carnaval', time: '30 min atrás', type: 'schedule' }
          ]
        };
      case 'social':
        return {
          user: { name: 'Pedro Silva', email: 'pedro@vilavelha.es.gov.br', role: 'Gerente Social Media' },
          stats: [
            { title: 'Posts Criados', value: '156', change: '+28%', icon: 'ri-chat-3-line', color: 'blue' },
            { title: 'Engajamento', value: '45.2k', change: '+22%', icon: 'ri-heart-line', color: 'pink' },
            { title: 'Posts Agendados', value: '24', change: '+8', icon: 'ri-calendar-schedule-line', color: 'orange' },
            { title: 'Alcance Total', value: '127k', change: '+18%', icon: 'ri-eye-line', color: 'purple' }
          ],
          quickActions: [
            { title: 'Novo Post', description: 'Criar publicação', icon: 'ri-add-box-line', color: 'blue', href: '/social' },
            { title: 'Agendar Posts', description: 'Programar conteúdo', icon: 'ri-calendar-schedule-line', color: 'green', href: '/social' },
            { title: 'Analytics', description: 'Métricas detalhadas', icon: 'ri-line-chart-line', color: 'purple', href: '/analytics' },
            { title: 'Banco de Arte', description: 'Artes para posts', icon: 'ri-image-2-line', color: 'orange', href: '/art-generator' }
          ],
          activities: [
            { user: 'Pedro Silva', action: 'publicou post', target: 'Instagram Stories', time: '8 min atrás', type: 'publish' },
            { user: 'Pedro Silva', action: 'agendou post', target: 'Facebook Evento', time: '22 min atrás', type: 'schedule' },
            { user: 'Usuário', action: 'alta interação', target: 'Post Vacinação', time: '35 min atrás', type: 'create' }
          ]
        };
      default:
        return {
          user: { name: 'Admin SEMCOM', email: 'admin@vilavelha.es.gov.br', role: 'Administrador' },
          stats: [
            { title: 'Matérias Publicadas', value: '142', change: '+23%', icon: 'ri-file-text-line', color: 'blue' },
            { title: 'Artes Criadas', value: '89', change: '+45%', icon: 'ri-image-2-line', color: 'purple' },
            { title: 'Engajamento Total', value: '12.4k', change: '+12%', icon: 'ri-heart-2-line', color: 'pink' },
            { title: 'Equipe Ativa', value: '25', change: '+2', icon: 'ri-user-smile-line', color: 'green' }
          ],
          quickActions: [
            { title: 'Nova Matéria', description: 'Criar matéria com IA', icon: 'ri-add-circle-line', color: 'blue', href: '/content' },
            { title: 'Gerar Arte', description: 'Designer IA avançado', icon: 'ri-magic-line', color: 'purple', href: '/art-generator' },
            { title: 'Upload Mídia', description: 'Adicionar fotos/vídeos', icon: 'ri-upload-cloud-line', color: 'green', href: '/media' },
            { title: 'Agendar Post', description: 'Programar publicação', icon: 'ri-calendar-schedule-line', color: 'orange', href: '/social' }
          ],
          activities: [
            { user: 'Maria Santos', action: 'publicou matéria', target: 'Nova Escola Municipal', time: '5 min atrás', type: 'publish' },
            { user: 'Carlos Lima', action: 'criou arte', target: 'Banner Vacinação', time: '12 min atrás', type: 'create' },
            { user: 'Ana Costa', action: 'aprovou conteúdo', target: 'Release Festival', time: '25 min atrás', type: 'approve' }
          ]
        };
    }
  };

  const dashboardData = getDashboardData();

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-2-line', href: '/admin' },
    { id: 'content', label: 'Gestão de Conteúdo', icon: 'ri-edit-2-line', href: '/content', badge: '12' },
    { id: 'art-generator', label: 'Gerador de Artes', icon: 'ri-palette-line', href: '/art-generator', badge: 'IA' },
    { id: 'video-generator', label: 'Gerador de Vídeos', icon: 'ri-video-line', href: '/video-generator', badge: 'NOVO' },
    { id: 'media', label: 'Banco de Mídia', icon: 'ri-folder-image-line', href: '/media', badge: '1.2k' },
    { id: 'users', label: 'Equipe', icon: 'ri-team-line', href: '/users', badge: '25' },
    { id: 'analytics', label: 'Analytics', icon: 'ri-line-chart-line', href: '/analytics' },
    { id: 'social', label: 'Redes Sociais', icon: 'ri-share-circle-line', href: '/social', badge: '8' },
    { id: 'calendar', label: 'Agenda', icon: 'ri-calendar-2-line', href: '/calendar' },
    { id: 'brand-kit', label: 'Kit da Marca', icon: 'ri-palette-line', href: '/brand-kit' },
    { id: 'settings', label: 'Configurações', icon: 'ri-settings-3-line', href: '/settings' }
  ];

  const performanceData = [
    { platform: 'Instagram', followers: '45.2k', engagement: '+12%', color: 'pink', icon: 'ri-instagram-line' },
    { platform: 'Facebook', followers: '38.7k', engagement: '+8%', color: 'blue', icon: 'ri-facebook-line' },
    { platform: 'Twitter', followers: '22.1k', engagement: '+15%', color: 'cyan', icon: 'ri-twitter-x-line' },
    { platform: 'YouTube', followers: '15.8k', engagement: '+22%', color: 'red', icon: 'ri-youtube-line' }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'publish': return { icon: 'ri-send-plane-line', color: 'text-green-600', bg: 'bg-green-100' };
      case 'create': return { icon: 'ri-palette-line', color: 'text-purple-600', bg: 'bg-purple-100' };
      case 'approve': return { icon: 'ri-check-circle-line', color: 'text-blue-600', bg: 'bg-blue-100' };
      case 'schedule': return { icon: 'ri-calendar-line', color: 'text-orange-600', bg: 'bg-orange-100' };
      case 'edit': return { icon: 'ri-edit-line', color: 'text-gray-600', bg: 'bg-gray-100' };
      default: return { icon: 'ri-information-line', color: 'text-gray-600', bg: 'bg-gray-100' };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative">
      {/* Background Image with Opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{
          backgroundImage: 'url(https://static.readdy.ai/image/df8cac4e7f634df43acfe72c95200b4a/523fd338a4c1084d3cbd9bc9bfd5e365.png)'
        }}
      ></div>

      {/* Header */}
      <header className="bg-blue-900/90 backdrop-blur-xl border-b border-blue-700/50 shadow-lg relative z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="w-12 h-12 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl p-2 shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                <img 
                  alt="Prefeitura de Vila Velha" 
                  className="w-full h-full object-contain" 
                  src="https://storagenopapercloud.blob.core.windows.net/public/temas/vila-velha/logo.png"
                />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">Dashboard SEMCOM</h1>
                <p className="text-blue-200 text-sm font-medium">Sistema de Comunicação Integrada</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              {/* Profile Selector */}
              <div className="relative">
                <select 
                  value={selectedProfile}
                  onChange={(e) => setSelectedProfile(e.target.value)}
                  className="pl-4 pr-10 py-2.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 text-sm font-medium cursor-pointer appearance-none"
                >
                  {profiles.map((profile) => (
                    <option key={profile.id} value={profile.id} className="text-gray-900">{profile.name}</option>
                  ))}
                </select>
                <i className="ri-arrow-down-s-line absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 pointer-events-none"></i>
              </div>

              {/* User Profile */}
              <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-white/10 transition-all duration-200 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                  {dashboardData.user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white text-sm">{dashboardData.user.name}</p>
                  <p className="text-xs text-blue-200">{dashboardData.user.role}</p>
                </div>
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
                  onClick={() => navigate(item.href)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left rounded-xl hover:bg-white/10 transition-all duration-200 cursor-pointer group"
                >
                  <div className="flex items-center space-x-3">
                    <i className={`${item.icon} text-blue-200 group-hover:text-white transition-colors`}></i>
                    <span className="font-medium text-blue-100 group-hover:text-white transition-colors">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-1 bg-white/20 text-white text-xs font-bold rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <main className="flex-1 p-8 overflow-auto">
          {/* Welcome Section */}
          <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-4xl font-bold mb-3">Olá, {dashboardData.user.name.split(' ')[0]}! 👋</h1>
                    <p className="text-blue-100 text-xl mb-6">Dashboard personalizado para {dashboardData.user.role}</p>
                    <div className="flex items-center space-x-6 text-blue-100">
                      <div className="flex items-center space-x-2">
                        <i className="ri-calendar-line"></i>
                        <span>{new Date().toLocaleDateString('pt-BR', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <i className="ri-time-line"></i>
                        <span>{new Date().toLocaleTimeString('pt-BR', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center mb-4 backdrop-blur-sm">
                      <i className="ri-government-line text-5xl text-white"></i>
                    </div>
                    <p className="text-blue-100 font-semibold">Vila Velha - ES</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {dashboardData.stats.map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg hover:bg-white/20 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br from-${stat.color}-400 to-${stat.color}-600 rounded-2xl flex items-center justify-center shadow-lg shadow-${stat.color}-500/25`}>
                    <i className={`${stat.icon} text-white text-2xl`}></i>
                  </div>
                  <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                    stat.change.includes('+') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-blue-200 mb-2">{stat.title}</h3>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            {/* Quick Actions */}
            <div className={`lg:col-span-1 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <i className="ri-rocket-line mr-3 text-blue-600"></i>
                  Ações Rápidas
                </h3>
                <div className="space-y-4">
                  {dashboardData.quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => navigate(action.href)}
                      className="w-full p-4 rounded-2xl border-2 border-gray-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-200 cursor-pointer text-left group"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 bg-gradient-to-br from-${action.color}-400 to-${action.color}-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-lg shadow-${action.color}-500/25`}>
                          <i className={`${action.icon} text-white text-xl`}></i>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{action.title}</h4>
                          <p className="text-sm text-gray-600">{action.description}</p>
                        </div>
                        <i className="ri-arrow-right-line text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-200"></i>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div className={`lg:col-span-2 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                    <i className="ri-pulse-line mr-3 text-green-600"></i>
                    Atividade Recente
                  </h3>
                  <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 rounded-xl hover:bg-blue-50 transition-all duration-200 cursor-pointer">
                    <i className="ri-refresh-line mr-2"></i>
                    Atualizar
                  </button>
                </div>
                
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {dashboardData.activities.map((activity, index) => {
                    const activityConfig = getActivityIcon(activity.type);
                    return (
                      <div key={index} className="flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50/80 transition-all duration-200 border border-gray-100/50">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-semibold shadow-lg shadow-blue-500/25">
                            {activity.user.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </div>
                          <div className={`w-8 h-8 ${activityConfig.bg} rounded-xl flex items-center justify-center`}>
                            <i className={`${activityConfig.icon} ${activityConfig.color} text-sm`}></i>
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-900">
                            <span className="font-semibold">{activity.user}</span>
                            <span className="text-gray-600 mx-2">{activity.action}</span>
                            <span className="font-semibold text-blue-600">{activity.target}</span>
                          </p>
                          <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Performance Overview */}
          <div className={`transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                  <i className="ri-bar-chart-2-line mr-3 text-purple-600"></i>
                  Performance das Redes Sociais
                </h3>
                <div className="flex items-center space-x-3">
                  <select 
                    value={selectedTimeRange}
                    onChange={(e) => setSelectedTimeRange(e.target.value)}
                    className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm pr-8"
                  >
                    <option value="7d">Últimos 7 dias</option>
                    <option value="30d">Últimos 30 dias</option>
                    <option value="90d">Últimos 3 meses</option>
                  </select>
                  <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 rounded-xl hover:bg-blue-50 transition-all duration-200 cursor-pointer">
                    <i className="ri-download-line mr-2"></i>
                    Exportar
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {performanceData.map((platform, index) => (
                  <div key={index} className="p-6 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/20 hover:bg-white/80 transition-all duration-300 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br from-${platform.color}-400 to-${platform.color}-600 rounded-2xl flex items-center justify-center shadow-lg shadow-${platform.color}-500/25`}>
                        <i className={`${platform.icon} text-white text-xl`}></i>
                      </div>
                      <span className="px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded-full">
                        {platform.engagement}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">{platform.platform}</h4>
                    <p className="text-2xl font-bold text-gray-900 mb-1">{platform.followers}</p>
                    <p className="text-sm text-gray-600">seguidores</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
