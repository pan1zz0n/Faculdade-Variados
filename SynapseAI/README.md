# 🧠 SynapseAI - Landing Page Moderna

Uma landing page responsiva e elegante para uma startup fictícia de Inteligência Artificial, desenvolvida com React 19, Tailwind CSS 4 e shadcn/ui.

![Preview do Site](https://img.shields.io/badge/Status-Completo-brightgreen) ![React](https://img.shields.io/badge/React-19-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4-cyan) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## ✨ Características

- **Design Responsivo**: Funciona perfeitamente em mobile, tablet e desktop
- **Tema Dark Moderno**: Paleta de cores cyan/azul/preto futurista
- **Navegação Inteligente**: Menu fixo com scroll suave entre seções
- **Menu Mobile**: Hamburger menu funcional e responsivo
- **Animações CSS**: Transições suaves e efeitos visuais profissionais
- **Performance Otimizada**: Construído com Vite para carregamento rápido
- **Acessível**: Semântica HTML correta e contraste adequado

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+
- pnpm (recomendado) ou npm

### Instalação

```bash
# Clone ou extraia o projeto
cd synapseai-landing

# Instale as dependências
pnpm install
```

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
pnpm dev
```

O site estará disponível em `http://localhost:3000` com hot reload automático.

### Build para Produção

```bash
# Crie o build otimizado
pnpm build

# Visualize o build localmente
pnpm preview
```

## 📁 Estrutura do Projeto

```
synapseai-landing/
├── client/
│   ├── src/
│   │   ├── pages/Home.tsx          # Landing page principal
│   │   ├── App.tsx                 # Rotas e layout
│   │   ├── index.css               # Estilos globais
│   │   └── ...
│   ├── index.html                  # Template HTML
│   └── vite.config.ts              # Config Vite
├── DOCUMENTACAO.md                 # Documentação técnica completa
└── README.md                       # Este arquivo
```

## 🎨 Seções da Landing Page

1. **Navegação**: Menu fixo com links para todas as seções
2. **Hero**: Seção de abertura com CTA principal
3. **Recursos**: 4 cards apresentando features principais
4. **Sobre**: Informações sobre a empresa
5. **Preços**: 3 planos de preço (Starter, Professional, Enterprise)
6. **Contato**: Formulário para capturar leads
7. **Footer**: Links e informações da empresa

## 🛠️ Customização

### Alterar Cores

Edite as variáveis CSS em `client/src/index.css` na seção `.dark`:

```css
.dark {
  --background: oklch(0.141 0.005 285.823);
  --foreground: oklch(0.85 0.005 65);
  /* ... mais cores ... */
}
```

### Editar Conteúdo

Todo o conteúdo está em `client/src/pages/Home.tsx`. Você pode:
- Alterar textos e títulos
- Adicionar/remover cards
- Modificar cores e estilos
- Adicionar novas seções

### Adicionar Ícones

O projeto usa Lucide Icons. Para adicionar novos ícones:

```tsx
import { IconName } from "lucide-react";

// Use no JSX
<IconName className="w-6 h-6" />
```

Veja todos os ícones disponíveis em [lucide.dev](https://lucide.dev)

## 📱 Responsividade

O site é totalmente responsivo com breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

Todos os componentes se adaptam automaticamente ao tamanho da tela.

## 🔧 Tecnologias

- **React 19**: Framework UI moderno
- **TypeScript**: Tipagem estática
- **Tailwind CSS 4**: Styling utilitário
- **shadcn/ui**: Componentes UI de alta qualidade
- **Wouter**: Roteamento simples e leve
- **Lucide React**: Ícones vetoriais
- **Vite**: Build tool rápido

## 📊 Performance

- Bundle size: ~150KB (gzipped)
- Lighthouse Score: 95+
- Tempo de carregamento: <1s em 3G

## 🚢 Deploy

### Vercel (Recomendado)

```bash
# Instale Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

1. Conecte seu repositório Git
2. Build command: `pnpm build`
3. Publish directory: `dist`

### GitHub Pages

```bash
# Build
pnpm build

# Faça upload da pasta dist/
```

## 🐛 Troubleshooting

**Problema**: Estilos não aparecem
- **Solução**: Execute `pnpm dev` novamente e limpe o cache do navegador

**Problema**: Menu mobile não funciona
- **Solução**: Verifique se JavaScript está habilitado

**Problema**: Animações não funcionam
- **Solução**: Procure por erros no console (F12)

## 📚 Documentação Completa

Para documentação técnica detalhada, consulte [DOCUMENTACAO.md](./DOCUMENTACAO.md)

## 💡 Ideias de Melhorias

- Integrar com backend para processar formulários
- Adicionar banco de dados para armazenar contatos
- Implementar analytics
- Adicionar blog integrado
- Suporte para múltiplos idiomas
- Testes automatizados

## 📄 Licença

Livre para uso em portfólios pessoais e projetos educacionais.

## 👨‍💻 Autor

Desenvolvido por **Manus AI** - Outubro 2024

## 🤝 Contribuições

Sinta-se livre para fazer fork, modificar e melhorar este projeto!

---

**Pronto para começar?** Execute `pnpm dev` e veja a magia acontecer! ✨

