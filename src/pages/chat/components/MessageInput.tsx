
import { useState, useRef, useEffect } from 'react';

interface MessageInputProps {
  message: string;
  onMessageChange: (message: string) => void;
  onSendMessage: () => void;
  onFileUpload: (type: string) => void;
  isRecording: boolean;
  onToggleRecording: () => void;
  disabled?: boolean;
}

const MessageInput = ({
  message,
  onMessageChange,
  onSendMessage,
  onFileUpload,
  isRecording,
  onToggleRecording,
  disabled = false
}: MessageInputProps) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const emojis = [
    '😀', '😂', '😍', '🥰', '😊', '😎', '🤔', '😮', '😢', '😡',
    '👍', '👎', '👏', '🙌', '🤝', '💪', '🙏', '❤️', '💙', '💚',
    '🔥', '⭐', '🎉', '🎊', '🚀', '💡', '⚡', '🌟', '✨', '💯'
  ];

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [message]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (message.trim() && !disabled) {
        onSendMessage();
      }
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    const textarea = textareaRef.current;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newMessage = message.substring(0, start) + emoji + message.substring(end);
      onMessageChange(newMessage);
      
      // Manter o foco e posicionar o cursor após o emoji
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + emoji.length, start + emoji.length);
      }, 0);
    }
    
    setShowEmojiPicker(false);
  };

  const attachmentOptions = [
    {
      type: 'image',
      label: 'Imagem',
      icon: 'ri-image-line',
      color: 'text-purple-500',
      accept: 'image/*'
    },
    {
      type: 'video',
      label: 'Vídeo',
      icon: 'ri-video-line',
      color: 'text-red-500',
      accept: 'video/*'
    },
    {
      type: 'audio',
      label: 'Áudio',
      icon: 'ri-mic-line',
      color: 'text-blue-500',
      accept: 'audio/*'
    },
    {
      type: 'document',
      label: 'Documento',
      icon: 'ri-file-text-line',
      color: 'text-green-500',
      accept: '.pdf,.doc,.docx,.txt,.xlsx,.pptx'
    },
    {
      type: 'contact',
      label: 'Contato',
      icon: 'ri-contacts-line',
      color: 'text-indigo-500',
      accept: ''
    },
    {
      type: 'location',
      label: 'Localização',
      icon: 'ri-map-pin-line',
      color: 'text-orange-500',
      accept: ''
    }
  ];

  const handleAttachmentClick = (option: any) => {
    if (option.type === 'contact') {
      // Implementar seleção de contato
      console.log('Selecionar contato');
    } else if (option.type === 'location') {
      // Implementar compartilhamento de localização
      console.log('Compartilhar localização');
    } else {
      onFileUpload(option.type);
    }
    setShowAttachMenu(false);
  };

  // Fechar menus quando clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.emoji-picker') && !target.closest('.emoji-button')) {
        setShowEmojiPicker(false);
      }
      if (!target.closest('.attach-menu') && !target.closest('.attach-button')) {
        setShowAttachMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="bg-white/80 backdrop-blur-xl border-t border-gray-200/50 p-4">
      <div className="flex items-end space-x-3">
        {/* Attach Button */}
        <div className="relative attach-menu">
          <button
            onClick={() => setShowAttachMenu(!showAttachMenu)}
            className={`p-3 rounded-full transition-all ${
              showAttachMenu 
                ? 'bg-blue-100 text-blue-600' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
            disabled={disabled}
          >
            <i className="ri-attachment-line text-xl"></i>
          </button>
          
          {showAttachMenu && (
            <div className="absolute bottom-full left-0 mb-2 bg-white rounded-2xl shadow-lg border border-gray-200 p-3 min-w-[220px] z-10">
              <div className="grid grid-cols-2 gap-2">
                {attachmentOptions.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAttachmentClick(option)}
                    className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-xl transition-colors text-left"
                    disabled={disabled}
                  >
                    <i className={`${option.icon} ${option.color} text-xl`}></i>
                    <span className="font-medium text-gray-900 text-sm">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Message Input Container */}
        <div className="flex-1 relative">
          <div className="relative bg-gray-100 rounded-2xl">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => onMessageChange(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={disabled ? "Carregando..." : "Digite sua mensagem..."}
              disabled={disabled}
              className="w-full px-4 py-3 pr-12 bg-transparent text-gray-900 placeholder-gray-500 rounded-2xl focus:ring-2 focus:ring-green-500 focus:bg-white transition-all resize-none border-none outline-none"
              rows={1}
              style={{ 
                minHeight: '48px', 
                maxHeight: '120px',
                lineHeight: '1.5'
              }}
            />
            
            {/* Emoji Button */}
            <button
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className={`emoji-button absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-lg transition-colors ${
                showEmojiPicker 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'
              }`}
              disabled={disabled}
            >
              <i className="ri-emotion-line text-xl"></i>
            </button>
          </div>

          {/* Character Counter */}
          {message.length > 4000 && (
            <div className="absolute -top-6 right-0 text-xs text-gray-500">
              {message.length}/5000
            </div>
          )}

          {/* Emoji Picker */}
          {showEmojiPicker && (
            <div className="emoji-picker absolute bottom-full right-0 mb-2 bg-white rounded-2xl shadow-lg border border-gray-200 p-4 w-80 z-10">
              <div className="grid grid-cols-10 gap-2 max-h-48 overflow-y-auto">
                {emojis.map((emoji, index) => (
                  <button
                    key={index}
                    onClick={() => handleEmojiSelect(emoji)}
                    className="w-8 h-8 flex items-center justify-center text-xl hover:bg-gray-100 rounded-lg transition-colors"
                    disabled={disabled}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEmojiSelect('👍')}
                    className="flex-1 p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                    disabled={disabled}
                  >
                    👍 Curtir
                  </button>
                  <button
                    onClick={() => handleEmojiSelect('❤️')}
                    className="flex-1 p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                    disabled={disabled}
                  >
                    ❤️ Amar
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Send/Voice Button */}
        {message.trim() ? (
          <button
            onClick={onSendMessage}
            disabled={disabled || message.length > 5000}
            className={`p-3 rounded-full transition-all ${
              disabled || message.length > 5000
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl'
            }`}
          >
            <i className="ri-send-plane-line text-xl"></i>
          </button>
        ) : (
          <button
            onClick={onToggleRecording}
            disabled={disabled}
            className={`p-3 rounded-full transition-all ${
              isRecording 
                ? 'bg-red-500 text-white animate-pulse shadow-lg' 
                : disabled
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <i className={`text-xl ${isRecording ? 'ri-stop-line' : 'ri-mic-line'}`}></i>
          </button>
        )}
      </div>

      {/* Recording Indicator */}
      {isRecording && (
        <div className="flex items-center justify-center space-x-3 mt-3 p-3 bg-red-50 border border-red-200 rounded-xl">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-red-700 font-medium">Gravando áudio...</span>
          <button
            onClick={onToggleRecording}
            className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
          >
            Parar
          </button>
        </div>
      )}

      {/* Typing Indicator */}
      {disabled && (
        <div className="flex items-center space-x-2 mt-2 text-gray-500 text-sm">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
          <span>Conectando...</span>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            // Processar arquivo selecionado
            console.log('Arquivo selecionado:', file);
          }
        }}
      />
    </div>
  );
};

export default MessageInput;
