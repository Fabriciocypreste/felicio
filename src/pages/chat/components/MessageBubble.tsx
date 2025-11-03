
import { useState } from 'react';

interface MessageBubbleProps {
  message: {
    id: number;
    senderId: number;
    senderName: string;
    senderAvatar: string;
    type: 'text' | 'image' | 'video' | 'audio' | 'document' | 'sticker' | 'gif';
    content: string;
    caption?: string;
    fileSize?: string;
    timestamp: string;
    status: 'sent' | 'delivered' | 'read';
    reactions: Array<{ emoji: string; userId: number; userName: string }>;
  };
  isCurrentUser: boolean;
  isGroupChat: boolean;
  currentUserId: number;
}

const MessageBubble = ({ message, isCurrentUser, isGroupChat, currentUserId }: MessageBubbleProps) => {
  const [showReactions, setShowReactions] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const getMessageStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <i className="ri-check-line text-gray-400 text-sm"></i>;
      case 'delivered':
        return <i className="ri-check-double-line text-gray-400 text-sm"></i>;
      case 'read':
        return <i className="ri-check-double-line text-blue-500 text-sm"></i>;
      default:
        return null;
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleReaction = (emoji: string) => {
    // Implementar lógica de reação
    console.log(`Reagiu com ${emoji} à mensagem ${message.id}`);
    setShowReactions(false);
  };

  const handleDownload = () => {
    // Implementar download do arquivo
    console.log(`Download do arquivo: ${message.content}`);
  };

  const renderMessageContent = () => {
    switch (message.type) {
      case 'text':
        return (
          <div className="whitespace-pre-wrap break-words">
            {message.content}
          </div>
        );

      case 'image':
        return (
          <div className="max-w-sm">
            <div className="relative">
              {!imageLoaded && (
                <div className="w-full h-48 bg-gray-200 animate-pulse rounded-lg flex items-center justify-center">
                  <i className="ri-image-line text-gray-400 text-2xl"></i>
                </div>
              )}
              <img 
                src={message.content} 
                alt="Imagem" 
                className={`rounded-lg max-w-full cursor-pointer transition-opacity ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(true)}
                onClick={() => {
                  // Abrir modal de visualização da imagem
                  console.log('Abrir imagem em tela cheia');
                }}
              />
            </div>
            {message.caption && (
              <div className="mt-2 text-sm">{message.caption}</div>
            )}
          </div>
        );

      case 'video':
        return (
          <div className="max-w-sm">
            <div className="relative rounded-lg overflow-hidden">
              <video 
                src={message.content}
                controls
                className="max-w-full"
                poster={message.content.replace('.mp4', '_thumbnail.jpg')}
              >
                Seu navegador não suporta o elemento de vídeo.
              </video>
            </div>
            {message.caption && (
              <div className="mt-2 text-sm">{message.caption}</div>
            )}
          </div>
        );

      case 'audio':
        return (
          <div className="flex items-center space-x-3 p-3 bg-gray-100 rounded-lg min-w-[250px]">
            <button className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
              <i className="ri-play-fill text-lg ml-0.5"></i>
            </button>
            <div className="flex-1">
              <div className="w-full h-2 bg-gray-300 rounded-full">
                <div className="h-2 bg-green-500 rounded-full" style={{ width: '30%' }}></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0:15</span>
                <span>0:47</span>
              </div>
            </div>
          </div>
        );

      case 'document':
        return (
          <div className="flex items-center space-x-3 p-4 bg-gray-100 rounded-lg min-w-[280px] max-w-sm">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <i className="ri-file-text-line text-2xl text-red-600"></i>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-gray-900 truncate">{message.content}</div>
              <div className="text-xs text-gray-500 flex items-center space-x-2">
                <span>{message.fileSize}</span>
                <span>•</span>
                <span>PDF</span>
              </div>
              {message.caption && (
                <div className="text-sm text-gray-600 mt-1">{message.caption}</div>
              )}
            </div>
            <button 
              onClick={handleDownload}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <i className="ri-download-line text-lg"></i>
            </button>
          </div>
        );

      case 'sticker':
        return (
          <div className="w-32 h-32">
            <img 
              src={message.content} 
              alt="Sticker" 
              className="w-full h-full object-contain"
            />
          </div>
        );

      case 'gif':
        return (
          <div className="max-w-xs">
            <img 
              src={message.content} 
              alt="GIF" 
              className="rounded-lg max-w-full"
            />
            {message.caption && (
              <div className="mt-2 text-sm">{message.caption}</div>
            )}
          </div>
        );

      default:
        return <div>Tipo de mensagem não suportado</div>;
    }
  };

  return (
    <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-4 group relative`}>
      {!isCurrentUser && isGroupChat && (
        <img 
          src={message.senderAvatar} 
          alt={message.senderName}
          className="w-8 h-8 rounded-full mr-3 mt-1 flex-shrink-0"
        />
      )}
      
      <div className="relative max-w-xs lg:max-w-md">
        <div 
          className={`${
            isCurrentUser 
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' 
              : 'bg-white text-gray-900 shadow-sm'
          } rounded-2xl px-4 py-2 relative`}
          onContextMenu={(e) => {
            e.preventDefault();
            setShowReactions(!showReactions);
          }}
        >
          {!isCurrentUser && isGroupChat && (
            <div className="text-xs font-medium text-green-600 mb-1">
              {message.senderName}
            </div>
          )}
          
          {renderMessageContent()}
          
          {/* Reactions */}
          {message.reactions && message.reactions.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {message.reactions.map((reaction, index) => (
                <span 
                  key={index}
                  className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                  title={reaction.userName}
                >
                  {reaction.emoji} 1
                </span>
              ))}
            </div>
          )}
          
          <div className={`flex items-center justify-between mt-1 ${
            isCurrentUser ? 'text-green-100' : 'text-gray-500'
          } text-xs`}>
            <span>{formatTime(message.timestamp)}</span>
            {isCurrentUser && (
              <div className="ml-2">
                {getMessageStatusIcon(message.status)}
              </div>
            )}
          </div>
        </div>

        {/* Quick Reactions */}
        {showReactions && (
          <div className="absolute top-0 right-0 transform -translate-y-full bg-white rounded-full shadow-lg border border-gray-200 p-2 flex space-x-1 z-10">
            {['👍', '❤️', '😂', '😮', '😢', '😡'].map((emoji) => (
              <button
                key={emoji}
                onClick={() => handleReaction(emoji)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-lg cursor-pointer"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Message Actions */}
      <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-0 right-0 transform translate-x-full flex space-x-1 ml-2">
        <button 
          onClick={() => setShowReactions(!showReactions)}
          className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          title="Reagir"
        >
          <i className="ri-emotion-line text-sm"></i>
        </button>
        <button 
          className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          title="Responder"
        >
          <i className="ri-reply-line text-sm"></i>
        </button>
        <button 
          className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          title="Encaminhar"
        >
          <i className="ri-share-forward-line text-sm"></i>
        </button>
        {isCurrentUser && (
          <button 
            className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
            title="Excluir"
          >
            <i className="ri-delete-bin-line text-sm"></i>
          </button>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
