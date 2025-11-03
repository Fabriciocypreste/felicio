
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import Badge from '../../components/base/Badge';

const SocialMedia = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedTab, setSelectedTab] = useState('feed');
  const [showPostModal, setShowPostModal] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const user = {
    name: 'Gerente Social Media',
    email: 'social@vilavelha.es.gov.br',
    role: 'Social Media Manager'
  };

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

  const socialAccounts = [
    {
      platform: 'Instagram',
      handle: '@prefvilavelha',
      followers: '45.2K',
      engagement: '8.5%',
      icon: 'ri-instagram-line',
      color: 'pink',
      status: 'active'
    },
    {
      platform: 'Facebook',
      handle: '@prefvilavelha',
      followers: '38.7K',
      engagement: '6.2%',
      icon: 'ri-facebook-line',
      color: 'blue',
      status: 'active'
    },
    {
      platform: 'Twitter',
      handle: '@prefvilavelha',
      followers: '22.1K',
      engagement: '12.3%',
      icon: 'ri-twitter-x-line',
      color: 'gray',
      status: 'active'
    },
    {
      platform: 'YouTube',
      handle: '@prefvilavelha',
      followers: '15.8K',
      engagement: '15.7%',
      icon: 'ri-youtube-line',
      color: 'red',
      status: 'active'
    }
  ];

  const feedPosts = [
    {
      id: 1,
      platform: 'Instagram',
      icon: 'ri-instagram-line',
      color: 'pink',
      content: '🏫✨ Inauguramos mais uma escola municipal em Vila Velha! Educação de qualidade para nossas crianças. #VilaVelha #VemPraVilaVelha #EducaçãoVV #VilaVelhaES',
      image: 'https://readdy.ai/api/search-image?query=modern%20municipal%20school%20building%20inauguration%20ceremony%20with%20students%20and%20officials%20in%20Brazil%20clean%20professional%20photography%20Vila%20Velha%20ES%20bright%20daylight&width=600&height=400&seq=school1&orientation=landscape',
      likes: 1847,
      comments: 156,
      shares: 89,
      time: '2h atrás',
      status: 'published'
    },
    {
      id: 2,
      platform: 'Facebook',
      icon: 'ri-facebook-line',
      color: 'blue',
      content: '💉👥 Campanha de vacinação contra gripe para idosos já começou! Confira os pontos de vacinação em toda cidade. Cuidar da saúde é prioridade! #VilaVelhaDeTodos #PrefiroVilaVelha #SaúdeVV #VilaVelhaES',
      image: 'https://readdy.ai/api/search-image?query=elderly%20vaccination%20campaign%20municipal%20health%20center%20professional%20healthcare%20workers%20Brazil%20government%20service%20Vila%20Velha%20bright%20medical%20environment&width=600&height=400&seq=vacc1&orientation=landscape',
      likes: 892,
      comments: 67,
      shares: 234,
      time: '4h atrás',
      status: 'published'
    },
    {
      id: 3,
      platform: 'Twitter',
      icon: 'ri-twitter-x-line',
      color: 'gray',
      content: '🚧🚴‍♂️ Obra da ciclovia da Praia da Costa 70% concluída! Em breve mais segurança e mobilidade sustentável para todos. #VemPraVilaVelha #MobilidadeVV #VilaVelha #VilaVelhaES #Sustentabilidade',
      image: 'https://readdy.ai/api/search-image?query=bicycle%20lane%20construction%20coastal%20area%20Vila%20Velha%20Brazil%20infrastructure%20project%20urban%20development%20beach%20side&width=600&height=400&seq=bike1&orientation=landscape',
      likes: 445,
      comments: 89,
      shares: 167,
      time: '6h atrás',
      status: 'published'
    },
    {
      id: 4,
      platform: 'YouTube',
      icon: 'ri-youtube-line',
      color: 'red',
      content: '🌱📹 NOVO VÍDEO: Projetos Ambientais de Vila Velha - Sustentabilidade em Ação! Conheça nossas iniciativas verdes. #VilaVelhaDeTodos #MeioAmbienteVV #PrefiroVilaVelha #VilaVelhaES',
      image: 'https://readdy.ai/api/search-image?query=environmental%20sustainability%20project%20municipal%20government%20green%20initiatives%20Vila%20Velha%20Brazil%20nature%20conservation%20coastal%20city%20clean%20environment&width=600&height=400&seq=env1&orientation=landscape',
      likes: 1234,
      comments: 234,
      shares: 456,
      time: '1 dia atrás',
      status: 'published'
    },
    {
      id: 5,
      platform: 'Instagram',
      icon: 'ri-instagram-line',
      color: 'pink',
      content: '🎉❄️ Festival de Inverno 2024 foi INCRÍVEL! Mais de 15 mil pessoas na Praça da Ciência curtindo nossos artistas! Obrigado Vila Velha! ❤️ #VilaVelha #VemPraVilaVelha #FestivalVV #VilaVelhaES #Cultura',
      image: 'https://readdy.ai/api/search-image?query=winter%20festival%20concert%20plaza%20crowd%20people%20enjoying%20music%20Vila%20Velha%20Brazil%20cultural%20event%20night%20lights%20stage%20performance%20thousands%20of%20people&width=600&height=400&seq=fest1&orientation=landscape',
      likes: 3247,
      comments: 398,
      shares: 567,
      time: '2 dias atrás',
      status: 'published'
    },
    {
      id: 6,
      platform: 'Facebook',
      icon: 'ri-facebook-line',
      color: 'blue',
      content: '🤝💙 ATENÇÃO! Cadastro para auxílio emergencial municipal aberto até sexta-feira. Procure nossa Secretaria de Assistência Social. Estamos aqui para ajudar! #VilaVelhaDeTodos #PrefiroVilaVelha #AssistênciaSocial #VilaVelhaES',
      image: 'https://readdy.ai/api/search-image?query=social%20assistance%20municipal%20office%20government%20service%20desk%20people%20being%20helped%20Vila%20Velha%20Brazil%20administrative%20building%20welcoming%20environment&width=600&height=400&seq=assist1&orientation=landscape',
      likes: 1567,
      comments: 189,
      shares: 789,
      time: '3 dias atrás',
      status: 'published'
    },
    {
      id: 7,
      platform: 'Instagram',
      icon: 'ri-instagram-line',
      color: 'pink',
      content: '🏖️☀️ Praia da Costa cada vez mais bonita e cuidada! Nossos agentes ambientais trabalham para manter nosso litoral limpo e preservado. #VilaVelha #VemPraVilaVelha #PraiaDaCosta #VilaVelhaES #MeioAmbiente',
      image: 'https://readdy.ai/api/search-image?query=beautiful%20clean%20beach%20Praia%20da%20Costa%20Vila%20Velha%20Brazil%20environmental%20agents%20cleaning%20coastal%20area%20pristine%20sand%20blue%20ocean&width=600&height=400&seq=beach1&orientation=landscape',
      likes: 2156,
      comments: 145,
      shares: 298,
      time: '4 dias atrás',
      status: 'published'
    },
    {
      id: 8,
      platform: 'Twitter',
      icon: 'ri-twitter-x-line',
      color: 'gray',
      content: '🚌⚡ NOVIDADE! Nova linha de ônibus conectando Centro e Itaparica será inaugurada segunda-feira. Mais mobilidade urbana para todos! #VilaVelhaDeTodos #TransportePúblico #VemPraVilaVelha #VilaVelhaES',
      image: 'https://readdy.ai/api/search-image?query=modern%20public%20bus%20Vila%20Velha%20Brazil%20urban%20transportation%20new%20bus%20line%20connecting%20neighborhoods%20city%20center%20clean%20modern%20vehicle&width=600&height=400&seq=bus1&orientation=landscape',
      likes: 678,
      comments: 45,
      shares: 234,
      time: '5 dias atrás',
      status: 'published'
    },
    {
      id: 9,
      platform: 'YouTube',
      icon: 'ri-youtube-line',
      color: 'red',
      content: '🏛️📚 Biblioteca Municipal recebe nova reforma e modernização! Espaço de conhecimento renovado para nossa comunidade estudar e aprender. #PrefiroVilaVelha #EducaçãoVV #BibliotecaVV #VilaVelhaES',
      image: 'https://readdy.ai/api/search-image?query=modern%20renovated%20municipal%20library%20Vila%20Velha%20Brazil%20educational%20facility%20books%20reading%20area%20students%20learning%20space%20contemporary%20design&width=600&height=400&seq=library1&orientation=landscape',
      likes: 987,
      comments: 156,
      shares: 234,
      time: '6 dias atrás',
      status: 'published'
    },
    {
      id: 10,
      platform: 'Facebook',
      icon: 'ri-facebook-line',
      color: 'blue',
      content: '🌳🌿 Plantio de 500 mudas nativas no Parque da Cidade! Mais verde, mais vida, mais qualidade para Vila Velha. Juntos fazemos a diferença! #VilaVelha #VilaVelhaDeTodos #MeioAmbiente #VemPraVilaVelha #VilaVelhaES',
      image: 'https://readdy.ai/api/search-image?query=tree%20planting%20initiative%20municipal%20park%20Vila%20Velha%20Brazil%20environmental%20action%20native%20plants%20volunteers%20community%20green%20space%20urban%20forest&width=600&height=400&seq=trees1&orientation=landscape',
      likes: 1789,
      comments: 234,
      shares: 445,
      time: '1 semana atrás',
      status: 'published'
    },
    {
      id: 11,
      platform: 'Instagram',
      icon: 'ri-instagram-line',
      color: 'pink',
      content: '👨‍⚕️👩‍⚕️ UPA 24h da Glória com novos equipamentos médicos! Saúde de qualidade e atendimento humanizado para todos os vila-velhenses. #VilaVelhaDeTodos #SaúdeVV #PrefiroVilaVelha #VilaVelhaES #UPA',
      image: 'https://readdy.ai/api/search-image?query=modern%20medical%20emergency%20unit%20UPA%20Vila%20Velha%20Brazil%20healthcare%20facility%20new%20medical%20equipment%20doctors%20nurses%20quality%20healthcare%20service&width=600&height=400&seq=upa1&orientation=landscape',
      likes: 1456,
      comments: 198,
      shares: 267,
      time: '1 semana atrás',
      status: 'published'
    },
    {
      id: 12,
      platform: 'Twitter',
      icon: 'ri-twitter-x-line',
      color: 'gray',
      content: '🎓💻 Inscrições abertas para curso gratuito de informática básica! 200 vagas disponíveis. Capacitação profissional para todos! #VilaVelha #EducaçãoProfissional #VemPraVilaVelha #VilaVelhaES #Capacitação',
      image: 'https://readdy.ai/api/search-image?query=computer%20training%20center%20Vila%20Velha%20Brazil%20professional%20education%20free%20courses%20adults%20learning%20technology%20municipal%20facility%20modern%20computers&width=600&height=400&seq=computer1&orientation=landscape',
      likes: 567,
      comments: 78,
      shares: 189,
      time: '1 semana atrás',
      status: 'published'
    }
  ];

  const scheduledPosts = [
    {
      id: 1,
      platform: 'Instagram',
      icon: 'ri-instagram-line',
      color: 'pink',
      content: '💻📚 Amanhã começam as inscrições para o curso gratuito de programação para jovens! Tecnologia e futuro em Vila Velha. #VilaVelha #VemPraVilaVelha #TecnologiaVV #VilaVelhaES #Juventude',
      scheduledFor: 'Amanhã, 09:00',
      status: 'scheduled'
    },
    {
      id: 2,
      platform: 'Facebook',
      icon: 'ri-facebook-line',
      color: 'blue',
      content: '🏖️🧹 MUTIRÃO DE LIMPEZA na Praia da Costa neste sábado às 8h! Vamos juntos cuidar do nosso litoral. Participe! #VilaVelhaDeTodos #PraiaDaCosta #MeioAmbiente #VemPraVilaVelha #VilaVelhaES',
      scheduledFor: 'Sexta, 18:00',
      status: 'scheduled'
    },
    {
      id: 3,
      platform: 'Twitter',
      icon: 'ri-twitter-x-line',
      color: 'gray',
      content: '🚌🆕 Segunda-feira é o grande dia! Nova linha de ônibus Centro-Itaparica entra em operação. Mais conectividade para Vila Velha! #PrefiroVilaVelha #TransportePúblico #VilaVelhaES #MobilidadeUrbana',
      scheduledFor: 'Domingo, 20:00',
      status: 'scheduled'
    },
    {
      id: 4,
      platform: 'YouTube',
      icon: 'ri-youtube-line',
      color: 'red',
      content: '🎥🏛️ Em breve: Documentário sobre a história de Vila Velha! Conheça as raízes da nossa querida cidade. #VilaVelha #HistóriaVV #VilaVelhaDeTodos #CulturaVV #VilaVelhaES',
      scheduledFor: 'Segunda, 15:00',
      status: 'scheduled'
    },
    {
      id: 5,
      platform: 'Instagram',
      icon: 'ri-instagram-line',
      color: 'pink',
      content: '🏃‍♀️🏃‍♂️ Corrida da Penha 2024 se aproxima! Inscrições abertas. Esporte, saúde e tradição em Vila Velha! #VilaVelha #CorridaDaPenha #EsporteVV #VemPraVilaVelha #VilaVelhaES',
      scheduledFor: 'Terça, 12:00',
      status: 'scheduled'
    },
    {
      id: 6,
      platform: 'Facebook',
      icon: 'ri-facebook-line',
      color: 'blue',
      content: '🎨🖌️ Oficinas de arte para crianças começam na próxima semana nos Centros Comunitários! Cultura e criatividade para nossos pequenos. #VilaVelhaDeTodos #CulturaVV #Crianças #PrefiroVilaVelha #VilaVelhaES',
      scheduledFor: 'Quarta, 10:00',
      status: 'scheduled'
    }
  ];

  const stats = [
    { title: 'Posts Publicados Hoje', value: '8', icon: 'ri-send-plane-line', color: 'blue' },
    { title: 'Engajamento Médio', value: '8.7%', icon: 'ri-heart-line', color: 'pink' },
    { title: 'Alcance Total', value: '127K', icon: 'ri-eye-line', color: 'purple' },
    { title: 'Novos Seguidores', value: '+89', icon: 'ri-user-add-line', color: 'green' }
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
                <h1 className="text-2xl font-bold text-gray-900">Redes Sociais</h1>
                <p className="text-gray-600 text-sm font-medium">Gestão de Mídias Sociais</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button 
                variant="primary" 
                onClick={() => setShowPostModal(true)}
                className="bg-pink-600 hover:bg-pink-700"
              >
                <i className="ri-add-line mr-2"></i>
                Novo Post
              </Button>
              
              <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-100/80 transition-all duration-200 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                  SM
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 text-sm">{user.name}</p>
                  <p className="text-xs text-gray-600">{user.role}</p>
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
                  className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-xl transition-all duration-200 cursor-pointer group ${
                    item.id === 'social' ? 'bg-pink-50 border-2 border-pink-200' : 'hover:bg-blue-50/80'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <i className={`${item.icon} ${item.id === 'social' ? 'text-pink-600' : 'text-gray-600 group-hover:text-blue-600'} transition-colors`}></i>
                    <span className={`font-medium ${item.id === 'social' ? 'text-pink-700' : 'text-gray-700 group-hover:text-blue-700'} transition-colors`}>{item.label}</span>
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
          {/* Hero Section */}
          <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-sm">
                        <i className="ri-share-circle-line text-3xl text-white"></i>
                      </div>
                      <div>
                        <h1 className="text-4xl font-bold mb-2">Central de Redes Sociais</h1>
                        <p className="text-pink-100 text-xl">Gerencie todas as contas da Prefeitura</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-6 mt-8">
                      {socialAccounts.map((account, index) => (
                        <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                          <i className={`${account.icon} text-2xl text-white mb-2 block`}></i>
                          <div className="text-lg font-bold text-white">{account.followers}</div>
                          <div className="text-pink-200 text-sm">{account.platform}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br from-${stat.color}-400 to-${stat.color}-600 rounded-2xl flex items-center justify-center shadow-lg shadow-${stat.color}-500/25`}>
                    <i className={`${stat.icon} text-white text-2xl`}></i>
                  </div>
                </div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">{stat.title}</h3>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Social Media Accounts */}
          <div className={`mb-8 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contas Conectadas</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {socialAccounts.map((account, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br from-${account.color}-400 to-${account.color}-600 rounded-2xl flex items-center justify-center shadow-lg`}>
                      <i className={`${account.icon} text-white text-xl`}></i>
                    </div>
                    <div className={`px-2 py-1 text-xs font-bold rounded-full ${
                      account.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {account.status === 'active' ? 'Ativo' : 'Inativo'}
                    </div>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{account.platform}</h4>
                  <p className="text-gray-600 text-sm mb-3">{account.handle}</p>
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="text-gray-500">Seguidores:</span>
                      <span className="font-semibold text-gray-900 ml-1">{account.followers}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Eng:</span>
                      <span className="font-semibold text-green-600 ml-1">{account.engagement}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tab Navigation */}
          <div className={`mb-6 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex space-x-1 bg-white/60 backdrop-blur-sm rounded-2xl p-2 w-fit">
              <button
                onClick={() => setSelectedTab('feed')}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 cursor-pointer ${
                  selectedTab === 'feed'
                    ? 'bg-white text-gray-900 shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <i className="ri-rss-line mr-2"></i>
                Feed Unificado
              </button>
              <button
                onClick={() => setSelectedTab('scheduled')}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 cursor-pointer ${
                  selectedTab === 'scheduled'
                    ? 'bg-white text-gray-900 shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <i className="ri-calendar-schedule-line mr-2"></i>
                Posts Agendados
              </button>
              <button
                onClick={() => setSelectedTab('analytics')}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 cursor-pointer ${
                  selectedTab === 'analytics'
                    ? 'bg-white text-gray-900 shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <i className="ri-bar-chart-line mr-2"></i>
                Analytics
              </button>
            </div>
          </div>

          {/* Content Based on Selected Tab */}
          {selectedTab === 'feed' && (
            <div className={`transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Feed Unificado das Redes Sociais</h3>
              <div className="space-y-6">
                {feedPosts.map((post) => (
                  <div key={post.id} className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-br from-${post.color}-400 to-${post.color}-600 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                        <i className={`${post.icon} text-white text-xl`}></i>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <span className="font-semibold text-gray-900">{post.platform}</span>
                            <span className="text-gray-500 text-sm">•</span>
                            <span className="text-gray-500 text-sm">{post.time}</span>
                          </div>
                          <Badge variant="success" size="sm">
                            <i className="ri-check-line mr-1"></i>
                            Publicado
                          </Badge>
                        </div>
                        
                        <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>
                        
                        {post.image && (
                          <img 
                            src={post.image} 
                            alt="Post content"
                            className="w-full h-64 object-cover rounded-xl mb-4"
                          />
                        )}
                        
                        <div className="flex items-center space-x-6 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <i className="ri-heart-line text-red-500"></i>
                            <span>{post.likes}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <i className="ri-chat-3-line text-blue-500"></i>
                            <span>{post.comments}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <i className="ri-share-line text-green-500"></i>
                            <span>{post.shares}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'scheduled' && (
            <div className={`transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Posts Agendados</h3>
                <Button variant="secondary" onClick={() => setShowPostModal(true)}>
                  <i className="ri-calendar-schedule-line mr-2"></i>
                  Agendar Novo Post
                </Button>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {scheduledPosts.map((post) => (
                  <div key={post.id} className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-10 h-10 bg-gradient-to-br from-${post.color}-400 to-${post.color}-600 rounded-2xl flex items-center justify-center shadow-lg`}>
                        <i className={`${post.icon} text-white`}></i>
                      </div>
                      <Badge variant="warning" size="sm">
                        <i className="ri-time-line mr-1"></i>
                        Agendado
                      </Badge>
                    </div>
                    
                    <h4 className="font-semibold text-gray-900 mb-2">{post.platform}</h4>
                    <p className="text-gray-700 text-sm mb-4 leading-relaxed">{post.content}</p>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-500">
                        <i className="ri-calendar-line mr-1"></i>
                        {post.scheduledFor}
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors cursor-pointer">
                          <i className="ri-edit-line"></i>
                        </button>
                        <button className="p-1 text-gray-400 hover:text-red-600 transition-colors cursor-pointer">
                          <i className="ri-delete-bin-line"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'analytics' && (
            <div className={`transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Analytics das Redes Sociais</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card variant="elevated" className="p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4">Crescimento de Seguidores</h4>
                  <div className="space-y-4">
                    {socialAccounts.map((account, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 bg-gradient-to-br from-${account.color}-400 to-${account.color}-600 rounded-lg flex items-center justify-center`}>
                            <i className={`${account.icon} text-white text-sm`}></i>
                          </div>
                          <span className="font-medium text-gray-900">{account.platform}</span>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-gray-900">{account.followers}</div>
                          <div className="text-xs text-green-600">+{Math.floor(Math.random() * 50 + 10)} hoje</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card variant="elevated" className="p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4">Engajamento por Plataforma</h4>
                  <div className="space-y-4">
                    {socialAccounts.map((account, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">{account.platform}</span>
                          <span className="text-sm font-semibold text-gray-900">{account.engagement}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`bg-gradient-to-r from-${account.color}-400 to-${account.color}-600 h-2 rounded-full`}
                            style={{ width: `${parseFloat(account.engagement)}0%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <Card variant="elevated" className="p-6">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Melhores Horários para Postar</h4>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-xl">
                    <div className="font-bold text-green-700 text-2xl">09:00</div>
                    <div className="text-sm text-green-600">Manhã</div>
                    <div className="text-xs text-gray-500 mt-1">+32% engajamento</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <div className="font-bold text-blue-700 text-2xl">12:00</div>
                    <div className="text-sm text-blue-600">Almoço</div>
                    <div className="text-xs text-gray-500 mt-1">+28% engajamento</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-xl">
                    <div className="font-bold text-purple-700 text-2xl">18:00</div>
                    <div className="text-sm text-purple-600">Tarde</div>
                    <div className="text-xs text-gray-500 mt-1">+45% engajamento</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-xl">
                    <div className="font-bold text-orange-700 text-2xl">20:00</div>
                    <div className="text-sm text-orange-600">Noite</div>
                    <div className="text-xs text-gray-500 mt-1">+38% engajamento</div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Post Modal */}
          {showPostModal && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white/90 backdrop-blur-xl border-b border-gray-200/50 p-6 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Criar Novo Post</h2>
                  <button
                    onClick={() => setShowPostModal(false)}
                    className="p-2 hover:bg-gray-100/50 rounded-lg transition-colors cursor-pointer text-gray-600"
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Selecionar Plataformas</label>
                    <div className="grid grid-cols-2 gap-3">
                      {socialAccounts.map((account, index) => (
                        <label key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                          <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                          <div className={`w-8 h-8 bg-gradient-to-br from-${account.color}-400 to-${account.color}-600 rounded-lg flex items-center justify-center`}>
                            <i className={`${account.icon} text-white text-sm`}></i>
                          </div>
                          <span className="font-medium text-gray-900">{account.platform}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Conteúdo do Post</label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                      placeholder="Digite o conteúdo do seu post..."
                    />
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-gray-500">Máximo 280 caracteres para Twitter</span>
                      <span className="text-xs text-gray-400">0/280</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Adicionar Mídia</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-pink-400 transition-colors cursor-pointer">
                      <i className="ri-image-add-line text-4xl text-gray-400 mb-2"></i>
                      <p className="text-gray-600">Clique para adicionar imagens ou vídeos</p>
                      <p className="text-xs text-gray-500 mt-1">JPG, PNG, MP4 até 10MB</p>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Agendar para</label>
                      <input
                        type="datetime-local"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Hashtags</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                        placeholder="#VV #PrefeituraVV #VilaVelha"
                      />
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-6 border-t border-gray-200">
                    <Button
                      variant="ghost"
                      onClick={() => setShowPostModal(false)}
                      className="flex-1"
                    >
                      Cancelar
                    </Button>
                    <Button 
                      variant="secondary" 
                      className="flex-1"
                    >
                      <i className="ri-calendar-schedule-line mr-2"></i>
                      Agendar
                    </Button>
                    <Button 
                      variant="primary" 
                      className="flex-1 bg-pink-600 hover:bg-pink-700"
                    >
                      <i className="ri-send-plane-line mr-2"></i>
                      Publicar Agora
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SocialMedia;
