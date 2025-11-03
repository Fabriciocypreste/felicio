
import { useState } from 'react';
import Badge from '../base/Badge';

interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: string;
}

interface SidebarProps {
  items: SidebarItem[];
  onItemClick: (item: SidebarItem) => void;
}

const Sidebar = ({ items, onItemClick }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`bg-blue-900/95 backdrop-blur-xl border-r border-blue-700/50 shadow-lg shadow-blue-900/20 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'} flex-shrink-0`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b border-blue-700/50">
          <div className="flex items-center justify-between">
            {!collapsed && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-white to-blue-100 rounded-lg p-1.5">
                  <img 
                    alt="Prefeitura de Vila Velha" 
                    className="w-full h-full object-contain" 
                    src="https://static.readdy.ai/image/df8cac4e7f634df43acfe72c95200b4a/b5ecf199b5418f70bacebaeb5e0dd42f.png"
                  />
                </div>
                <span className="font-bold text-white text-lg">Prefeitura de Vila Velha</span>
              </div>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1.5 rounded-lg hover:bg-blue-800/50 text-blue-200 hover:text-white transition-colors cursor-pointer"
            >
              <i className={`ri-${collapsed ? 'menu-unfold' : 'menu-fold'}-line text-lg`}></i>
            </button>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onItemClick(item)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-left transition-all duration-200 cursor-pointer group hover:bg-blue-800/50 text-blue-200 hover:text-white ${
                    collapsed ? 'justify-center' : ''
                  }`}
                  title={collapsed ? item.label : ''}
                >
                  <i className={`${item.icon} text-lg`}></i>
                  {!collapsed && (
                    <>
                      <span className="font-medium flex-1">{item.label}</span>
                      {item.badge && (
                        <Badge 
                          variant={item.badge === 'IA' ? 'primary' : 'default'} 
                          size="sm"
                          className="text-xs"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-blue-700/50">
          {!collapsed && (
            <div className="text-xs text-blue-300 text-center">
              <p>SEMCOM v2.0</p>
              <p>Prefeitura de Vila Velha</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
