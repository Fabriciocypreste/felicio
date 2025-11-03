
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BrandKit = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('paleta');
  const [paletaCores, setPaletaCores] = useState([
    { nome: 'Azul Principal', hex: '#0056b3', uso: 'Cor primária da prefeitura' },
    { nome: 'Azul Claro', hex: '#4a90e2', uso: 'Elementos secundários' },
    { nome: 'Verde Vila Velha', hex: '#28a745', uso: 'Meio ambiente e saúde' },
    { nome: 'Laranja Energia', hex: '#fd7e14', uso: 'Destaque e call-to-action' },
    { nome: 'Cinza Neutro', hex: '#6c757d', uso: 'Textos e elementos neutros' }
  ]);
  const [novaCor, setNovaCor] = useState({ nome: '', hex: '#0056b3', uso: '' });

  const user = {
    name: 'Brand Manager',
    email: 'brand@vilavelha.es.gov.br',
    role: 'Gerente de Marca'
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-line', href: '/admin' },
    { id: 'art-generator', label: 'Gerador de Artes', icon: 'ri-palette-line', href: '/art-generator' },
    { id: 'video-generator', label: 'Gerador de Vídeos', icon: 'ri-video-line', href: '/video-generator', badge: 'NOVO' },
    { id: 'gallery', label: 'Galeria', icon: 'ri-image-line', href: '/gallery', badge: '24' },
    { id: 'templates', label: 'Templates', icon: 'ri-layout-line', href: '/templates' },
    { id: 'brand-kit', label: 'Kit da Marca', icon: 'ri-trademark-line', href: '/brand-kit' },
    { id: 'analytics', label: 'Relatórios', icon: 'ri-bar-chart-line', href: '/analytics' }
  ];

  const logos = [
    {
      id: 1,
      nome: 'Logo Principal',
      arquivo: 'logo-principal.svg',
      tamanho: '2.4 MB',
      uso: 'Uso geral em fundos claros',
      preview: 'https://vagaescolar.vilavelha.es.gov.br/assets/logo-93ce299a.svg'
    },
    {
      id: 2,
      nome: 'Logo Branca',
      arquivo: 'logo-branca.svg',
      tamanho: '2.1 MB',
      uso: 'Para fundos escuros',
      preview: 'https://vagaescolar.vilavelha.es.gov.br/assets/logo-93ce299a.svg'
    },
    {
      id: 3,
      nome: 'Logo Horizontal',
      arquivo: 'logo-horizontal.svg',
      tamanho: '1.8 MB',
      uso: 'Cabeçalhos e rodapés',
      preview: 'https://vagaescolar.vilavelha.es.gov.br/assets/logo-93ce299a.svg'
    }
  ];

  const fotografiasOficiais = [
    {
      id: 1,
      titulo: 'Prefeito Arnaldinho Borgo',
      arquivo: 'prefeito-oficial.jpg',
      categoria: 'Autoridades',
      descricao: 'Foto oficial do prefeito para uso institucional'
    },
    {
      id: 2,
      titulo: 'Vista Aérea da Praia da Costa',
      arquivo: 'praia-costa-aerea.jpg',
      categoria: 'Cidade',
      descricao: 'Vista panorâmica da principal praia de Vila Velha'
    },
    {
      id: 3,
      titulo: 'Convento da Penha',
      arquivo: 'convento-penha.jpg',
      categoria: 'Pontos Turísticos',
      descricao: 'Patrimônio histórico e cartão postal da cidade'
    },
    {
      id: 4,
      titulo: 'Centro de Vila Velha',
      arquivo: 'centro-cidade.jpg',
      categoria: 'Cidade',
      descricao: 'Vista do centro histórico e comercial'
    }
  ];

  const fontes = [
    {
      nome: 'Montserrat',
      tipo: 'Títulos e Destaques',
      peso: 'Bold, SemiBold',
      exemplo: 'Vila Velha - Cidade Histórica'
    },
    {
      nome: 'Open Sans',
      tipo: 'Textos Corridos',
      peso: 'Regular, Medium',
      exemplo: 'Prefeitura Municipal de Vila Velha trabalhando pelo desenvolvimento da cidade.'
    },
    {
      nome: 'Roboto',
      tipo: 'Interface Digital',
      peso: 'Regular, Medium, Bold',
      exemplo: 'Sistema SEMCOM - Comunicação Integrada'
    }
  ];

  const adicionarCor = () => {
    if (novaCor.nome && novaCor.hex && novaCor.uso) {
      setPaletaCores([...paletaCores, { ...novaCor }]);
      setNovaCor({ nome: '', hex: '#0056b3', uso: '' });
    }
  };

  const removerCor = (index: number) => {
    setPaletaCores(paletaCores.filter((_, i) => i !== index));
  };

  const handleFileUpload = (tipo: string) => {
    console.log(`Upload de ${tipo} solicitado`);
    // Implementar upload de arquivo
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative">
      {/* Background Image with Opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{
          backgroundImage: 'url(https://static.readdy.ai/image/df8cac4e7f634df43acfe72c95200b4a/523fd338a4c1084d3cbd9bc9bfd5e365.png)'
        }}
      ></div>

      {/* Header */}
      <header className="bg-blue-900/90 backdrop-blur-xl border-b border-blue-700/50 shadow-lg relative z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="w-12 h-12 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl p-2 shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                <img 
                  alt="Prefeitura de Vila Velha" 
                  className="w-full h-full object-contain" 
                  src="https://storagenopapercloud.blob.core.windows.net/public/temas/vila-velha/logo.png"
                />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">Kit da Marca</h1>
                <p className="text-blue-200 text-sm font-medium">Identidade Visual Oficial</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-white/10 transition-all duration-200 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                BM
              </div>
              <div className="text-left">
                <p className="font-semibold text-white text-sm">{user.name}</p>
                <p className="text-xs text-blue-200">{user.role}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex relative z-10">
        {/* Sidebar */}
        <aside className="w-64 bg-blue-900/80 backdrop-blur-xl border-r border-blue-700/50 min-h-screen">
          <div className="p-6">
            <nav className="space-y-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.href)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-xl transition-all duration-200 cursor-pointer group ${
                    item.id === 'brand-kit' 
                      ? 'bg-white/20 text-white border border-white/30' 
                      : 'hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <i className={`${item.icon} ${item.id === 'brand-kit' ? 'text-white' : 'text-blue-200 group-hover:text-white'} transition-colors`}></i>
                    <span className={`font-medium ${item.id === 'brand-kit' ? 'text-white' : 'text-blue-100 group-hover:text-white'} transition-colors`}>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-1 bg-white/20 text-white text-xs font-bold rounded-full">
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
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 mb-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl p-4">
                    <img 
                      alt="Prefeitura de Vila Velha" 
                      className="w-full h-full object-contain" 
                      src="https://storagenopapercloud.blob.core.windows.net/public/temas/vila-velha/logo.png"
                    />
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold mb-2">Kit da Marca Oficial</h1>
                    <p className="text-blue-100 text-lg">Identidade visual da Prefeitura de Vila Velha</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-blue-100">Última atualização</div>
                  <div className="font-semibold text-xl">{new Date().toLocaleDateString('pt-BR')}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-white/10 backdrop-blur-xl p-1 rounded-2xl mb-8 border border-white/20">
            {[
              { id: 'paleta', label: 'Paleta de Cores', icon: 'ri-palette-line' },
              { id: 'logos', label: 'Logos', icon: 'ri-image-line' },
              { id: 'fotos', label: 'Fotografias', icon: 'ri-camera-line' },
              { id: 'fontes', label: 'Tipografia', icon: 'ri-text' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 rounded-xl font-medium transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white shadow-lg'
                    : 'text-blue-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <i className={tab.icon}></i>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Paleta de Cores */}
          {activeTab === 'paleta' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-white">Paleta de Cores Oficial</h2>
                <button className="px-6 py-3 bg-gradient-to-r from-white to-blue-100 text-blue-900 rounded-2xl font-semibold hover:from-blue-50 hover:to-white transition-all duration-200 shadow-lg cursor-pointer whitespace-nowrap">
                  <i className="ri-download-line mr-2"></i>
                  Exportar Paleta
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Cores Existentes */}
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-lg">
                  <h3 className="text-xl font-bold text-white mb-6">Cores Cadastradas</h3>
                  <div className="space-y-6">
                    {paletaCores.map((cor, index) => (
                      <div key={index} className="flex items-center space-x-4 p-6 bg-white/5 rounded-2xl border border-white/10">
                        <div 
                          className="w-20 h-20 rounded-2xl border-4 border-white shadow-lg"
                          style={{ backgroundColor: cor.hex }}
                        ></div>
                        <div className="flex-1">
                          <h4 className="font-bold text-white text-lg">{cor.nome}</h4>
                          <p className="text-blue-200 font-mono text-lg">{cor.hex.toUpperCase()}</p>
                          <p className="text-blue-300 mt-2">{cor.uso}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button className="p-3 text-blue-200 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200 cursor-pointer">
                            <i className="ri-file-copy-line text-lg"></i>
                          </button>
                          <button 
                            onClick={() => removerCor(index)}
                            className="p-3 text-blue-200 hover:text-red-400 hover:bg-red-500/20 rounded-xl transition-all duration-200 cursor-pointer"
                          >
                            <i className="ri-delete-bin-line text-lg"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Adicionar Nova Cor */}
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-lg">
                  <h3 className="text-xl font-bold text-white mb-6">Adicionar Nova Cor</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-blue-100 mb-3">Nome da Cor</label>
                      <input
                        type="text"
                        value={novaCor.nome}
                        onChange={(e) => setNovaCor({...novaCor, nome: e.target.value})}
                        placeholder="Ex: Azul Institucional"
                        className="w-full px-4 py-3 bg-white/10 border border-white/30 text-white placeholder-blue-200 rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all duration-200"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-blue-100 mb-3">Cor</label>
                      <div className="flex items-center space-x-4">
                        <input
                          type="color"
                          value={novaCor.hex}
                          onChange={(e) => setNovaCor({...novaCor, hex: e.target.value})}
                          className="w-16 h-16 rounded-xl border-2 border-white/30 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={novaCor.hex}
                          onChange={(e) => setNovaCor({...novaCor, hex: e.target.value})}
                          className="flex-1 px-4 py-3 bg-white/10 border border-white/30 text-white placeholder-blue-200 rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 font-mono transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-blue-100 mb-3">Uso Recomendado</label>
                      <textarea
                        value={novaCor.uso}
                        onChange={(e) => setNovaCor({...novaCor, uso: e.target.value})}
                        placeholder="Descreva quando usar esta cor..."
                        rows={4}
                        className="w-full px-4 py-3 bg-white/10 border border-white/30 text-white placeholder-blue-200 rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 resize-none transition-all duration-200"
                      />
                    </div>

                    <button 
                      onClick={adicionarCor}
                      className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-lg cursor-pointer whitespace-nowrap"
                    >
                      <i className="ri-add-line mr-2"></i>
                      Adicionar Cor
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Logos */}
          {activeTab === 'logos' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-gray-900">Logos Oficiais</h2>
                <button 
                  onClick={() => handleFileUpload('logo')}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg shadow-blue-600/25 cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-upload-line mr-2"></i>
                  Enviar Logo
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {logos.map((logo) => (
                  <div key={logo.id} className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="aspect-video bg-gray-50 rounded-2xl mb-6 flex items-center justify-center p-6">
                      <img 
                        src={logo.preview} 
                        alt={logo.nome}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-bold text-gray-900 text-lg">{logo.nome}</h3>
                      <p className="text-gray-600">{logo.uso}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span className="font-mono">{logo.arquivo}</span>
                        <span className="font-semibold">{logo.tamanho}</span>
                      </div>
                    </div>
                    <div className="flex space-x-3 mt-6">
                      <button className="flex-1 px-4 py-3 bg-blue-50 text-blue-600 rounded-xl font-semibold hover:bg-blue-100 transition-all duration-200 cursor-pointer whitespace-nowrap">
                        <i className="ri-download-line mr-2"></i>
                        Baixar
                      </button>
                      <button className="flex-1 px-4 py-3 bg-gray-50 text-gray-600 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 cursor-pointer whitespace-nowrap">
                        <i className="ri-share-line mr-2"></i>
                        Compartilhar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fotografias */}
          {activeTab === 'fotos' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-gray-900">Fotografias Oficiais</h2>
                <button 
                  onClick={() => handleFileUpload('foto')}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg shadow-blue-600/25 cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-upload-line mr-2"></i>
                  Enviar Foto
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {fotografiasOficiais.map((foto) => (
                  <div key={foto.id} className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="aspect-video bg-gray-100 rounded-2xl mb-6 overflow-hidden">
                      <img 
                        src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28foto.descricao%20%20%20%20Vila%20Velha%20ES%20Brazil%20city%20view%29%7D&width=400&height=300&seq=foto${foto.id}&orientation=landscape`}
                        alt={foto.titulo}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-gray-900 text-lg">{foto.titulo}</h3>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full">{foto.categoria}</span>
                      </div>
                      <p className="text-gray-600">{foto.descricao}</p>
                      <p className="text-sm text-gray-500 font-mono">{foto.arquivo}</p>
                    </div>
                    <div className="flex space-x-3 mt-6">
                      <button className="flex-1 px-4 py-3 bg-blue-50 text-blue-600 rounded-xl font-semibold hover:bg-blue-100 transition-all duration-200 cursor-pointer whitespace-nowrap">
                        <i className="ri-download-line mr-2"></i>
                        Baixar
                      </button>
                      <button className="flex-1 px-4 py-3 bg-gray-50 text-gray-600 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 cursor-pointer whitespace-nowrap">
                        <i className="ri-share-line mr-2"></i>
                        Usar em Arte
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tipografia */}
          {activeTab === 'fontes' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-gray-900">Tipografia Oficial</h2>
                <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg shadow-blue-600/25 cursor-pointer whitespace-nowrap">
                  <i className="ri-download-line mr-2"></i>
                  Baixar Fontes
                </button>
              </div>

              <div className="space-y-8">
                {fontes.map((fonte, index) => (
                  <div key={index} className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-8 shadow-lg">
                    <div className="grid lg:grid-cols-2 gap-8 items-center">
                      <div>
                        <div className="flex items-center space-x-4 mb-4">
                          <h3 className="text-2xl font-bold text-gray-900">{fonte.nome}</h3>
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full">{fonte.tipo}</span>
                        </div>
                        <p className="text-gray-600 mb-6 text-lg">Peso: {fonte.peso}</p>
                        <div className="flex space-x-3">
                          <button className="px-6 py-3 bg-blue-50 text-blue-600 rounded-xl font-semibold hover:bg-blue-100 transition-all duration-200 cursor-pointer whitespace-nowrap">
                            <i className="ri-download-line mr-2"></i>
                            Baixar
                          </button>
                          <button className="px-6 py-3 bg-gray-50 text-gray-600 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 cursor-pointer whitespace-nowrap">
                            <i className="ri-external-link-line mr-2"></i>
                            Google Fonts
                          </button>
                        </div>
                      </div>
                      <div className="p-8 bg-gray-50/80 rounded-2xl">
                        <p 
                          className="text-2xl lg:text-3xl text-gray-900 leading-relaxed"
                          style={{ fontFamily: fonte.nome }}
                        >
                          {fonte.exemplo}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Guia de Uso */}
              <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Guia de Uso Tipográfico</h3>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center p-6 bg-blue-50/50 rounded-2xl">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <i className="ri-heading text-2xl text-white"></i>
                    </div>
                    <h4 className="font-bold text-gray-900 mb-3">Títulos Principais</h4>
                    <p className="text-gray-600">Use Montserrat Bold em tamanhos grandes para títulos de destaque e chamadas principais.</p>
                  </div>
                  <div className="text-center p-6 bg-green-50/50 rounded-2xl">
                    <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <i className="ri-paragraph text-2xl text-white"></i>
                    </div>
                    <h4 className="font-bold text-gray-900 mb-3">Textos Corridos</h4>
                    <p className="text-gray-600">Open Sans Regular é ideal para parágrafos e textos longos, garantindo boa leiturabilidade.</p>
                  </div>
                  <div className="text-center p-6 bg-purple-50/50 rounded-2xl">
                    <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <i className="ri-smartphone-line text-2xl text-white"></i>
                    </div>
                    <h4 className="font-bold text-gray-900 mb-3">Interface Digital</h4>
                    <p className="text-gray-600">Roboto é perfeita para botões, menus e elementos de interface do sistema.</p>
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

export default BrandKit;
