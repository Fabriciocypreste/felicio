
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import Badge from '../../components/base/Badge';

const Calendar = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedView, setSelectedView] = useState('month');
  const [showEventModal, setShowEventModal] = useState(false);

  const user = {
    name: 'Agenda SEMCOM',
    email: 'agenda@vilavelha.es.gov.br',
    role: 'Assessor de Agenda'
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

  const eventos = [
    {
      id: 1,
      titulo: 'Reunião de Pauta Semanal',
      descricao: 'Planejamento das matérias e conteúdos da semana',
      data: '2024-01-22',
      horaInicio: '14:00',
      horaFim: '15:30',
      local: 'Sala de Reuniões SEMCOM',
      tipo: 'reuniao',
      participantes: ['Maria Santos', 'Carlos Lima', 'Ana Costa'],
      status: 'confirmado',
      prioridade: 'alta',
      categoria: 'internal'
    },
    {
      id: 2,
      titulo: 'Coletiva de Imprensa - Nova Escola',
      descricao: 'Inauguração da escola municipal no Centro',
      data: '2024-01-23',
      horaInicio: '10:00',
      horaFim: '11:30',
      local: 'Escola Municipal Centro',
      tipo: 'coletiva',
      participantes: ['Prefeito', 'Secretário de Educação'],
      status: 'confirmado',
      prioridade: 'alta',
      categoria: 'press'
    },
    {
      id: 3,
      titulo: 'Workshop Design com IA',
      descricao: 'Treinamento para equipe sobre uso do gerador de artes',
      data: '2024-01-24',
      horaInicio: '09:00',
      horaFim: '12:00',
      local: 'Auditório Prefeitura',
      tipo: 'workshop',
      participantes: ['Equipe de Design', 'Carlos Lima'],
      status: 'pendente',
      prioridade: 'media',
      categoria: 'training'
    },
    {
      id: 4,
      titulo: 'Gravação Programa de TV',
      descricao: 'Participação do prefeito em programa local',
      data: '2024-01-25',
      horaInicio: '15:00',
      horaFim: '16:00',
      local: 'Estúdio TV Gazeta',
      tipo: 'midia',
      participantes: ['Prefeito', 'Assessor de Imprensa'],
      status: 'confirmado',
      prioridade: 'alta',
      categoria: 'media'
    },
    {
      id: 5,
      titulo: 'Visita Técnica Obras Ciclovia',
      descricao: 'Acompanhamento das obras da ciclovia da Praia da Costa',
      data: '2024-01-26',
      horaInicio: '08:00',
      horaFim: '10:00',
      local: 'Praia da Costa',
      tipo: 'visita',
      participantes: ['Prefeito', 'Secretário de Obras', 'Fotógrafo'],
      status: 'confirmado',
      prioridade: 'media',
      categoria: 'field'
    }
  ];

  const teamMembers = [
    {
      id: 1,
      name: 'Marco Antolini',
      role: 'Subsecretário',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20government%20official%20portrait%20middle%20aged%20man%20in%20formal%20suit%20with%20clean%20background%20for%20municipal%20communication%20department&width=100&height=100&seq=marco1&orientation=squarish',
      status: 'online'
    },
    {
      id: 2,
      name: 'Marco Valério',
      role: 'Marketing',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20marketing%20director%20portrait%20middle%20aged%20man%20in%20business%20attire%20with%20clean%20background%20for%20government%20communication&width=100&height=100&seq=marco2&orientation=squarish',
      status: 'busy'
    },
    {
      id: 3,
      name: 'Rodrigo Elias',
      role: 'Serviços Urbanos',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20urban%20services%20coordinator%20portrait%20man%20in%20business%20clothing%20with%20clean%20background%20for%20municipal%20administration&width=100&height=100&seq=rodrigo&orientation=squarish',
      status: 'online'
    }
  ];

  // Calendar generation helpers
  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Days of the current month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }

    return days;
  };

  const getEventsForDate = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return eventos.filter(evento => evento.data === dateStr);
  };

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const getCategoryColor = (categoria: string) => {
    const colors: Record<string, string> = {
      internal: 'bg-blue-500',
      press: 'bg-green-500', 
      training: 'bg-purple-500',
      media: 'bg-red-500',
      field: 'bg-orange-500'
    };
    return colors[categoria] || 'bg-gray-500';
  };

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
                <h1 className="text-2xl font-bold text-gray-900">Agenda</h1>
                <p className="text-gray-600 text-sm font-medium">Sistema de Comunicação Integrada</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button 
                variant="primary" 
                onClick={() => setShowEventModal(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <i className="ri-add-line mr-2"></i>
                Agendar Novo
              </Button>
              
              <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-100/80 transition-all duration-200 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                  AG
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
                    item.id === 'calendar' ? 'bg-blue-50 border-2 border-blue-200' : 'hover:bg-blue-50/80'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <i className={`${item.icon} ${item.id === 'calendar' ? 'text-blue-600' : 'text-gray-600 group-hover:text-blue-600'} transition-colors`}></i>
                    <span className={`font-medium ${item.id === 'calendar' ? 'text-blue-700' : 'text-gray-700 group-hover:text-blue-700'} transition-colors`}>{item.label}</span>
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
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-8 mb-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-sm">
                      <i className="ri-calendar-2-line text-3xl text-white"></i>
                    </div>
                    <div>
                      <h1 className="text-4xl font-bold mb-2">Agenda SEMCOM</h1>
                      <p className="text-blue-100 text-xl">Gerenciamento de eventos e compromissos</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6 text-blue-200">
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
                  <div className="text-2xl font-bold mb-2">15</div>
                  <div className="text-blue-200">Eventos este mês</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Main Calendar */}
            <div className="lg:col-span-3">
              <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-lg">
                {/* Calendar Navigation */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200/50">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => navigateMonth('prev')}
                      className="p-2 hover:bg-gray-100/50 rounded-lg transition-colors cursor-pointer text-gray-600"
                    >
                      <i className="ri-arrow-left-line"></i>
                    </button>
                    <h2 className="text-xl font-bold text-gray-900">
                      {monthNames[currentDate.getMonth()]}, {currentDate.getFullYear()}
                    </h2>
                    <button
                      onClick={() => navigateMonth('next')}
                      className="p-2 hover:bg-gray-100/50 rounded-lg transition-colors cursor-pointer text-gray-600"
                    >
                      <i className="ri-arrow-right-line"></i>
                    </button>
                  </div>
                </div>

                {/* Calendar Grid */}
                <div className="p-6">
                  <div className="grid grid-cols-7 gap-1 mb-4">
                    {dayNames.map((day) => (
                      <div key={day} className="p-3 text-center text-sm font-medium text-gray-600">
                        {day}
                      </div>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1">
                    {generateCalendarDays().map((day, index) => (
                      <div
                        key={index}
                        className={`min-h-24 p-2 rounded-lg hover:bg-gray-50/50 transition-colors ${
                          day ? 'cursor-pointer' : ''
                        }`}
                      >
                        {day && (
                          <>
                            <div className={`text-sm font-medium mb-2 ${
                              new Date().getDate() === day && 
                              new Date().getMonth() === currentDate.getMonth() &&
                              new Date().getFullYear() === currentDate.getFullYear()
                                ? 'w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center'
                                : 'text-gray-900'
                            }`}>
                              {day}
                            </div>
                            <div className="space-y-1">
                              {getEventsForDate(day).slice(0, 2).map((evento) => (
                                <div
                                  key={evento.id}
                                  className={`text-xs p-1 rounded ${getCategoryColor(evento.categoria)} text-white truncate`}
                                >
                                  {evento.titulo}
                                </div>
                              ))}
                              {getEventsForDate(day).length > 2 && (
                                <div className="text-xs text-gray-500">
                                  +{getEventsForDate(day).length - 2} mais
                                </div>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Team Members */}
              <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Equipe</h3>
                  <div className="flex -space-x-2">
                    {teamMembers.slice(0, 3).map((member, index) => (
                      <div key={member.id} className="relative">
                        <img 
                          src={member.avatar}
                          alt={member.name}
                          className="w-8 h-8 rounded-full border-2 border-white object-cover"
                        />
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                          member.status === 'online' ? 'bg-green-500' : 'bg-orange-500'
                        }`}></div>
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs text-gray-600 font-medium">
                      +2
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="flex items-center space-x-3">
                      <div className="relative">
                        <img 
                          src={member.avatar}
                          alt={member.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                          member.status === 'online' ? 'bg-green-500' : 'bg-orange-500'
                        }`}></div>
                      </div>
                      <div>
                        <div className="text-gray-900 font-medium text-sm">{member.name}</div>
                        <div className="text-gray-600 text-xs">{member.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Today's Events */}
              <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Eventos de Hoje</h3>
                <div className="space-y-3">
                  {eventos.slice(0, 3).map((evento) => (
                    <div key={evento.id} className="p-4 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div className={`w-3 h-3 rounded-full ${getCategoryColor(evento.categoria)} mt-1`}></div>
                        <span className="text-xs text-gray-500">{evento.horaInicio}</span>
                      </div>
                      <h4 className="text-gray-900 font-medium text-sm mb-1">{evento.titulo}</h4>
                      <p className="text-gray-600 text-xs">{evento.descricao}</p>
                      <div className="flex items-center mt-2 text-xs text-gray-500">
                        <i className="ri-map-pin-line mr-1"></i>
                        {evento.local}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h3>
                <div className="space-y-2">
                  <button 
                    onClick={() => setShowEventModal(true)}
                    className="w-full text-left p-3 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors text-gray-700 text-sm cursor-pointer"
                  >
                    <i className="ri-calendar-event-line mr-3 text-blue-600"></i>
                    Novo Evento
                  </button>
                  <button className="w-full text-left p-3 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors text-gray-700 text-sm cursor-pointer">
                    <i className="ri-team-line mr-3 text-green-600"></i>
                    Convidar Equipe
                  </button>
                  <button className="w-full text-left p-3 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors text-gray-700 text-sm cursor-pointer">
                    <i className="ri-notification-line mr-3 text-orange-600"></i>
                    Notificações
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Event Modal */}
          {showEventModal && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white/90 backdrop-blur-xl border-b border-gray-200/50 p-6 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Novo Evento</h2>
                  <button
                    onClick={() => setShowEventModal(false)}
                    className="p-2 hover:bg-gray-100/50 rounded-lg transition-colors cursor-pointer text-gray-600"
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Título do Evento</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Digite o título do evento"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Descreva o evento..."
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-8">
                        <option value="">Selecione a categoria</option>
                        <option value="internal">Interno</option>
                        <option value="press">Imprensa</option>
                        <option value="training">Treinamento</option>
                        <option value="media">Mídia</option>
                        <option value="field">Campo</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Prioridade</label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-8">
                        <option value="baixa">Baixa</option>
                        <option value="media">Média</option>
                        <option value="alta">Alta</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Data</label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Hora Início</label>
                      <input
                        type="time"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Hora Fim</label>
                      <input
                        type="time"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-6 border-t border-gray-200">
                    <Button
                      variant="ghost"
                      onClick={() => setShowEventModal(false)}
                      className="flex-1 border border-gray-300 text-gray-700 hover:bg-gray-50"
                    >
                      Cancelar
                    </Button>
                    <Button 
                      variant="primary" 
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      <i className="ri-calendar-line mr-2"></i>
                      Criar Evento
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

export default Calendar;
