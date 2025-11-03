
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  const [userProfile, setUserProfile] = useState('jornalista');

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-line', href: '/admin' },
    { id: 'content', label: 'Gestão de Conteúdo', icon: 'ri-edit-2-line', href: '/content', badge: '12' },
    { id: 'art-generator', label: 'Gerador de Artes', icon: 'ri-palette-line', href: '/art-generator', badge: 'IA' },
    { id: 'video-generator', label: 'Gerador de Vídeos', icon: 'ri-video-line', href: '/video-generator', badge: 'NOVO' },
    { id: 'prompt-generator', label: 'Gerador de Prompts', icon: 'ri-brain-line', href: '/prompt-generator' },
    { id: 'media', label: 'Banco de Mídia', icon: 'ri-folder-image-line', href: '/media', badge: '1.2k' },
    { id: 'users', label: 'Equipe', icon: 'ri-team-line', href: '/users', badge: '25' },
    { id: 'analytics', label: 'Analytics', icon: 'ri-line-chart-line', href: '/analytics' },
    { id: 'social', label: 'Redes Sociais', icon: 'ri-share-circle-line', href: '/social', badge: '8' },
    { id: 'calendar', label: 'Agenda', icon: 'ri-calendar-2-line', href: '/calendar' },
    { id: 'brand-kit', label: 'Kit da Marca', icon: 'ri-palette-line', href: '/brand-kit' },
    { id: 'settings', label: 'Configurações', icon: 'ri-settings-3-line', href: '/settings' }
  ];

  // Estatísticas por perfil
  const getStatsForProfile = () => {
    switch(userProfile) {
      case 'jornalista':
        return [
          {
            title: 'Matérias Criadas',
            value: '45',
            growth: '+8 esta semana',
            icon: 'ri-file-text-line',
            color: 'blue',
            chart: 'up'
          },
          {
            title: 'Matérias Publicadas',
            value: '32',
            growth: '+5 esta semana',
            icon: 'ri-checkbox-circle-line',
            color: 'green',
            chart: 'up'
          },
          {
            title: 'Em Revisão',
            value: '8',
            growth: 'Aguardando aprovação',
            icon: 'ri-edit-line',
            color: 'orange',
            chart: 'neutral'
          },
          {
            title: 'Visualizações',
            value: '12.3K',
            growth: '+15.2% este mês',
            icon: 'ri-eye-line',
            color: 'purple',
            chart: 'up'
          }
        ];
      case 'fotografo':
        return [
          {
            title: 'Fotos Capturadas',
            value: '156',
            growth: '+24 esta semana',
            icon: 'ri-camera-line',
            color: 'blue',
            chart: 'up'
          },
          {
            title: 'Fotos Aprovadas',
            value: '134',
            growth: '+18 esta semana',
            icon: 'ri-checkbox-circle-line',
            color: 'green',
            chart: 'up'
          },
          {
            title: 'Em Edição',
            value: '12',
            growth: 'Processando',
            icon: 'ri-image-edit-line',
            color: 'orange',
            chart: 'neutral'
          },
          {
            title: 'Downloads',
            value: '2.8K',
            growth: '+22% este mês',
            icon: 'ri-download-line',
            color: 'purple',
            chart: 'up'
          }
        ];
      case 'videomaker':
        return [
          {
            title: 'Vídeos Criados',
            value: '28',
            growth: '+6 esta semana',
            icon: 'ri-video-line',
            color: 'red',
            chart: 'up'
          },
          {
            title: 'Horas de Conteúdo',
            value: '142',
            growth: '+12h esta semana',
            icon: 'ri-time-line',
            color: 'green',
            chart: 'up'
          },
          {
            title: 'Em Produção',
            value: '5',
            growth: 'Renderizando',
            icon: 'ri-clapperboard-line',
            color: 'orange',
            chart: 'neutral'
          },
          {
            title: 'Visualizações',
            value: '85K',
            growth: '+28% este mês',
            icon: 'ri-play-circle-line',
            color: 'purple',
            chart: 'up'
          }
        ];
      case 'social':
        return [
          {
            title: 'Posts Criados',
            value: '38',
            growth: '+6 esta semana',
            icon: 'ri-share-line',
            color: 'blue',
            chart: 'up'
          },
          {
            title: 'Engajamento',
            value: '8.5%',
            growth: '+1.2% este mês',
            icon: 'ri-heart-line',
            color: 'pink',
            chart: 'up'
          },
          {
            title: 'Agendados',
            value: '24',
            growth: 'Para esta semana',
            icon: 'ri-calendar-line',
            color: 'orange',
            chart: 'neutral'
          },
          {
            title: 'Alcance Total',
            value: '145K',
            growth: '+18% este mês',
            icon: 'ri-eye-line',
            color: 'purple',
            chart: 'up'
          }
        ];
      default:
        return [];
    }
  };

  const getQuickActionsForProfile = () => {
    switch(userProfile) {
      case 'jornalista':
        return [
          {
            title: 'Nova Matéria',
            description: 'Criar artigo',
            icon: 'ri-file-add-line',
            color: 'blue',
            href: '/content'
          },
          {
            title: 'Minhas Matérias',
            description: 'Ver meus artigos',
            icon: 'ri-file-list-line',
            color: 'green',
            href: '/content'
          },
          {
            title: 'Banco de Mídia',
            description: 'Buscar fotos',
            icon: 'ri-image-line',
            color: 'purple',
            href: '/media'
          },
          {
            title: 'Agenda',
            description: 'Eventos e pautas',
            icon: 'ri-calendar-line',
            color: 'indigo',
            href: '/calendar'
          }
        ];
      case 'fotografo':
        return [
          {
            title: 'Upload Fotos',
            description: 'Adicionar novas fotos',
            icon: 'ri-upload-cloud-line',
            color: 'blue',
            href: '/media'
          },
          {
            title: 'Editar Fotos',
            description: 'Processar imagens',
            icon: 'ri-image-edit-line',
            color: 'green',
            href: '/media'
          },
          {
            title: 'Galeria',
            description: 'Minhas fotografias',
            icon: 'ri-gallery-line',
            color: 'purple',
            href: '/media'
          },
          {
            title: 'Agenda Shoots',
            description: 'Eventos para cobrir',
            icon: 'ri-camera-2-line',
            color: 'indigo',
            href: '/calendar'
          }
        ];
      case 'videomaker':
        return [
          {
            title: 'Novo Vídeo',
            description: 'Criar com IA',
            icon: 'ri-video-add-line',
            color: 'red',
            href: '/video-generator'
          },
          {
            title: 'Meus Vídeos',
            description: 'Biblioteca pessoal',
            icon: 'ri-play-list-line',
            color: 'green',
            href: '/media'
          },
          {
            title: 'Templates',
            description: 'Modelos prontos',
            icon: 'ri-layout-line',
            color: 'purple',
            href: '/video-generator'
          },
          {
            title: 'Analytics',
            description: 'Performance videos',
            icon: 'ri-bar-chart-line',
            color: 'indigo',
            href: '/analytics'
          }
        ];
      case 'social':
        return [
          {
            title: 'Novo Post',
            description: 'Criar publicação',
            icon: 'ri-add-circle-line',
            color: 'blue',
            href: '/social'
          },
          {
            title: 'Agendar Posts',
            description: 'Programar publicações',
            icon: 'ri-calendar-schedule-line',
            color: 'green',
            href: '/social'
          },
          {
            title: 'Analytics',
            description: 'Métricas de engajamento',
            icon: 'ri-line-chart-line',
            color: 'purple',
            href: '/analytics'
          },
          {
            title: 'Feed Social',
            description: 'Todas as redes',
            icon: 'ri-share-circle-line',
            color: 'pink',
            href: '/social'
          }
        ];
      default:
        return [];
    }
  };

  const getRecentActivityForProfile = () => {
    switch(userProfile) {
      case 'jornalista':
        return [
          {
            id: 1,
            type: 'content',
            title: 'Matéria sobre educação aprovada',
            description: 'Nova escola no Centro - Vila Velha',
            time: '10 min atrás',
            user: 'Editor Chefe',
            status: 'approved'
          },
          {
            id: 2,
            type: 'edit',
            title: 'Revisão solicitada',
            description: 'Campanha de vacinação - ajustes necessários',
            time: '25 min atrás',
            user: 'Editor Ana',
            status: 'pending'
          },
          {
            id: 3,
            type: 'publish',
            title: 'Matéria publicada',
            description: 'Festival de Inverno 2024',
            time: '1h atrás',
            user: 'Sistema',
            status: 'published'
          }
        ];
      case 'fotografo':
        return [
          {
            id: 1,
            type: 'upload',
            title: '24 fotos enviadas',
            description: 'Inauguração escola Centro',
            time: '15 min atrás',
            user: 'Você',
            status: 'completed'
          },
          {
            id: 2,
            type: 'approval',
            title: 'Fotos aprovadas',
            description: '18 imagens da vacinação',
            time: '30 min atrás',
            user: 'Editor de Mídia',
            status: 'approved'
          },
          {
            id: 3,
            type: 'request',
            title: 'Nova solicitação',
            description: 'Cobertura obras ciclovia',
            time: '2h atrás',
            user: 'Jornalista Maria',
            status: 'pending'
          }
        ];
      case 'videomaker':
        return [
          {
            id: 1,
            type: 'video',
            title: 'Vídeo institucional finalizado',
            description: 'Campanha vacinação infantil',
            time: '30 min atrás',
            user: 'Você',
            status: 'completed'
          },
          {
            id: 2,
            type: 'render',
            title: 'Renderização concluída',
            description: 'Stories para Instagram - 5 vídeos',
            time: '1h atrás',
            user: 'Sistema',
            status: 'success'
          },
          {
            id: 3,
            type: 'edit',
            title: 'Edição em andamento',
            description: 'Documentário obras do centro',
            time: '2h atrás',
            user: 'Você',
            status: 'working'
          }
        ];
      case 'social':
        return [
          {
            id: 1,
            type: 'post',
            title: 'Post publicado no Instagram',
            description: 'Inauguração escola - 342 curtidas',
            time: '30 min atrás',
            user: 'Você',
            status: 'published'
          },
          {
            id: 2,
            type: 'schedule',
            title: 'Post agendado',
            description: 'Campanha vacinação - amanhã 9h',
            time: '45 min atrás',
            user: 'Você',
            status: 'scheduled'
          },
          {
            id: 3,
            type: 'engagement',
            title: 'Alta interação',
            description: 'Festival de Inverno - 567 curtidas',
            time: '2h atrás',
            user: 'Instagram',
            status: 'success'
          }
        ];
      default:
        return [];
    }
  };

  const getUserInfo = () => {
    switch(userProfile) {
      case 'jornalista':
        return {
          name: 'Maria Santos',
          role: 'Jornalista SEMCOM',
          avatar: 'MS',
          department: 'Redação'
        };
      case 'fotografo':
        return {
          name: 'Carlos Lima',
          role: 'Fotógrafo SEMCOM',
          avatar: 'CL',
          department: 'Mídia Visual'
        };
      case 'videomaker':
        return {
          name: 'Roberto Silva',
          role: 'Video Maker SEMCOM',
          avatar: 'RS',
          department: 'Produção Audiovisual'
        };
      case 'social':
        return {
          name: 'Pedro Silva',
          role: 'Gerente Social Media',
          avatar: 'PS',
          department: 'Marketing Digital'
        };
      default:
        return {
          name: 'Usuário SEMCOM',
          role: 'Comunicação',
          avatar: 'US',
          department: 'SEMCOM'
        };
    }
  };

  const mainStats = getStatsForProfile();
  const quickActions = getQuickActionsForProfile();
  const recentActivity = getRecentActivityForProfile();
  const userInfo = getUserInfo();

  const teamMembers = [
    { name: 'Maria Santos', role: 'Jornalista', avatar: 'MS', status: 'online', activity: '2 min' },
    { name: 'Carlos Lima', role: 'Fotógrafo', avatar: 'CL', status: 'online', activity: '5 min' },
    { name: 'Roberto Silva', role: 'Video Maker', avatar: 'RS', status: 'busy', activity: '8 min' },
    { name: 'Pedro Silva', role: 'Social Media', avatar: 'PS', status: 'online', activity: '3 min' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-2 shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                <img 
                  alt="Prefeitura de Vila Velha" 
                  className="w-full h-full object-contain brightness-0 invert" 
                  src="https://vagaescolar.vilavelha.es.gov.br/assets/logo-93ce299a.svg"
                />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 text-sm font-medium">Vila Velha - ES</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Profile Selector */}
              <div className="relative">
                <select
                  value={userProfile}
                  onChange={(e) => setUserProfile(e.target.value)}
                  className="pl-4 pr-10 py-2.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm font-medium cursor-pointer appearance-none"
                >
                  <option value="jornalista">Jornalista</option>
                  <option value="fotografo">Fotógrafo</option>
                  <option value="videomaker">Video Maker</option>
                  <option value="social">Gerente Social Media</option>
                </select>
                <i className="ri-arrow-down-s-line absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
              </div>

              {/* Profile */}
              <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-100/80 transition-all duration-200 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                  {userInfo.avatar}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 text-sm">{userInfo.name}</p>
                  <p className="text-xs text-gray-600">{userInfo.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 min-h-screen">
          <div className="p-6">
            <nav className="space-y-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.href)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left rounded-xl hover:bg-blue-50/80 transition-all duration-200 cursor-pointer group"
                >
                  <div className="flex items-center space-x-3">
                    <i className={`${item.icon} text-gray-600 group-hover:text-blue-600 transition-colors`}></i>
                    <span className="font-medium text-gray-700 group-hover:text-blue-700 transition-colors">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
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
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-2">Bem-vindo, {userInfo.name}!</h2>
                <p className="text-blue-100 text-lg mb-2">{userInfo.department} • SEMCOM</p>
                <p className="text-blue-200 mb-6">
                  {new Date().toLocaleDateString('pt-BR', { 
                    weekday: 'long', 
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <i className="ri-time-line"></i>
                    <span className="text-sm">{new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className="ri-team-line"></i>
                    <span className="text-sm">4 membros online</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className="ri-wifi-line"></i>
                    <span className="text-sm">Sistema operacional</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Stats */}
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {mainStats.map((stat, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br from-${stat.color}-400 to-${stat.color}-600 rounded-2xl flex items-center justify-center shadow-lg shadow-${stat.color}-500/25`}>
                    <i className={`${stat.icon} text-white text-2xl`}></i>
                  </div>
                  <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                    stat.chart === 'up' ? 'bg-green-100 text-green-700' : stat.chart === 'neutral' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    <i className={`${stat.chart === 'up' ? 'ri-arrow-up-line' : stat.chart === 'neutral' ? 'ri-subtract-line' : 'ri-arrow-down-line'} mr-1`}></i>
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">{stat.title}</h3>
                <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                <p className="text-gray-500 text-sm">{stat.growth}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Quick Actions & Recent Activity */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Actions */}
              <div className={`transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Ações Rápidas</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => navigate(action.href)}
                      className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer text-center group"
                    >
                      <div className={`w-14 h-14 bg-gradient-to-br from-${action.color}-400 to-${action.color}-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <i className={`${action.icon} text-white text-2xl`}></i>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-1">{action.title}</h4>
                      <p className="text-gray-600 text-sm">{action.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className={`transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Atividade Recente</h3>
                <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-lg">
                  {recentActivity.map((activity, index) => (
                    <div key={activity.id} className={`p-6 ${index !== recentActivity.length - 1 ? 'border-b border-gray-200/50' : ''} hover:bg-gray-50/50 transition-colors duration-200`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            activity.type === 'content' || activity.type === 'video' ? 'bg-blue-500/20 text-blue-600' :
                            activity.type === 'upload' || activity.type === 'edit' ? 'bg-purple-500/20 text-purple-600' :
                            activity.type === 'post' || activity.type === 'publish' ? 'bg-pink-500/20 text-pink-600' :
                            activity.type === 'approval' || activity.type === 'approved' ? 'bg-green-500/20 text-green-600' :
                            'bg-orange-500/20 text-orange-600'
                          }`}>
                            <i className={`${
                              activity.type === 'content' || activity.type === 'video' ? 'ri-file-text-line' :
                              activity.type === 'upload' ? 'ri-upload-line' :
                              activity.type === 'edit' ? 'ri-edit-line' :
                              activity.type === 'post' || activity.type === 'publish' ? 'ri-share-line' :
                              activity.type === 'approval' || activity.type === 'approved' ? 'ri-check-line' :
                              activity.type === 'render' ? 'ri-video-line' :
                              activity.type === 'schedule' || activity.type === 'scheduled' ? 'ri-calendar-line' :
                              activity.type === 'engagement' || activity.type === 'success' ? 'ri-heart-line' :
                              activity.type === 'request' ? 'ri-mail-line' :
                              'ri-information-line'
                            } text-lg`}></i>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{activity.title}</h4>
                            <p className="text-gray-600 text-sm">{activity.description}</p>
                            <p className="text-gray-500 text-xs mt-1">{activity.user} • {activity.time}</p>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          activity.status === 'published' || activity.status === 'completed' || activity.status === 'approved' || activity.status === 'success' ? 'bg-emerald-100 text-emerald-700' :
                          activity.status === 'scheduled' || activity.status === 'working' ? 'bg-blue-100 text-blue-700' :
                          activity.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {activity.status === 'published' ? 'Publicado' :
                           activity.status === 'completed' ? 'Concluído' :
                           activity.status === 'approved' ? 'Aprovado' :
                           activity.status === 'scheduled' ? 'Agendado' :
                           activity.status === 'pending' ? 'Pendente' :
                           activity.status === 'success' ? 'Sucesso' :
                           activity.status === 'working' ? 'Trabalhando' :
                           'Status'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Team Status */}
              <div className={`transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Equipe Online</h3>
                <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg">
                  <div className="space-y-4">
                    {teamMembers.map((member, index) => (
                      <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50/50 rounded-xl transition-colors duration-200">
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg">
                              {member.avatar}
                            </div>
                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                              member.status === 'online' ? 'bg-emerald-500' :
                              member.status === 'busy' ? 'bg-orange-500' :
                              'bg-gray-400'
                            }`}></div>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{member.name}</p>
                            <p className="text-gray-600 text-xs">{member.role}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">{member.activity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => navigate('/users')}
                    className="w-full mt-4 py-2 text-gray-600 hover:text-blue-600 font-medium text-sm transition-colors duration-200 cursor-pointer"
                  >
                    Ver toda a equipe
                  </button>
                </div>
              </div>

              {/* Quick Links */}
              <div className={`bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Acesso Rápido</h3>
                <div className="space-y-3">
                  {[
                    { title: 'Gestão de Conteúdo', icon: 'ri-file-text-line', href: '/content', color: 'blue' },
                    { title: 'Banco de Mídia', icon: 'ri-folder-image-line', href: '/media', color: 'emerald' },
                    { title: 'Redes Sociais', icon: 'ri-share-circle-line', href: '/social', color: 'pink' },
                    { title: 'Analytics', icon: 'ri-line-chart-line', href: '/analytics', color: 'indigo' },
                    { title: 'Configurações', icon: 'ri-settings-3-line', href: '/settings', color: 'gray' }
                  ].map((link, index) => (
                    <button
                      key={index}
                      onClick={() => navigate(link.href)}
                      className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50/50 rounded-xl transition-all duration-200 cursor-pointer group"
                    >
                      <div className={`w-8 h-8 bg-${link.color}-100 rounded-lg flex items-center justify-center`}>
                        <i className={`${link.icon} text-${link.color}-600 text-sm`}></i>
                      </div>
                      <span className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors">{link.title}</span>
                      <i className="ri-arrow-right-line text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-200 ml-auto"></i>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
