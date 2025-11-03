
import { useNavigate } from 'react-router-dom';

interface SidebarProps {
  activeItem: string;
}

const Sidebar = ({ activeItem }: SidebarProps) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-line', path: '/semcom/dashboard', badge: null },
    { id: 'campaigns', label: 'Campanhas', icon: 'ri-rocket-line', path: '/semcom/campaigns', badge: '8' },
    { id: 'audiences', label: 'Públicos', icon: 'ri-group-line', path: '/semcom/audiences', badge: '12' },
    { id: 'creatives', label: 'Criativos', icon: 'ri-image-2-line', path: '/semcom/creatives', badge: '25' },
    { id: 'pixels', label: 'Pixel & Eventos', icon: 'ri-code-s-slash-line', path: '/semcom/pixels', badge: 'Setup' },
    { id: 'reports', label: 'Relatórios', icon: 'ri-line-chart-line', path: '/semcom/reports', badge: null },
    { id: 'automation', label: 'Automações', icon: 'ri-robot-line', path: '/semcom/automation', badge: 'NOVO' },
    { id: 'landing-pages', label: 'Landing Pages', icon: 'ri-pages-line', path: '/semcom/landing-pages', badge: '3' },
    { id: 'leads', label: 'Leads & CRM', icon: 'ri-contacts-line', path: '/semcom/leads', badge: '156' },
    { id: 'billing', label: 'Faturamento', icon: 'ri-money-dollar-circle-line', path: '/semcom/billing', badge: null },
    { id: 'settings', label: 'Configurações', icon: 'ri-settings-3-line', path: '/semcom/settings', badge: null }
  ];

  return (
    <aside className="w-64 bg-white/90 backdrop-blur-xl border-r border-gray-200/50 min-h-screen">
      <div className="p-6">
        {/* Logo */}
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-2 shadow-lg">
            <img 
              alt="SEMCOM" 
              className="w-full h-full object-contain" 
              src="https://storagenopapercloud.blob.core.windows.net/public/temas/vila-velha/logo.png"
            />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">SEMCOM</h1>
            <p className="text-xs text-gray-600">Ads Manager</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-xl transition-all duration-200 cursor-pointer group ${
                activeItem === item.id 
                  ? 'bg-blue-100 text-blue-700 shadow-sm' 
                  : 'hover:bg-blue-50/80 text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-3">
                <i className={`${item.icon} ${activeItem === item.id ? 'text-blue-600' : 'text-gray-600 group-hover:text-blue-600'} transition-colors`}></i>
                <span className="font-medium">{item.label}</span>
              </div>
              {item.badge && (
                <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                  activeItem === item.id 
                    ? 'bg-blue-200 text-blue-800' 
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Quick Stats */}
        <div className="mt-8 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Status Hoje</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">Gasto:</span>
              <span className="text-sm font-semibold text-blue-600">R$ 450,80</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">Leads:</span>
              <span className="text-sm font-semibold text-green-600">23</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">ROAS:</span>
              <span className="text-sm font-semibold text-purple-600">4.2x</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
