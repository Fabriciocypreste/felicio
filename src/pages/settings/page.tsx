import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopBar from '../../components/feature/TopBar';
import Sidebar from '../../components/feature/Sidebar';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import Badge from '../../components/base/Badge';

const Settings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('geral');
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: false,
    desktop: true
  });

  const user = {
    name: 'Admin SEMCOM',
    email: 'admin@vilavelha.es.gov.br',
    role: 'Administrador'
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-line', href: '/admin' },
    { id: 'art-generator', label: 'Gerador de Artes', icon: 'ri-palette-line', href: '/art-generator' },
    { id: 'content', label: 'Conteúdo', icon: 'ri-file-text-line', href: '/content', badge: '12' },
    { id: 'media', label: 'Mídia', icon: 'ri-image-line', href: '/media', badge: '3' },
    { id: 'users', label: 'Usuários', icon: 'ri-team-line', href: '/users' },
    { id: 'brand-kit', label: 'Kit da Marca', icon: 'ri-trademark-line', href: '/brand-kit' },
    { id: 'analytics', label: 'Relatórios', icon: 'ri-bar-chart-line', href: '/analytics' },
    { id: 'social', label: 'Redes Sociais', icon: 'ri-share-line', href: '/social', badge: '5' },
    { id: 'calendar', label: 'Agenda', icon: 'ri-calendar-line', href: '/calendar' },
    { id: 'settings', label: 'Configurações', icon: 'ri-settings-line', href: '/settings' }
  ];

  const integracoes = [
    {
      nome: 'Google Analytics',
      descricao: 'Análise de tráfego e comportamento dos usuários',
      status: 'conectado',
      ultimaSync: '2024-01-20 14:30',
      icon: 'ri-line-chart-line'
    },
    {
      nome: 'Mailchimp',
      descricao: 'Gerenciamento de newsletters e campanhas de email',
      status: 'desconectado',
      ultimaSync: null,
      icon: 'ri-mail-line'
    },
    {
      nome: 'Zapier',
      descricao: 'Automação de workflows entre aplicativos',
      status: 'conectado',
      ultimaSync: '2024-01-20 12:15',
      icon: 'ri-flashlight-line'
    },
    {
      nome: 'Slack',
      descricao: 'Notificações e comunicação da equipe',
      status: 'desconectado',
      ultimaSync: null,
      icon: 'ri-slack-line'
    }
  ];

  const backups = [
    {
      id: 1,
      data: '2024-01-20 03:00',
      tamanho: '2.4 GB',
      tipo: 'Automático',
      status: 'completo',
      arquivos: 15420
    },
    {
      id: 2,
      data: '2024-01-19 03:00',
      tamanho: '2.3 GB',
      tipo: 'Automático',
      status: 'completo',
      arquivos: 15380
    },
    {
      id: 3,
      data: '2024-01-18 15:30',
      tamanho: '1.8 GB',
      tipo: 'Manual',
      status: 'completo',
      arquivos: 12450
    },
    {
      id: 4,
      data: '2024-01-18 03:00',
      tamanho: '2.2 GB',
      tipo: 'Automático',
      status: 'falhou',
      arquivos: 0
    }
  ];

  const auditLogs = [
    {
      id: 1,
      acao: 'Login do usuário',
      usuario: 'Maria Santos',
      timestamp: '2024-01-20 14:30:15',
      ip: '192.168.1.100',
      detalhes: 'Login bem-sucedido via Google OAuth'
    },
    {
      id: 2,
      acao: 'Publicação criada',
      usuario: 'Carlos Lima',
      timestamp: '2024-01-20 13:45:22',
      ip: '192.168.1.101',
      detalhes: 'Arte criada: Festival de Inverno 2024'
    },
    {
      id: 3,
      acao: 'Usuário adicionado',
      usuario: 'Ana Costa',
      timestamp: '2024-01-20 11:20:10',
      ip: '192.168.1.102',
      detalhes: 'Novo usuário: Pedro Oliveira - Fotógrafo'
    },
    {
      id: 4,
      acao: 'Configuração alterada',
      usuario: 'Admin SEMCOM',
      timestamp: '2024-01-20 09:15:33',
      ip: '192.168.1.103',
      detalhes: 'Backup automático habilitado'
    }
  ];

  const handleNotificationChange = (type: string) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar items={sidebarItems} onItemClick={(item) => navigate(item.href)} />
      
      <div className="flex-1 flex flex-col">
        <TopBar 
          title="Configurações"
          user={user}
          onProfileClick={() => {}}
          onLogout={() => navigate('/dashboard')}
        />

        <main className="flex-1 p-6 overflow-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-700 to-gray-900 rounded-xl p-6 mb-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Configurações do Sistema</h1>
                <p className="text-gray-300">Gerencie preferências, integrações e segurança do SEMCOM</p>
              </div>
              <div className="flex space-x-3">
                <Button variant="ghost" className="text-white border-white hover:bg-white/10">
                  <i className="ri-download-line mr-2"></i>
                  Exportar Config
                </Button>
                <Button variant="ghost" className="text-white border-white hover:bg-white/10">
                  <i className="ri-refresh-line mr-2"></i>
                  Sincronizar
                </Button>
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Status do Sistema</p>
                  <p className="text-2xl font-bold text-green-600">Online</p>
                  <p className="text-sm text-gray-500">99.9% uptime</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <i className="ri-shield-check-line text-green-600 text-xl"></i>
                </div>
              </div>
            </Card>
            
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Último Backup</p>
                  <p className="text-2xl font-bold text-gray-900">Hoje</p>
                  <p className="text-sm text-gray-500">03:00</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-hard-drive-line text-blue-600 text-xl"></i>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Armazenamento</p>
                  <p className="text-2xl font-bold text-gray-900">2.8 GB</p>
                  <p className="text-sm text-gray-500">de 10 GB</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <i className="ri-database-line text-purple-600 text-xl"></i>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Usuários Conectados</p>
                  <p className="text-2xl font-bold text-gray-900">8</p>
                  <p className="text-sm text-gray-500">agora</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-user-line text-orange-600 text-xl"></i>
                </div>
              </div>
            </Card>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl mb-6">
            {[
              { id: 'geral', label: 'Geral', icon: 'ri-settings-line' },
              { id: 'notificacoes', label: 'Notificações', icon: 'ri-notification-line' },
              { id: 'integracoes', label: 'Integrações', icon: 'ri-links-line' },
              { id: 'backup', label: 'Backup', icon: 'ri-hard-drive-line' },
              { id: 'seguranca', label: 'Segurança', icon: 'ri-shield-line' },
              { id: 'logs', label: 'Logs', icon: 'ri-file-list-line' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-gray-700 shadow-sm'
                    : 'text-gray-600 hover:text-gray-700'
                }`}
              >
                <i className={tab.icon}></i>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* General Settings */}
          {activeTab === 'geral' && (
            <div className="space-y-6">
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Informações da Organização</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nome da Organização</label>
                    <input
                      type="text"
                      value="Prefeitura Municipal de Vila Velha"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CNPJ</label>
                    <input
                      type="text"
                      value="27.165.152/0001-60"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Principal</label>
                    <input
                      type="email"
                      value="contato@vilavelha.es.gov.br"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                    <input
                      type="tel"
                      value="(27) 3149-7000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                    />
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Preferências do Sistema</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Fuso Horário</h4>
                      <p className="text-sm text-gray-600">Configure o fuso horário padrão do sistema</p>
                    </div>
                    <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500">
                      <option>América/São_Paulo (GMT-3)</option>
                      <option>América/Fortaleza (GMT-3)</option>
                      <option>América/Manaus (GMT-4)</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Idioma do Sistema</h4>
                      <p className="text-sm text-gray-600">Idioma padrão da interface</p>
                    </div>
                    <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500">
                      <option>Português (Brasil)</option>
                      <option>English (US)</option>
                      <option>Español</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Modo de Manutenção</h4>
                      <p className="text-sm text-gray-600">Ativar para manutenções programadas</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gray-600"></div>
                    </label>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Notifications */}
          {activeTab === 'notificacoes' && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Configurações de Notificações</h3>
              <div className="space-y-6">
                {[
                  { key: 'email', label: 'Email', desc: 'Receber notificações por email' },
                  { key: 'push', label: 'Push', desc: 'Notificações push no navegador' },
                  { key: 'sms', label: 'SMS', desc: 'Mensagens de texto importantes' },
                  { key: 'desktop', label: 'Desktop', desc: 'Notificações na área de trabalho' }
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{item.label}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={notifications[item.key]}
                        onChange={() => handleNotificationChange(item.key)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Integrations */}
          {activeTab === 'integracoes' && (
            <div className="space-y-4">
              {integracoes.map((integracao, index) => (
                <Card key={index}>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <i className={`${integracao.icon} text-gray-600 text-xl`}></i>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-1">
                        <h3 className="font-semibold text-gray-900">{integracao.nome}</h3>
                        <Badge variant={integracao.status === 'conectado' ? 'success' : 'default'} size="sm">
                          {integracao.status === 'conectado' ? 'Conectado' : 'Desconectado'}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{integracao.descricao}</p>
                      {integracao.ultimaSync && (
                        <p className="text-xs text-gray-500">
                          Última sincronização: {new Date(integracao.ultimaSync).toLocaleString('pt-BR')}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <i className="ri-settings-line"></i>
                      </Button>
                      <Button 
                        variant={integracao.status === 'conectado' ? 'danger' : 'primary'} 
                        size="sm"
                      >
                        {integracao.status === 'conectado' ? 'Desconectar' : 'Conectar'}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Backup */}
          {activeTab === 'backup' && (
            <div className="space-y-6">
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Gerenciamento de Backup</h3>
                  <Button variant="primary">
                    <i className="ri-download-cloud-line mr-2"></i>
                    Criar Backup Manual
                  </Button>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <i className="ri-information-line text-blue-600 mt-1"></i>
                    <div>
                      <h4 className="font-medium text-blue-900">Backup Automático Ativo</h4>
                      <p className="text-sm text-blue-700">
                        Backups automáticos são realizados diariamente às 03:00. 
                        Os dados são mantidos por 30 dias.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {backups.map((backup) => (
                    <div key={backup.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 ${backup.status === 'completo' ? 'bg-green-100' : 'bg-red-100'} rounded-lg flex items-center justify-center`}>
                          <i className={`${backup.status === 'completo' ? 'ri-check-line text-green-600' : 'ri-close-line text-red-600'}`}></i>
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium text-gray-900">
                              {new Date(backup.data).toLocaleString('pt-BR')}
                            </span>
                            <Badge variant={backup.tipo === 'Automático' ? 'primary' : 'default'} size="sm">
                              {backup.tipo}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-600">
                            {backup.tamanho} • {backup.arquivos.toLocaleString()} arquivos
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        {backup.status === 'completo' && (
                          <Button variant="ghost" size="sm">
                            <i className="ri-download-line"></i>
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          <i className="ri-delete-bin-line text-red-500"></i>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {/* Security */}
          {activeTab === 'seguranca' && (
            <div className="space-y-6">
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Configurações de Segurança</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Autenticação de Dois Fatores</h4>
                      <p className="text-sm text-gray-600">Adiciona uma camada extra de segurança</p>
                    </div>
                    <Badge variant="success" size="sm">Ativo</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Sessões Simultâneas</h4>
                      <p className="text-sm text-gray-600">Número máximo de sessões por usuário</p>
                    </div>
                    <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500">
                      <option>1 sessão</option>
                      <option>2 sessões</option>
                      <option>3 sessões</option>
                      <option>Ilimitado</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Timeout de Sessão</h4>
                      <p className="text-sm text-gray-600">Tempo de inatividade antes do logout automático</p>
                    </div>
                    <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500">
                      <option>30 minutos</option>
                      <option>1 hora</option>
                      <option>2 horas</option>
                      <option>4 horas</option>
                    </select>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-lg font-semibary text-gray-900 mb-4">Política de Senhas</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tamanho Mínimo</label>
                      <input
                        type="number"
                        value="8"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Expiração (dias)</label>
                      <input
                        type="number"
                        value="90"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {[
                      'Exigir letras maiúsculas',
                      'Exigir números',
                      'Exigir caracteres especiais',
                      'Bloquear senhas comuns'
                    ].map((item, index) => (
                      <label key={index} className="flex items-center space-x-3">
                        <input type="checkbox" defaultChecked className="rounded text-gray-600 focus:ring-gray-500" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Logs */}
          {activeTab === 'logs' && (
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Logs de Auditoria</h3>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm">
                    <i className="ri-filter-line mr-2"></i>
                    Filtrar
                  </Button>
                  <Button variant="ghost" size="sm">
                    <i className="ri-download-line mr-2"></i>
                    Exportar
                  </Button>
                </div>
              </div>
              
              <div className="space-y-3">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className="ri-file-list-line text-blue-600"></i>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-1">
                        <span className="font-medium text-gray-900">{log.acao}</span>
                        <Badge variant="primary" size="sm">{log.usuario}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{log.detalhes}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>{new Date(log.timestamp).toLocaleString('pt-BR')}</span>
                        <span>IP: {log.ip}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Save Button */}
          <div className="flex justify-end pt-6">
            <Button variant="primary" className="px-8">
              <i className="ri-save-line mr-2"></i>
              Salvar Configurações
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;