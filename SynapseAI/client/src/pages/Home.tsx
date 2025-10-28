import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight, Zap, Brain, Shield, Rocket } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg hidden sm:inline">SynapseAI</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              <button
                onClick={() => scrollToSection("features")}
                className="text-sm hover:text-cyan-400 transition-colors"
              >
                Recursos
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-sm hover:text-cyan-400 transition-colors"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="text-sm hover:text-cyan-400 transition-colors"
              >
                Preços
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-sm hover:text-cyan-400 transition-colors"
              >
                Contato
              </button>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">
                Começar Agora
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3">
              <button
                onClick={() => scrollToSection("features")}
                className="block w-full text-left py-2 hover:text-cyan-400 transition-colors"
              >
                Recursos
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left py-2 hover:text-cyan-400 transition-colors"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="block w-full text-left py-2 hover:text-cyan-400 transition-colors"
              >
                Preços
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left py-2 hover:text-cyan-400 transition-colors"
              >
                Contato
              </button>
              <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">
                Começar Agora
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-background to-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 animate-fade-in">
            <div className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full">
              <span className="text-cyan-400 text-sm font-semibold">
                ✨ Inteligência Artificial de Próxima Geração
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Transforme Seus Dados em{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                Insights Inteligentes
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              SynapseAI utiliza aprendizado de máquina avançado para processar e
              analisar dados complexos em tempo real, oferecendo soluções
              inteligentes para seu negócio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold h-12 px-8 flex items-center gap-2"
              >
                Comece Gratuitamente
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                className="h-12 px-8 border-cyan-500/30 hover:bg-cyan-500/10"
              >
                Ver Demo
              </Button>
            </div>

            {/* Hero Image Placeholder */}
            <div className="mt-12 rounded-lg overflow-hidden border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-600/5 aspect-video flex items-center justify-center">
              <div className="text-center">
                <Zap className="w-16 h-16 text-cyan-400 mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">
                  Visualização de Dashboard Interativo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-border"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Recursos Poderosos
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tudo que você precisa para transformar dados em decisões
              inteligentes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature Card 1 */}
            <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-transparent hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Análise Inteligente</h3>
              <p className="text-sm text-muted-foreground">
                Processamento avançado de dados com algoritmos de IA de ponta
              </p>
            </div>

            {/* Feature Card 2 */}
            <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-transparent hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Processamento Rápido</h3>
              <p className="text-sm text-muted-foreground">
                Resultados em tempo real com latência mínima
              </p>
            </div>

            {/* Feature Card 3 */}
            <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-transparent hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Segurança Total</h3>
              <p className="text-sm text-muted-foreground">
                Criptografia de ponta a ponta e conformidade com LGPD
              </p>
            </div>

            {/* Feature Card 4 */}
            <div className="p-6 rounded-lg border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-transparent hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                <Rocket className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Escalável</h3>
              <p className="text-sm text-muted-foreground">
                Cresce com seu negócio sem perda de performance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-cyan-500/5 border-t border-border"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold">
                Sobre a SynapseAI
              </h2>
              <p className="text-muted-foreground text-lg">
                Somos uma equipe de especialistas em inteligência artificial e
                ciência de dados, dedicados a criar soluções inovadoras que
                transformam negócios.
              </p>
              <p className="text-muted-foreground text-lg">
                Com mais de 10 anos de experiência em machine learning e
                processamento de dados, desenvolvemos tecnologias que ajudam
                empresas a tomar decisões mais inteligentes e rápidas.
              </p>
              <div className="space-y-4 pt-4">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Inovação Contínua</h4>
                    <p className="text-sm text-muted-foreground">
                      Pesquisa e desenvolvimento em IA de última geração
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Suporte 24/7</h4>
                    <p className="text-sm text-muted-foreground">
                      Equipe dedicada sempre pronta para ajudar
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Clientes Satisfeitos</h4>
                    <p className="text-sm text-muted-foreground">
                      Mais de 500 empresas confiam em nossas soluções
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-600/5 aspect-square flex items-center justify-center">
              <div className="text-center">
                <Brain className="w-20 h-20 text-cyan-400 mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">Imagem Corporativa</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-border"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Planos Simples e Transparentes
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Escolha o plano perfeito para suas necessidades
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Starter Plan */}
            <div className="p-8 rounded-lg border border-border bg-background hover:border-cyan-500/50 transition-all duration-300">
              <h3 className="text-xl font-bold mb-2">Starter</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Para pequenos projetos
              </p>
              <div className="mb-6">
                <span className="text-4xl font-bold">R$ 99</span>
                <span className="text-muted-foreground">/mês</span>
              </div>
              <Button
                variant="outline"
                className="w-full mb-6 border-cyan-500/30 hover:bg-cyan-500/10"
              >
                Começar
              </Button>
              <ul className="space-y-3">
                <li className="flex gap-2 text-sm">
                  <span className="text-cyan-400">✓</span>
                  <span>Até 10.000 requisições/mês</span>
                </li>
                <li className="flex gap-2 text-sm">
                  <span className="text-cyan-400">✓</span>
                  <span>Suporte por email</span>
                </li>
                <li className="flex gap-2 text-sm">
                  <span className="text-cyan-400">✓</span>
                  <span>1 usuário</span>
                </li>
              </ul>
            </div>

            {/* Professional Plan */}
            <div className="p-8 rounded-lg border-2 border-cyan-500/50 bg-gradient-to-br from-cyan-500/5 to-transparent hover:border-cyan-500 transition-all duration-300 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-cyan-500 text-black px-3 py-1 rounded-full text-xs font-bold">
                  POPULAR
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">Professional</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Para empresas em crescimento
              </p>
              <div className="mb-6">
                <span className="text-4xl font-bold">R$ 299</span>
                <span className="text-muted-foreground">/mês</span>
              </div>
              <Button className="w-full mb-6 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">
                Começar
              </Button>
              <ul className="space-y-3">
                <li className="flex gap-2 text-sm">
                  <span className="text-cyan-400">✓</span>
                  <span>Até 100.000 requisições/mês</span>
                </li>
                <li className="flex gap-2 text-sm">
                  <span className="text-cyan-400">✓</span>
                  <span>Suporte prioritário</span>
                </li>
                <li className="flex gap-2 text-sm">
                  <span className="text-cyan-400">✓</span>
                  <span>Até 5 usuários</span>
                </li>
                <li className="flex gap-2 text-sm">
                  <span className="text-cyan-400">✓</span>
                  <span>API avançada</span>
                </li>
              </ul>
            </div>

            {/* Enterprise Plan */}
            <div className="p-8 rounded-lg border border-border bg-background hover:border-cyan-500/50 transition-all duration-300">
              <h3 className="text-xl font-bold mb-2">Enterprise</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Para grandes organizações
              </p>
              <div className="mb-6">
                <span className="text-4xl font-bold">Customizado</span>
              </div>
              <Button
                variant="outline"
                className="w-full mb-6 border-cyan-500/30 hover:bg-cyan-500/10"
              >
                Contato
              </Button>
              <ul className="space-y-3">
                <li className="flex gap-2 text-sm">
                  <span className="text-cyan-400">✓</span>
                  <span>Requisições ilimitadas</span>
                </li>
                <li className="flex gap-2 text-sm">
                  <span className="text-cyan-400">✓</span>
                  <span>Suporte dedicado 24/7</span>
                </li>
                <li className="flex gap-2 text-sm">
                  <span className="text-cyan-400">✓</span>
                  <span>Usuários ilimitados</span>
                </li>
                <li className="flex gap-2 text-sm">
                  <span className="text-cyan-400">✓</span>
                  <span>SLA garantido</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-cyan-500/5 border-t border-border"
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Comece Agora
            </h2>
            <p className="text-muted-foreground">
              Preencha o formulário abaixo e nossa equipe entrará em contato em
              breve
            </p>
          </div>

          <form className="space-y-6 bg-background/50 p-8 rounded-lg border border-cyan-500/20">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Nome</label>
                <input
                  type="text"
                  placeholder="Seu nome"
                  className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-cyan-500/50 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-cyan-500/50 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Empresa</label>
              <input
                type="text"
                placeholder="Nome da sua empresa"
                className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-cyan-500/50 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Mensagem</label>
              <textarea
                placeholder="Conte-nos sobre seu projeto..."
                rows={5}
                className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-cyan-500/50 focus:outline-none transition-colors resize-none"
              />
            </div>

            <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-semibold h-12">
              Enviar Mensagem
            </Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold">SynapseAI</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Transformando dados em inteligência
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Recursos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Preços
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Segurança
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Sobre
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Contato
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Privacidade
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Termos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-sm text-muted-foreground">
                © 2024 SynapseAI. Todos os direitos reservados.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-muted-foreground hover:text-cyan-400 transition-colors"
                >
                  Twitter
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-cyan-400 transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-cyan-400 transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

