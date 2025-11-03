
import { useState } from 'react';

interface Chat {
  id: number;
  name: string;
  type: 'private' | 'group';
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
  isTyping: boolean;
  members?: Array<{ id: number; name: string; avatar: string }>;
}

interface ChatListProps {
  chats: Chat[];
  selectedChat: number | null;
  onChatSelect: (chatId: number) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onNewChat: () => void;
}

const ChatList = ({ 
  chats, 
  selectedChat, 
  onChatSelect, 
  searchTerm, 
  onSearchChange, 
  onNewChat 
}: ChatListProps) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'unread' | 'groups' | 'private'>('all');

  const filteredChats = chats.filter(chat => {
    const matchesSearch = chat.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    switch (activeFilter) {
      case 'unread':
        return matchesSearch && chat.unreadCount > 0;
      case 'groups':
        return matchesSearch && chat.type === 'group';
      case 'private':
        return matchesSearch && chat.type === 'private';
      default:
        return matchesSearch;
    }
  });

  const totalUnread = chats.reduce((sum, chat) => sum + chat.unreadCount, 0);

  return (
    <div className="w-80 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200/50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Conversas</h2>
          <div className="flex items-center space-x-2">
            {totalUnread > 0 && (
              <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {totalUnread}
              </span>
            )}
            <button
              onClick={onNewChat}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Nova conversa"
            >
              <i className="ri-edit-line text-lg"></i>
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar conversas..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-100/80 text-gray-900 placeholder-gray-500 rounded-xl focus:ring-2 focus:ring-green-500 focus:bg-white transition-all"
          />
          <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
          {searchTerm && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <i className="ri-close-line"></i>
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex space-x-1 mt-3 bg-gray-100/50 p-1 rounded-lg">
          <button
            onClick={() => setActiveFilter('all')}
            className={`flex-1 px-3 py-2 text-xs font-medium rounded-md transition-all ${
              activeFilter === 'all' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setActiveFilter('unread')}
            className={`flex-1 px-3 py-2 text-xs font-medium rounded-md transition-all ${
              activeFilter === 'unread' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Não lidas
          </button>
          <button
            onClick={() => setActiveFilter('groups')}
            className={`flex-1 px-3 py-2 text-xs font-medium rounded-md transition-all ${
              activeFilter === 'groups' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Grupos
          </button>
          <button
            onClick={() => setActiveFilter('private')}
            className={`flex-1 px-3 py-2 text-xs font-medium rounded-md transition-all ${
              activeFilter === 'private' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Privadas
          </button>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <i className="ri-chat-3-line text-gray-400 text-2xl"></i>
            </div>
            <h3 className="font-medium text-gray-900 mb-2">Nenhuma conversa encontrada</h3>
            <p className="text-sm text-gray-600 mb-4">
              {searchTerm ? 'Tente buscar com outros termos' : 'Inicie uma nova conversa'}
            </p>
            <button
              onClick={onNewChat}
              className="px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
            >
              <i className="ri-add-line mr-2"></i>
              Nova Conversa
            </button>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {filteredChats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => onChatSelect(chat.id)}
                className={`w-full p-4 rounded-xl text-left transition-all hover:bg-gray-100/80 group ${
                  selectedChat === chat.id 
                    ? 'bg-green-50 border-2 border-green-200 shadow-sm' 
                    : 'hover:shadow-sm'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative flex-shrink-0">
                    <img 
                      src={chat.avatar} 
                      alt={chat.name} 
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {chat.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                    {chat.type === 'group' && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 border-2 border-white rounded-full flex items-center justify-center">
                        <i className="ri-group-line text-white text-xs"></i>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`font-semibold truncate ${
                        selectedChat === chat.id ? 'text-green-700' : 'text-gray-900'
                      }`}>
                        {chat.name}
                      </h3>
                      <div className="flex items-center space-x-1">
                        <span className="text-xs text-gray-500 flex-shrink-0">
                          {chat.lastMessageTime}
                        </span>
                        {chat.unreadCount > 0 && (
                          <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full min-w-[20px] text-center">
                            {chat.unreadCount > 99 ? '99+' : chat.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 min-w-0 flex-1">
                        {chat.isTyping ? (
                          <div className="flex items-center space-x-1">
                            <span className="text-green-600 text-sm font-medium">digitando</span>
                            <div className="flex space-x-1">
                              <div className="w-1 h-1 bg-green-600 rounded-full animate-bounce"></div>
                              <div className="w-1 h-1 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                              <div className="w-1 h-1 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-gray-600 truncate">
                            {chat.lastMessage}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    {chat.type === 'group' && chat.members && (
                      <div className="flex items-center space-x-1 mt-1">
                        <i className="ri-group-line text-gray-400 text-xs"></i>
                        <span className="text-xs text-gray-500">
                          {chat.members.length} {chat.members.length === 1 ? 'membro' : 'membros'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Hover Actions */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-2 right-2 flex space-x-1">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      // Implementar arquivar conversa
                    }}
                    className="p-1 text-gray-400 hover:text-gray-600 hover:bg-white rounded-full transition-colors"
                    title="Arquivar"
                  >
                    <i className="ri-archive-line text-xs"></i>
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      // Implementar silenciar conversa
                    }}
                    className="p-1 text-gray-400 hover:text-gray-600 hover:bg-white rounded-full transition-colors"
                    title="Silenciar"
                  >
                    <i className="ri-notification-off-line text-xs"></i>
                  </button>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* New Chat Button */}
      <div className="p-4 border-t border-gray-200/50">
        <button
          onClick={onNewChat}
          className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all"
        >
          <i className="ri-add-line mr-2"></i>
          Nova Conversa
        </button>
      </div>
    </div>
  );
};

export default ChatList;
