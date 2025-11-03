import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CMS = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [showEditor, setShowEditor] = useState(false);
  const [selectedPost, setSelectedPost] = useState<any>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-line' },
    { id: 'posts', label: 'Posts', icon: 'ri-article-line', count: 247 },
    { id: 'pages', label: 'Páginas', icon: 'ri-pages-line', count: 12 },
    { id: 'media', label: 'Mídia', icon: 'ri-image-2-line', count: '2.4k' },
    { id: 'users', label: 'Usuários', icon: 'ri-user-line', count: 25 },
    { id: 'menus', label: 'Menus', icon: 'ri-menu-line' },
    { id: 'themes', label: 'Temas', icon: 'ri-palette-line' },
    { id: 'plugins', label: 'Plugins', icon: 'ri-plug-line', count: 15 },
    { id: 'settings', label: 'Configurações', icon: 'ri-settings-line' }
  ];

  const posts = [
    {
      id: 1,
      title: 'Nova escola municipal inaugurada no bairro Aribiri',
      excerpt: 'Prefeito Arnaldinho Borgo inaugura moderna unidade de ensino com capacidade para 600 alunos...',
      status: 'Publicado',
      author: 'Marco Antolini',
      date: '2025-01-20',
      category: 'Educação',
      views: 1247,
      featured_image: 'https://readdy.ai/api/search-image?query=modern%20school%20building%20Vila%20Velha%20Brazil%20new%20municipal%20education%20facility%20children%20students&width=400&height=300&seq=post1&orientation=landscape'
    },
    {
      id: 2,
      title: 'Campanha de vacinação contra COVID-19 continua',
      excerpt: 'Unidades de saúde mantêm cronograma de imunização para diferentes faixas etárias...',
      status: 'Rascunho',
      author: 'Equipe SEMCOM',
      date: '2025-01-19',
      category: 'Saúde',
      views: 0,
      featured_image: 'https://readdy.ai/api/search-image?query=vaccination%20campaign%20health%20center%20Vila%20Velha%20medical%20professional%20healthcare%20public%20health&width=400&height=300&seq=post2&orientation=landscape'
    },
    {
      id: 3,
      title: 'Festival de Inverno movimenta centro histórico',
      excerpt: 'Evento cultural atrai milhares de visitantes com shows, gastronomia e artesanato local...',
      status: 'Agendado',
      author: 'Marco Valério',
      date: '2025-01-25',
      category: 'Cultura',
      views: 0,
      featured_image: 'https://readdy.ai/api/search-image?query=winter%20festival%20Vila%20Velha%20Brazil%20cultural%20event%20historic%20center%20music%20shows%20food&width=400&height=300&seq=post3&orientation=landscape'
    },
    {
      id: 4,
      title: 'Obras de revitalização da Praia da Costa avançam',
      excerpt: 'Projeto de modernização da orla inclui nova ciclovia, paisagismo e equipamentos de lazer...',
      status: 'Publicado',
      author: 'Angelo Beserra',
      date: '2025-01-18',
      category: 'Obras',
      views: 892,
      featured_image: 'https://readdy.ai/api/search-image?query=Praia%20da%20Costa%20Vila%20Velha%20beach%20revitalization%20construction%20urban%20development%20waterfront&width=400&height=300&seq=post4&orientation=landscape'
    }
  ];

  const pages = [
    {
      id: 1,
      title: 'Sobre a Prefeitura',
      slug: '/sobre',
      status: 'Publicado',
      template: 'page-about.php',
      lastModified: '2025-01-15'
    },
    {
      id: 2,
      title: 'Serviços Municipais',
      slug: '/servicos',
      status: 'Publicado',
      template: 'page-services.php',
      lastModified: '2025-01-12'
    },
    {
      id: 3,
      title: 'Transparência',
      slug: '/transparencia',
      status: 'Publicado',
      template: 'page-transparency.php',
      lastModified: '2025-01-10'
    }
  ];

  const mediaFiles = [
    {
      id: 1,
      name: 'prefeito-evento-cultural.jpg',
      type: 'image',
      size: '2.4 MB',
      uploaded: '2025-01-20',
      url: 'https://readdy.ai/api/search-image?query=mayor%20Vila%20Velha%20cultural%20event%20speech%20public%20ceremony%20government%20official&width=300&height=200&seq=media1&orientation=landscape'
    },
    {
      id: 2,
      name: 'logo-prefeitura-principal.png',
      type: 'image',
      size: '156 KB',
      uploaded: '2025-01-18',
      url: 'https://storagenopapercloud.blob.core.windows.net/public/temas/vila-velha/logo.png'
    },
    {
      id: 3,
      name: 'video-inauguracao-escola.mp4',
      type: 'video',
      size: '45.2 MB',
      uploaded: '2025-01-17',
      url: '#'
    }
  ];

  const users = [
    {
      id: 1,
      name: 'Marco Antonio Antolini',
      email: 'marco.antolini@vilavelha.es.gov.br',
      role: 'Administrador',
      lastLogin: '2025-01-20 14:30',
      status: 'Ativo'
    },
    {
      id: 2,
      name: 'Marco Valério Magalhães',
      email: 'marco.valerio@vilavelha.es.gov.br',
      role: 'Editor',
      lastLogin: '2025-01-20 11:15',
      status: 'Ativo'
    },
    {
      id: 3,
      name: 'Designer SEMCOM',
      email: 'designer@vilavelha.es.gov.br',
      role: 'Autor',
      lastLogin: '2025-01-19 16:45',
      status: 'Ativo'
    }
  ];

  const getStatusBadge = (status: string) => {
    const colors = {
      'Publicado': 'bg-green-100 text-green-800',
      'Rascunho': 'bg-yellow-100 text-yellow-800',
      'Agendado': 'bg-blue-100 text-blue-800',
      'Lixeira': 'bg-red-100 text-red-800'
    };

    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  const dashboardStats = [
    { title: 'Total de Posts', value: '247', change: '+12', icon: 'ri-article-line', color: 'blue' },
    { title: 'Páginas Ativas', value: '12', change: '+2', icon: 'ri-pages-line', color: 'green' },
    { title: 'Arquivos de Mídia', value: '2.4k', change: '+156', icon: 'ri-image-2-line', color: 'purple' },
    { title: 'Usuários Ativos', value: '25', change: '+3', icon: 'ri-user-line', color: 'orange' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-gray-200/50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-2 shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                <img 
                  alt="Prefeitura de Vila Velha" 
                  className="w-full h-full object-contain brightness-0 invert" 
                  src="https://storagenopapercloud.blob.core.windows.net/public/temas/vila-velha/logo.png"
                />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">CMS - Sistema de Gerenciamento</h1>
                <p className="text-gray-600 text-sm font-medium">Prefeitura de Vila Velha</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium">
                <i className="ri-add-line mr-2"></i>
                Novo Post
              </button>
              <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-100/80 transition-all duration-200 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                  AD
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 text-sm">Admin SEMCOM</p>
                  <p className="text-xs text-gray-600">Administrador</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white/90 backdrop-blur-xl border-r border-gray-200/50 min-h-screen">
          <div className="p-6">
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-xl transition-all duration-200 cursor-pointer group ${
                    activeSection === item.id 
                      ? 'bg-blue-100 text-blue-700 shadow-sm' 
                      : 'hover:bg-blue-50/80 text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <i className={`${item.icon} ${activeSection === item.id ? 'text-blue-600' : 'text-gray-600 group-hover:text-blue-600'} transition-colors`}></i>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {item.count && (
                    <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                      activeSection === item.id 
                        ? 'bg-blue-200 text-blue-800' 
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {item.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <main className="flex-1 p-8 overflow-auto">
          {activeSection === 'dashboard' && (
            <div className="space-y-8">
              {/* Welcome Section */}
              <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-200/50 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full -translate-y-32 translate-x-32 opacity-50"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-3">Dashboard CMS</h1>
                        <p className="text-gray-600 text-lg">Bem-vindo ao sistema de gerenciamento de conteúdo</p>
                      </div>
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                        <i className="ri-dashboard-line text-4xl text-white"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid lg:grid-cols-4 gap-6">
                {dashboardStats.map((stat, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300">
                    <div className={`w-12 h-12 bg-${stat.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                      <i className={`${stat.icon} text-${stat.color}-600 text-2xl`}></i>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                    <p className="text-gray-600 text-sm mb-2">{stat.title}</p>
                    <div className="flex items-center text-green-600 text-sm font-semibold">
                      <i className="ri-arrow-up-line mr-1"></i>
                      {stat.change} este mês
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200/50">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Posts Recentes</h3>
                  <div className="space-y-4">
                    {posts.slice(0, 4).map((post) => (
                      <div key={post.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className="w-12 h-12 rounded-lg overflow-hidden">
                          <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 text-sm truncate">{post.title}</h4>
                          <p className="text-gray-500 text-xs">{post.author} • {post.date}</p>
                        </div>
                        {getStatusBadge(post.status)}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200/50">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Atividade dos Usuários</h3>
                  <div className="space-y-4">
                    {users.slice(0, 4).map((user) => (
                      <div key={user.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {user.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 text-sm">{user.name}</h4>
                          <p className="text-gray-500 text-xs">Último acesso: {user.lastLogin}</p>
                        </div>
                        <span className="text-green-600 text-xs font-semibold">
                          {user.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'posts' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Posts</h2>
                  <p className="text-gray-600">Gerencie todos os posts do site</p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowEditor(true)}
                    className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium shadow-lg"
                  >
                    <i className="ri-add-line mr-2"></i>
                    Novo Post
                  </button>
                  <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium">
                    <i className="ri-filter-line mr-2"></i>
                    Filtros
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Post</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Autor</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Categoria</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Data</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Visualizações</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {posts.map((post) => (
                        <tr key={post.id} className="hover:bg-blue-50/30 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-4">
                              <div className="w-16 h-12 rounded-lg overflow-hidden">
                                <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <div className="font-medium text-gray-900 line-clamp-1">{post.title}</div>
                                <div className="text-gray-500 text-sm line-clamp-1">{post.excerpt}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-900">{post.author}</td>
                          <td className="px-6 py-4">
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                              {post.category}
                            </span>
                          </td>
                          <td className="px-6 py-4">{getStatusBadge(post.status)}</td>
                          <td className="px-6 py-4 text-gray-900">{post.date}</td>
                          <td className="px-6 py-4 text-gray-900">{post.views.toLocaleString()}</td>
                          <td className="px-6 py-4">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedPost(post);
                                  setShowEditor(true);
                                }}
                                className="text-blue-600 hover:text-blue-800 p-1"
                              >
                                <i className="ri-edit-line"></i>
                              </button>
                              <button className="text-green-600 hover:text-green-800 p-1">
                                <i className="ri-eye-line"></i>
                              </button>
                              <button className="text-red-600 hover:text-red-800 p-1">
                                <i className="ri-delete-bin-line"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'pages' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Páginas</h2>
                  <p className="text-gray-600">Gerencie as páginas do site</p>
                </div>
                <button className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-lg">
                  <i className="ri-add-line mr-2"></i>
                  Nova Página
                </button>
              </div>

              <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {pages.map((page) => (
                  <div key={page.id} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-semibold text-gray-900 text-lg">{page.title}</h3>
                      {getStatusBadge(page.status)}
                    </div>
                    <div className="space-y-2 text-sm text-gray-600 mb-6">
                      <div><strong>Slug:</strong> {page.slug}</div>
                      <div><strong>Template:</strong> {page.template}</div>
                      <div><strong>Modificado:</strong> {page.lastModified}</div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                        <i className="ri-edit-line mr-1"></i>
                        Editar
                      </button>
                      <button className="flex-1 px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium">
                        <i className="ri-eye-line mr-1"></i>
                        Visualizar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'media' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Biblioteca de Mídia</h2>
                  <p className="text-gray-600">Gerencie arquivos de imagem, vídeo e documentos</p>
                </div>
                <button className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors font-medium shadow-lg">
                  <i className="ri-upload-line mr-2"></i>
                  Upload de Arquivos
                </button>
              </div>

              <div className="grid lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                {mediaFiles.map((file) => (
                  <div key={file.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300">
                    <div className="aspect-video bg-gray-100 flex items-center justify-center">
                      {file.type === 'image' ? (
                        <img src={file.url} alt={file.name} className="w-full h-full object-cover" />
                      ) : (
                        <i className="ri-video-line text-6xl text-gray-400"></i>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 truncate">{file.name}</h3>
                      <div className="text-xs text-gray-500 space-y-1">
                        <div>Tipo: {file.type}</div>
                        <div>Tamanho: {file.size}</div>
                        <div>Upload: {file.uploaded}</div>
                      </div>
                      <div className="flex space-x-2 mt-4">
                        <button className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                          <i className="ri-edit-line mr-1"></i>
                          Editar
                        </button>
                        <button className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium">
                          <i className="ri-delete-bin-line"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'users' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Usuários</h2>
                  <p className="text-gray-600">Gerencie usuários e permissões</p>
                </div>
                <button className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium shadow-lg">
                  <i className="ri-user-add-line mr-2"></i>
                  Novo Usuário
                </button>
              </div>

              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Usuário</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Email</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Função</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Último Acesso</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-blue-50/30 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                {user.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                              </div>
                              <div className="font-medium text-gray-900">{user.name}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-900">{user.email}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                              user.role === 'Administrador' ? 'bg-red-100 text-red-800' :
                              user.role === 'Editor' ? 'bg-blue-100 text-blue-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-900">{user.lastLogin}</td>
                          <td className="px-6 py-4">
                            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                              {user.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex space-x-2">
                              <button className="text-blue-600 hover:text-blue-800 p-1">
                                <i className="ri-edit-line"></i>
                              </button>
                              <button className="text-orange-600 hover:text-orange-800 p-1">
                                <i className="ri-lock-line"></i>
                              </button>
                              <button className="text-red-600 hover:text-red-800 p-1">
                                <i className="ri-delete-bin-line"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-full max-w-6xl mx-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">
                {selectedPost ? 'Editar Post' : 'Novo Post'}
              </h3>
              <button
                onClick={() => {
                  setShowEditor(false);
                  setSelectedPost(null);
                }}
                className="text-gray-500 hover:text-gray-700 p-2"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Título do Post
                </label>
                <input
                  type="text"
                  defaultValue={selectedPost?.title || ''}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                  placeholder="Digite o título do post..."
                />
              </div>

              {/* Content Editor */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Conteúdo
                </label>
                <div className="border border-gray-300 rounded-xl overflow-hidden">
                  <div className="bg-gray-50 border-b border-gray-300 p-3 flex items-center space-x-2">
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50">
                      <i className="ri-bold"></i>
                    </button>
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50">
                      <i className="ri-italic"></i>
                    </button>
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50">
                      <i className="ri-underline"></i>
                    </button>
                    <div className="border-l border-gray-300 h-6 mx-2"></div>
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50">
                      <i className="ri-list-unordered"></i>
                    </button>
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50">
                      <i className="ri-list-ordered"></i>
                    </button>
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50">
                      <i className="ri-image-line"></i>
                    </button>
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50">
                      <i className="ri-link"></i>
                    </button>
                  </div>
                  <textarea
                    rows={12}
                    defaultValue={selectedPost?.excerpt || ''}
                    className="w-full p-4 focus:outline-none resize-none"
                    placeholder="Digite o conteúdo do post..."
                  />
                </div>
              </div>

              {/* Meta Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Categoria
                  </label>
                  <select 
                    defaultValue={selectedPost?.category || ''}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Selecione uma categoria</option>
                    <option value="Educação">Educação</option>
                    <option value="Saúde">Saúde</option>
                    <option value="Cultura">Cultura</option>
                    <option value="Obras">Obras</option>
                    <option value="Meio Ambiente">Meio Ambiente</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Status
                  </label>
                  <select 
                    defaultValue={selectedPost?.status || 'Rascunho'}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Rascunho">Rascunho</option>
                    <option value="Publicado">Publicado</option>
                    <option value="Agendado">Agendado</option>
                  </select>
                </div>
              </div>

              {/* Featured Image */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Imagem Destacada
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
                  <i className="ri-image-add-line text-4xl text-gray-400 mb-2 block"></i>
                  <p className="text-gray-600 mb-2">Clique para selecionar uma imagem ou arraste até aqui</p>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    Selecionar Imagem
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <button
                  onClick={() => {
                    setShowEditor(false);
                    setSelectedPost(null);
                  }}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
                >
                  Cancelar
                </button>
                <button className="px-6 py-3 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors font-medium">
                  Salvar Rascunho
                </button>
                <button className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium">
                  <i className="ri-save-line mr-2"></i>
                  {selectedPost ? 'Atualizar Post' : 'Publicar Post'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CMS;