
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY
);

const ChatSystem = () => {
  const navigate = useNavigate();
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [chats, setChats] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Inicializar usuário atual
  useEffect(() => {
    const initializeUser = async () => {
      try {
        // Buscar usuário atual (simulado - em produção viria da autenticação)
        const { data: users } = await supabase
          .from('chat_users')
          .select('*')
          .eq('email', 'joao.silva@vilavelha.es.gov.br')
          .single();

        if (users) {
          setCurrentUser(users);
          loadChats(users.id);
        }
      } catch (error) {
        console.error('Erro ao inicializar usuário:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeUser();
  }, []);

  // Carregar chats do usuário
  const loadChats = async (userId: string) => {
    try {
      const response = await supabase.functions.invoke('chat-rooms', {
        method: 'GET',
        body: null,
        headers: { 'Content-Type': 'application/json' }
      });

      if (response.data?.chats) {
        setChats(response.data.chats);
        if (response.data.chats.length > 0) {
          setSelectedChat(response.data.chats[0].id);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar chats:', error);
    }
  };

  // Carregar mensagens do chat selecionado
  useEffect(() => {
    if (selectedChat) {
      loadMessages(selectedChat);
    }
  }, [selectedChat]);

  const loadMessages = async (chatId: string) => {
    try {
      const response = await supabase.functions.invoke('chat-messages', {
        method: 'GET',
        body: null,
        headers: { 'Content-Type': 'application/json' }
      });

      if (response.data?.messages) {
        setMessages(response.data.messages);
        scrollToBottom();
      }
    } catch (error) {
      console.error('Erro ao carregar mensagens:', error);
    }
  };

  // Enviar mensagem
  const handleSendMessage = async () => {
    if (!message.trim() || !selectedChat || !currentUser) return;

    try {
      setIsTyping(true);

      const response = await supabase.functions.invoke('chat-messages', {
        method: 'POST',
        body: {
          chat_id: selectedChat,
          sender_id: currentUser.id,
          type: 'text',
          content: message.trim()
        }
      });

      if (response.data?.message) {
        setMessages(prev => [...prev, response.data.message]);
        setMessage('');
        scrollToBottom();
      }
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
    } finally {
      setIsTyping(false);
    }
  };

  // Upload de arquivo
  const handleFileUpload = async (type: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    
    switch (type) {
      case 'image':
        input.accept = 'image/*';
        break;
      case 'video':
        input.accept = 'video/*';
        break;
      case 'document':
        input.accept = '.pdf,.doc,.docx,.txt';
        break;
    }
    
    input.onchange = async (e: any) => {
      const file = e.target.files[0];
      if (file && selectedChat && currentUser) {
        try {
          // Upload do arquivo para Supabase Storage
          const fileName = `${Date.now()}_${file.name}`;
          const { data: uploadData, error: uploadError } = await supabase.storage
            .from('chat-files')
            .upload(fileName, file);

          if (uploadError) throw uploadError;

          // Obter URL público do arquivo
          const { data: { publicUrl } } = supabase.storage
            .from('chat-files')
            .getPublicUrl(fileName);

          // Enviar mensagem com arquivo
          const response = await supabase.functions.invoke('chat-messages', {
            method: 'POST',
            body: {
              chat_id: selectedChat,
              sender_id: currentUser.id,
              type: type,
              content: type === 'document' ? file.name : publicUrl,
              file_url: publicUrl,
              file_size: `${(file.size / 1024 / 1024).toFixed(1)} MB`
            }
          });

          if (response.data?.message) {
            setMessages(prev => [...prev, response.data.message]);
            scrollToBottom();
          }
        } catch (error) {
          console.error('Erro ao fazer upload:', error);
        }
      }
    };
    
    input.click();
    setShowAttachMenu(false);
  };

  // Criar novo chat
  const handleCreateChat = async (participants: string[], name: string, type: 'private' | 'group') => {
    if (!currentUser) return;

    try {
      const response = await supabase.functions.invoke('chat-rooms', {
        method: 'POST',
        body: {
          name,
          type,
          created_by: currentUser.id,
          participants: [currentUser.id, ...participants]
        }
      });

      if (response.data?.chat) {
        loadChats(currentUser.id);
        setShowNewChatModal(false);
      }
    } catch (error) {
      console.error('Erro ao criar chat:', error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredChats = chats.filter(chat => 
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentChat = chats.find(chat => chat.id === selectedChat);

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMessageStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <i className="ri-check-line text-gray-400 text-sm"></i>;
      case 'delivered':
        return <i className="ri-check-double-line text-gray-400 text-sm"></i>;
      case 'read':
        return <i className="ri-check-double-line text-blue-400 text-sm"></i>;
      default:
        return null;
    }
  };

  const renderMessage = (msg: any) => {
    const isCurrentUser = msg.sender_id === currentUser?.id;
    
    return (
      <div key={msg.id} className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-4 group`}>
        {!isCurrentUser && currentChat?.type === 'group' && (
          <img 
            src={msg.sender?.avatar_url} 
            alt={msg.sender?.name}
            className="w-8 h-8 rounded-full mr-3 mt-1"
          />
        )}
        
        <div className={`max-w-xs lg:max-w-md ${isCurrentUser ? 'bg-blue-500 text-white' : 'bg-white/20 backdrop-blur-sm text-white border border-white/20'} rounded-2xl px-4 py-2 shadow-sm`}>
          {!isCurrentUser && currentChat?.type === 'group' && (
            <div className="text-xs font-medium text-blue-200 mb-1">{msg.sender?.name}</div>
          )}
          
          {msg.type === 'text' && (
            <div className="whitespace-pre-wrap">{msg.content}</div>
          )}
          
          {msg.type === 'image' && (
            <div>
              <img src={msg.file_url || msg.content} alt="Imagem" className="rounded-lg max-w-full mb-2" />
              {msg.caption && <div className="text-sm">{msg.caption}</div>}
            </div>
          )}
          
          {msg.type === 'document' && (
            <div className="flex items-center space-x-3 p-2 bg-white/10 rounded-lg">
              <i className="ri-file-text-line text-2xl text-blue-200"></i>
              <div>
                <div className="font-medium text-white">{msg.content}</div>
                <div className="text-xs text-blue-200">{msg.file_size}</div>
              </div>
              <button 
                onClick={() => window.open(msg.file_url, '_blank')}
                className="text-blue-300 hover:text-white"
              >
                <i className="ri-download-line text-lg"></i>
              </button>
            </div>
          )}
          
          <div className={`flex items-center justify-between mt-1 ${isCurrentUser ? 'text-blue-100' : 'text-blue-200'} text-xs`}>
            <span>{formatTime(msg.created_at)}</span>
            {isCurrentUser && (
              <div className="ml-2">
                {getMessageStatusIcon('delivered')}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Carregando sistema de chat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative">
      {/* Background image with opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'url(https://static.readdy.ai/image/df8cac4e7f634df43acfe72c95200b4a/523fd338a4c1084d3cbd9bc9bfd5e365.png)'
        }}
      />

      {/* Header */}
      <header className="bg-blue-900/90 backdrop-blur-xl border-b border-blue-700/50 shadow-lg relative z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="w-12 h-12 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl p-2 shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                <i className="ri-chat-3-line text-white text-2xl"></i>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">Sistema de Chat</h1>
                <p className="text-blue-200 text-sm font-medium">Comunicação Interna Institucional</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-3 py-2 bg-green-500/20 border border-green-400/50 rounded-xl">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-300 font-medium text-sm">Online</span>
              </div>
              {currentUser && (
                <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-white/10 transition-all duration-200 cursor-pointer">
                  <img src={currentUser.avatar_url} alt={currentUser.name} className="w-10 h-10 rounded-2xl" />
                  <div className="text-left">
                    <p className="font-semibold text-white text-sm">{currentUser.name}</p>
                    <p className="text-xs text-blue-200">Ativo agora</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-88px)] relative z-10">
        {/* Sidebar - Lista de Chats */}
        <div className="w-80 bg-blue-900/80 backdrop-blur-xl border-r border-blue-700/50 flex flex-col">
          {/* Search */}
          <div className="p-4 border-b border-blue-700/50">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar conversas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 text-white placeholder-blue-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:bg-white/20 transition-all border border-white/20"
              />
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-200"></i>
            </div>
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-2 space-y-1">
              {filteredChats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`w-full p-4 rounded-xl text-left transition-all hover:bg-white/10 ${
                    selectedChat === chat.id ? 'bg-white/20 border border-white/30' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img src={chat.avatar_url || 'https://readdy.ai/api/search-image?query=chat%20group%20avatar&width=48&height=48&seq=default&orientation=squarish'} alt={chat.name} className="w-12 h-12 rounded-full" />
                      {chat.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-blue-900 rounded-full"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-white truncate">{chat.name}</h3>
                        <span className="text-xs text-blue-200">{formatTime(chat.lastMessageTime)}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-blue-200 truncate">{chat.lastMessage}</p>
                        {chat.unreadCount > 0 && (
                          <span className="bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full min-w-[20px] text-center">
                            {chat.unreadCount}
                          </span>
                        )}
                      </div>
                      
                      {chat.type === 'group' && (
                        <div className="flex items-center space-x-1 mt-1">
                          <i className="ri-group-line text-blue-300 text-xs"></i>
                          <span className="text-xs text-blue-300">{chat.participants?.length || 0} membros</span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* New Chat Button */}
          <div className="p-4 border-t border-blue-700/50">
            <button
              onClick={() => setShowNewChatModal(true)}
              className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all whitespace-nowrap cursor-pointer"
            >
              <i className="ri-add-line mr-2"></i>
              Nova Conversa
            </button>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="bg-blue-900/80 backdrop-blur-xl border-b border-blue-700/50 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img src={currentChat?.avatar_url || 'https://readdy.ai/api/search-image?query=chat%20avatar&width=48&height=48&seq=header&orientation=squarish'} alt={currentChat?.name} className="w-12 h-12 rounded-full" />
                      {currentChat?.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-blue-900 rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <h2 className="font-semibold text-white">{currentChat?.name}</h2>
                      <div className="flex items-center space-x-2 text-sm text-blue-200">
                        {currentChat?.type === 'group' ? (
                          <span>{currentChat.participants?.length || 0} membros</span>
                        ) : (
                          <span>{currentChat?.isOnline ? 'Online' : 'Offline'}</span>
                        )}
                        {isTyping && (
                          <span className="text-blue-300">• digitando...</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-blue-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                      <i className="ri-phone-line text-xl"></i>
                    </button>
                    <button className="p-2 text-blue-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                      <i className="ri-video-line text-xl"></i>
                    </button>
                    <button className="p-2 text-blue-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                      <i className="ri-information-line text-xl"></i>
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 bg-gradient-to-b from-transparent to-blue-900/20">
                {messages.map(renderMessage)}
                <div ref={messagesEndRef}></div>
              </div>

              {/* Message Input */}
              <div className="bg-blue-900/80 backdrop-blur-xl border-t border-blue-700/50 p-4">
                <div className="flex items-end space-x-3">
                  {/* Attach Button */}
                  <div className="relative">
                    <button
                      onClick={() => setShowAttachMenu(!showAttachMenu)}
                      className="p-3 text-blue-200 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                    >
                      <i className="ri-attachment-line text-xl"></i>
                    </button>
                    
                    {showAttachMenu && (
                      <div className="absolute bottom-full left-0 mb-2 bg-blue-800/90 backdrop-blur-xl rounded-xl shadow-lg border border-blue-600/50 p-2 min-w-[200px]">
                        <button
                          onClick={() => handleFileUpload('image')}
                          className="w-full flex items-center space-x-3 p-3 hover:bg-white/10 rounded-lg transition-colors text-left"
                        >
                          <i className="ri-image-line text-purple-400 text-xl"></i>
                          <span className="font-medium text-white">Imagem</span>
                        </button>
                        <button
                          onClick={() => handleFileUpload('video')}
                          className="w-full flex items-center space-x-3 p-3 hover:bg-white/10 rounded-lg transition-colors text-left"
                        >
                          <i className="ri-video-line text-red-400 text-xl"></i>
                          <span className="font-medium text-white">Vídeo</span>
                        </button>
                        <button
                          onClick={() => handleFileUpload('document')}
                          className="w-full flex items-center space-x-3 p-3 hover:bg-white/10 rounded-lg transition-colors text-left"
                        >
                          <i className="ri-file-text-line text-blue-400 text-xl"></i>
                          <span className="font-medium text-white">Documento</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Message Input */}
                  <div className="flex-1 relative">
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Digite sua mensagem..."
                      className="w-full px-4 py-3 bg-white/10 text-white placeholder-blue-200 rounded-2xl focus:ring-2 focus:ring-blue-400 focus:bg-white/20 transition-all resize-none border border-white/20"
                      rows={1}
                      style={{ minHeight: '48px', maxHeight: '120px' }}
                    />
                    
                    <button
                      onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-200 hover:text-white transition-colors"
                    >
                      <i className="ri-emotion-line text-xl"></i>
                    </button>
                  </div>

                  {/* Send/Voice Button */}
                  {message.trim() ? (
                    <button
                      onClick={handleSendMessage}
                      className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full hover:from-blue-600 hover:to-indigo-700 transition-all whitespace-nowrap cursor-pointer"
                    >
                      <i className="ri-send-plane-line text-xl"></i>
                    </button>
                  ) : (
                    <button
                      onClick={() => setIsRecording(!isRecording)}
                      className={`p-3 rounded-full transition-all ${
                        isRecording 
                          ? 'bg-red-500 text-white animate-pulse' 
                          : 'bg-white/10 text-blue-200 hover:bg-white/20 hover:text-white'
                      }`}
                    >
                      <i className="ri-mic-line text-xl"></i>
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gradient-to-b from-transparent to-blue-900/20">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <i className="ri-chat-3-line text-white text-4xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Selecione uma conversa</h3>
                <p className="text-blue-200">Escolha um chat da lista para começar a conversar</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* New Chat Modal */}
      {showNewChatModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-blue-800/95 backdrop-blur-xl rounded-3xl max-w-md w-full p-6 border border-blue-600/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Nova Conversa</h3>
              <button
                onClick={() => setShowNewChatModal(false)}
                className="p-2 text-blue-200 hover:text-white rounded-lg transition-colors"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-blue-200 mb-2">Tipo de Conversa</label>
                <div className="flex space-x-3">
                  <button className="flex-1 p-3 border-2 border-blue-400/50 bg-blue-500/20 text-blue-200 rounded-xl font-medium">
                    <i className="ri-user-line mr-2"></i>
                    Privada
                  </button>
                  <button className="flex-1 p-3 border-2 border-white/20 text-blue-200 rounded-xl font-medium hover:bg-white/10">
                    <i className="ri-group-line mr-2"></i>
                    Grupo
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-200 mb-2">Buscar Usuários</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Digite o nome do usuário..."
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder-blue-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:bg-white/20"
                  />
                  <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-200"></i>
                </div>
              </div>

              <div className="max-h-60 overflow-y-auto">
                <div className="space-y-2">
                  {/* Lista de usuários disponíveis */}
                  {[
                    { name: 'Roberto Silva', role: 'Desenvolvedor', avatar: 'https://readdy.ai/api/search-image?query=professional%20man%20developer%20programmer&width=50&height=50&seq=dev1&orientation=squarish' },
                    { name: 'Fernanda Costa', role: 'Designer', avatar: 'https://readdy.ai/api/search-image?query=professional%20woman%20designer%20creative&width=50&height=50&seq=des1&orientation=squarish' },
                    { name: 'Lucas Santos', role: 'Analista', avatar: 'https://readdy.ai/api/search-image?query=professional%20man%20analyst%20business&width=50&height=50&seq=ana1&orientation=squarish' }
                  ].map((user, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 hover:bg-white/10 rounded-lg cursor-pointer">
                      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                      <div className="flex-1">
                        <div className="font-medium text-white">{user.name}</div>
                        <div className="text-sm text-blue-200">{user.role}</div>
                      </div>
                      <button className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg">
                        <i className="ri-add-circle-line text-xl"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3 pt-4 border-t border-blue-600/50">
                <button
                  onClick={() => setShowNewChatModal(false)}
                  className="flex-1 px-4 py-3 text-blue-200 border border-white/20 rounded-xl font-medium hover:bg-white/10 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={() => handleCreateChat(['user2'], 'Nova Conversa', 'private')}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all whitespace-nowrap cursor-pointer"
                >
                  Criar Conversa
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatSystem;
