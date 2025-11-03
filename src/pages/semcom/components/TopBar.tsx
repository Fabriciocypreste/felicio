
import { useState } from 'react';

interface TopBarProps {
  title: string;
}

const TopBar = ({ title }: TopBarProps) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const notifications = [
    {
      id: 1,
      message: 'Campanha "SEMCOM Leads" atingiu o orçamento diário',
      time: '5 min atrás',
      type: 'warning'
    },
    {
      id: 2,
      message: 'Novo lead capturado via formulário',
      time: '12 min atrás',
      type: 'success'
    },
    {
      id: 3,
      message: 'CTR da campanha "Remarketing" está acima da média',
      time: '1h atrás',
      type: 'info'
    }
  ];

  return (
    <header className="bg-white/90 backdrop-blur-xl border-b border-gray-200/50 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            <p className="text-gray-600 text-sm">Sistema de Gestão de Tráfego Pago</p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Pixel Status */}
            <div className="flex items-center space-x-2 px-3 py-2 bg-green-50 border border-green-200 rounded-xl">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-700 font-medium text-sm">Pixel Ativo</span>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center space-x-4 px-4 py-2 bg-blue-50 border border-blue-200 rounded-xl">
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600">R$ 450,80</div>
                <div className="text-xs text-blue-500">Gasto hoje</div>
              </div>
              <div className="w-px h-8 bg-blue-200"></div>
              <div className="text-center">
                <div className="text-lg font-bold text-green-600">23</div>
                <div className="text-xs text-green-500">Leads</div>
              </div>
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <i className="ri-notification-line text-xl"></i>
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-12 w-80 bg-white border border-gray-200 rounded-2xl shadow-xl z-50">
                  <div className="p-4 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-900">Notificações</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div key={notification.id} className="p-4 border-b border-gray-100 hover:bg-gray-50">
                        <div className="flex items-start space-x-3">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            notification.type === 'success' ? 'bg-green-500' :
                            notification.type === 'warning' ? 'bg-yellow-500' :
                            'bg-blue-500'
                          }`}></div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4">
                    <button className="w-full text-center text-blue-600 hover:text-blue-700 text-sm font-medium">
                      Ver todas as notificações
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-xl transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">GM</span>
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium text-gray-900">Gestor Marketing</div>
                  <div className="text-xs text-gray-500">Administrador</div>
                </div>
                <i className="ri-arrow-down-s-line text-gray-600"></i>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 top-12 w-48 bg-white border border-gray-200 rounded-2xl shadow-xl z-50">
                  <div className="p-2">
                    <button className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-gray-50 rounded-xl">
                      <i className="ri-user-line text-gray-600"></i>
                      <span className="text-sm text-gray-900">Meu Perfil</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-gray-50 rounded-xl">
                      <i className="ri-settings-line text-gray-600"></i>
                      <span className="text-sm text-gray-900">Configurações</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-gray-50 rounded-xl">
                      <i className="ri-question-line text-gray-600"></i>
                      <span className="text-sm text-gray-900">Ajuda</span>
                    </button>
                    <hr className="my-2" />
                    <button className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-red-50 rounded-xl text-red-600">
                      <i className="ri-logout-box-line"></i>
                      <span className="text-sm">Sair</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
