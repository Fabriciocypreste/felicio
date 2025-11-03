
interface User {
  name: string;
  email: string;
  role: string;
}

interface TopBarProps {
  title: string;
  user: User;
  onProfileClick: () => void;
  onLogout: () => void;
}

const TopBar = ({ title, user, onProfileClick, onLogout }: TopBarProps) => {
  return (
    <header className="bg-blue-900/90 backdrop-blur-xl border-b border-blue-700/50 shadow-lg shadow-blue-900/20">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">{title}</h1>
            <p className="text-blue-200 text-sm">Secretaria de Comunicação</p>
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

            {/* Notifications */}
            <button className="relative p-2.5 text-blue-200 hover:text-white hover:bg-blue-800/50 rounded-xl transition-all duration-200 cursor-pointer">
              <i className="ri-notification-2-line text-xl"></i>
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold">3</span>
            </button>

            {/* Profile */}
            <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-blue-800/50 transition-all duration-200 cursor-pointer" onClick={onProfileClick}>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                {user.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
              </div>
              <div className="text-left">
                <p className="font-semibold text-white text-sm">{user.name}</p>
                <p className="text-xs text-blue-300">{user.role}</p>
              </div>
              <i className="ri-arrow-down-s-line text-blue-300"></i>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
