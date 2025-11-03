
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative">
      {/* Background image with opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'url(https://static.readdy.ai/image/df8cac4e7f634df43acfe72c95200b4a/523fd338a4c1084d3cbd9bc9bfd5e365.png)'
        }}
      />

      {/* Navigation */}
      <nav className="bg-blue-900/90 backdrop-blur-xl border-b border-blue-700/50 fixed w-full z-50 shadow-lg shadow-blue-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <img 
                  alt="Prefeitura de Vila Velha" 
                  className="w-full h-full object-contain" 
                  src="https://storagenopapercloud.blob.core.windows.net/public/temas/vila-velha/logo.png"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Prefeitura</h1>
                <p className="text-xs text-blue-200">Vila Velha - ES</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#inicio" className="text-blue-200 hover:text-white font-medium transition-colors cursor-pointer">Início</a>
              <a href="#recursos" className="text-blue-200 hover:text-white font-medium transition-colors cursor-pointer">Recursos</a>
              <a href="#equipe" className="text-blue-200 hover:text-white font-medium transition-colors cursor-pointer">Equipe</a>
              <a href="#sobre" className="text-blue-200 hover:text-white font-medium transition-colors cursor-pointer">Sobre</a>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => navigate('/dashboard')}
                className="px-6 py-2.5 bg-gradient-to-r from-white to-blue-50 text-blue-900 rounded-xl font-medium hover:from-blue-50 hover:to-white transition-all duration-200 shadow-lg shadow-white/25 whitespace-nowrap cursor-pointer"
              >
                Acessar Sistema
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 relative z-10" id="inicio">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-semibold mb-6">
              <i className="ri-government-line mr-2"></i>
              Prefeitura de Vila Velha
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Sistema de Comunicação
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">Integrada</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-10">
              Plataforma completa para gestão de conteúdo, criação de artes e vídeos com IA e workflow colaborativo da Secretaria de Comunicação
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/dashboard')}
                className="px-8 py-4 bg-gradient-to-r from-white to-blue-50 text-blue-900 rounded-2xl font-semibold hover:from-blue-50 hover:to-white transition-all duration-200 shadow-xl shadow-white/25 whitespace-nowrap cursor-pointer transform hover:-translate-y-1"
              >
                <i className="ri-rocket-line mr-2"></i>
                Começar Agora
              </button>
              <button className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-2xl font-semibold hover:bg-white/30 transition-all duration-200 shadow-lg border border-white/30 whitespace-nowrap cursor-pointer">
                <i className="ri-play-circle-line mr-2"></i>
                Ver Demonstração
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mb-16 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {[
              { icon: 'ri-file-text-line', value: '1.245', label: 'Conteúdo Publicado', change: '+15%', color: 'blue' },
              { icon: 'ri-image-2-line', value: '846', label: 'Artes Geradas', change: '+28%', color: 'purple' },
              { icon: 'ri-video-line', value: '127', label: 'Vídeos Criados', change: '+89%', color: 'red' },
              { icon: 'ri-eye-line', value: '234.5k', label: 'Alcance Total', change: '+12%', color: 'emerald' },
              { icon: 'ri-heart-2-line', value: '45.2k', label: 'Engajamento', change: '+8%', color: 'pink' }
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-lg border border-white/20 hover:bg-white/20 hover:shadow-xl transition-all duration-300 text-center">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-${stat.color}-600/20 rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <i className={`${stat.icon} text-${stat.color}-600 text-xl sm:text-2xl`}></i>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-blue-200 text-xs sm:text-sm mb-2">{stat.label}</p>
                <div className="inline-flex items-center text-green-400 text-xs sm:text-sm font-semibold bg-green-500/20 px-2 py-1 rounded-full">
                  <i className="ri-arrow-up-line mr-1"></i>
                  {stat.change}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="recursos" className="pb-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-12 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Recursos Principais</h2>
            <p className="text-lg sm:text-xl text-blue-200 max-w-2xl mx-auto">
              Ferramentas essenciais para uma comunicação governamental eficiente
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-16">
            {[
              {
                icon: 'ri-edit-2-line',
                title: 'Gestão de Conteúdo',
                description: 'Editor inteligente com IA para criar matérias e releases profissionais',
                stats: { value: '142', label: 'Matérias Ativas', change: '+23%' },
                gradient: 'from-cyan-400 to-blue-600',
                route: '/content'
              },
              {
                icon: 'ri-palette-line',
                title: 'Gerador de Artes IA',
                description: 'Crie artes profissionais usando inteligência artificial avançada',
                stats: { value: '89', label: 'Artes Criadas', change: '+45%' },
                gradient: 'from-purple-400 to-pink-600',
                route: '/art-generator'
              },
              {
                icon: 'ri-video-line',
                title: 'Gerador de Vídeos IA',
                description: 'Crie vídeos profissionais com inteligência artificial',
                stats: { value: '67', label: 'Vídeos Criados', change: '+89%' },
                gradient: 'from-red-400 to-pink-600',
                route: '/video-generator'
              },
              {
                icon: 'ri-brain-line',
                title: 'Prompt Mestre IA',
                description: 'Gerador profissional de prompts para IAs de criação de imagens',
                stats: { value: '156', label: 'Prompts Gerados', change: '+67%' },
                gradient: 'from-indigo-400 to-purple-600',
                route: '/prompt-generator'
              },
              {
                icon: 'ri-folder-image-line',
                title: 'Banco de Mídia',
                description: 'Organize e gerencie todos os arquivos de mídia da comunicação',
                stats: { value: '2.4k', label: 'Arquivos', change: '+18%' },
                gradient: 'from-green-400 to-teal-600',
                route: '/media'
              },
              {
                icon: 'ri-share-line',
                title: 'Redes Sociais',
                description: 'Gerencie todas as redes sociais oficiais da prefeitura em um só lugar',
                stats: { value: '12.4k', label: 'Engajamento', change: '+32%' },
                gradient: 'from-orange-400 to-red-600',
                route: '/social'
              }
            ].map((resource, index) => (
              <div 
                key={index} 
                onClick={() => navigate(resource.route)}
                className="group relative bg-white/5 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/10 cursor-pointer transition-all duration-500 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:shadow-blue-500/20 hover:-rotate-1"
              >
                <div className="relative z-10">
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${resource.gradient} rounded-2xl p-3 sm:p-4 mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                    <i className={`${resource.icon} text-xl sm:text-2xl text-white`}></i>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 group-hover:text-blue-100 transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-blue-200 mb-6 leading-relaxed text-sm sm:text-base">
                    {resource.description}
                  </p>
                  <div className="bg-white/5 rounded-xl p-4 mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-white">{resource.stats.value}</div>
                        <div className="text-xs sm:text-sm text-blue-300">{resource.stats.label}</div>
                      </div>
                      <div className="text-green-400 text-xs sm:text-sm font-semibold bg-green-500/20 px-2 py-1 rounded-full">
                        <i className="ri-arrow-up-line mr-1"></i>
                        {resource.stats.change}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="equipe" className="py-20 bg-gradient-to-r from-blue-800/50 to-indigo-800/50 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Nossa Equipe</h2>
            <p className="text-lg sm:text-xl text-blue-200 max-w-2xl mx-auto">
              Profissionais dedicados trabalhando para uma comunicação eficiente
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                name: 'Marco Antonio Antolini',
                role: 'Subsecretário da Imprensa',
                image: 'https://readdy.ai/api/search-image?query=professional%20middle%20aged%20man%20in%20suit%20government%20official%20portrait%20with%20clean%20background%20for%20municipal%20communication%20secretary&width=400&height=400&seq=team1&orientation=squarish'
              },
              {
                name: 'Marco Valério Magalhães',
                role: 'Subsecretário de Marketing',
                image: 'https://readdy.ai/api/search-image?query=professional%20middle%20aged%20man%20in%20business%20attire%20marketing%20director%20portrait%20with%20clean%20background%20for%20government%20communication&width=400&height=400&seq=team2&orientation=squarish'
              },
              {
                name: 'Rodrigo Elias',
                role: 'Ass. Serviços Urbanos',
                image: 'https://readdy.ai/api/search-image?query=professional%20man%20in%20business%20clothing%20urban%20services%20assistant%20portrait%20with%20clean%20background%20for%20municipal%20administration&width=400&height=400&seq=team3&orientation=squarish'
              },
              {
                name: 'Angelo Beserra',
                role: 'Ass. Obras: Planejamento',
                image: 'https://readdy.ai/api/search-image?query=professional%20man%20in%20formal%20attire%20construction%20planning%20assistant%20portrait%20with%20clean%20background%20for%20government%20works%20department&width=400&height=400&seq=team4&orientation=squarish'
              }
            ].map((member, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/10 text-center hover:scale-105 transition-all duration-300">
                <div className="w-30 h-30 mx-auto mb-4 rounded-full overflow-hidden border-4 border-white/20">
                  <img 
                    alt={member.name}
                    className="w-full h-full object-cover object-top" 
                    src={member.image}
                  />
                </div>
                <h3 className="text-sm sm:text-lg font-bold text-white mb-2">{member.name}</h3>
                <p className="text-blue-200 text-xs sm:text-sm">{member.role}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-white/30 transition-all duration-200 border border-white/30 whitespace-nowrap cursor-pointer">
              <i className="ri-team-line mr-2"></i>
              Ver Equipe Completa
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 bg-gradient-to-r from-indigo-800/30 to-purple-800/30 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Sobre a SEMCOM</h2>
            <p className="text-lg sm:text-xl text-blue-200">
              Secretaria de Comunicação da Prefeitura de Vila Velha
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/20">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Nossa Missão</h3>
                <p className="text-blue-200 leading-relaxed text-sm sm:text-base">
                  A Secretaria de Comunicação (SEMCOM) da Prefeitura de Vila Velha tem como missão principal promover a transparência na gestão pública através de uma comunicação eficiente, clara e acessível com os cidadãos vila-velhenses.
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/20">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">O que Fazemos</h3>
                <div className="space-y-4">
                  {[
                    'Gestão da Comunicação Oficial',
                    'Relacionamento com a Imprensa', 
                    'Redes Sociais e Mídia Digital',
                    'Produção de Conteúdo'
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <i className="ri-check-double-line text-green-400 text-xl mt-1"></i>
                      <div>
                        <h4 className="text-white font-semibold text-sm sm:text-base">{item}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/20">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">Nossos Valores</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: 'ri-eye-line', label: 'Transparência', color: 'blue' },
                    { icon: 'ri-shield-check-line', label: 'Credibilidade', color: 'green' },
                    { icon: 'ri-rocket-line', label: 'Inovação', color: 'purple' },
                    { icon: 'ri-heart-line', label: 'Proximidade', color: 'red' }
                  ].map((value, index) => (
                    <div key={index} className="text-center p-4 bg-white/5 rounded-xl">
                      <i className={`${value.icon} text-2xl sm:text-3xl text-${value.color}-400 mb-2`}></i>
                      <h4 className="text-white font-semibold text-xs sm:text-sm">{value.label}</h4>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/20">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Contato</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-blue-200 text-sm sm:text-base">
                    <i className="ri-mail-line text-xl"></i>
                    <span>semcom@vilavelha.es.gov.br</span>
                  </div>
                  <div className="flex items-center space-x-3 text-blue-200 text-sm sm:text-base">
                    <i className="ri-phone-line text-xl"></i>
                    <span>(27) 3149-7000</span>
                  </div>
                  <div className="flex items-center space-x-3 text-blue-200 text-sm sm:text-base">
                    <i className="ri-map-pin-line text-xl"></i>
                    <span>Centro Administrativo - Vila Velha/ES</span>
                  </div>
                  <div className="flex items-center space-x-3 text-blue-200 text-sm sm:text-base">
                    <i className="ri-time-line text-xl"></i>
                    <span>Segunda a Sexta: 7h às 17h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-800 via-indigo-800 to-purple-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Pronto para revolucionar sua comunicação?
          </h2>
          <p className="text-lg sm:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Junte-se à equipe da SEMCOM e experimente o futuro da comunicação governamental
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/dashboard')}
              className="px-10 py-5 bg-white text-blue-900 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all duration-200 shadow-2xl hover:shadow-white/25 whitespace-nowrap cursor-pointer transform hover:-translate-y-1"
            >
              <i className="ri-rocket-line mr-3"></i>
              Começar Agora - É Grátis
            </button>
            <button 
              onClick={() => navigate('/admin')}
              className="px-10 py-5 bg-white/20 backdrop-blur-sm text-white rounded-2xl font-bold text-lg hover:bg-white/30 transition-all duration-200 shadow-lg border border-white/30 whitespace-nowrap cursor-pointer"
            >
              <i className="ri-settings-3-line mr-3"></i>
              Área Administrativa
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900/95 backdrop-blur-sm text-white py-12 border-t border-blue-800/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 flex items-center justify-center">
                  <img 
                    alt="Prefeitura de Vila Velha" 
                    className="w-full h-full object-contain" 
                    src="https://storagenopapercloud.blob.core.windows.net/public/temas/vila-velha/logo.png"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Prefeitura de Vila Velha</h3>
                  <p className="text-gray-400 text-sm">Secretaria de Comunicação</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4 text-sm sm:text-base">
                Sistema integrado de comunicação da Prefeitura Municipal de Vila Velha, desenvolvido para otimizar e modernizar todos os processos comunicacionais.
              </p>
              <div className="flex items-center space-x-2 text-blue-200 text-sm">
                <span>Made with</span>
                <a 
                  href="https://readdy.ai/?origin=logo" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-white transition-colors"
                >
                  Readdy
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#inicio" className="hover:text-white transition-colors cursor-pointer">Início</a></li>
                <li><a href="#recursos" className="hover:text-white transition-colors cursor-pointer">Recursos</a></li>
                <li><a href="#equipe" className="hover:text-white transition-colors cursor-pointer">Equipe</a></li>
                <li><button onClick={() => navigate('/dashboard')} className="hover:text-white transition-colors cursor-pointer">Dashboard</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center">
                  <i className="ri-mail-line mr-2"></i>
                  semcom@vilavelha.es.gov.br
                </li>
                <li className="flex items-center">
                  <i className="ri-phone-line mr-2"></i>
                  (27) 3149-7000
                </li>
                <li className="flex items-center">
                  <i className="ri-map-pin-line mr-2"></i>
                  Vila Velha - ES
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2025 Prefeitura Municipal de Vila Velha. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
