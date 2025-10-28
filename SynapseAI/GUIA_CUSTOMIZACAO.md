# 🎨 Guia de Customização - SynapseAI Landing Page

Este guia fornece instruções passo a passo para customizar a landing page SynapseAI para suas necessidades específicas.

## 📋 Índice

1. [Alterar Informações Básicas](#alterar-informações-básicas)
2. [Customizar Cores](#customizar-cores)
3. [Modificar Conteúdo](#modificar-conteúdo)
4. [Adicionar Novas Seções](#adicionar-novas-seções)
5. [Integrar Imagens](#integrar-imagens)
6. [Customizar Animações](#customizar-animações)
7. [Adicionar Funcionalidades](#adicionar-funcionalidades)

---

## 🔧 Alterar Informações Básicas

### Nome da Empresa

Para alterar "SynapseAI" em todo o site:

1. Abra `client/src/pages/Home.tsx`
2. Procure por `SynapseAI` (aparece múltiplas vezes)
3. Substitua pelo nome da sua empresa

Locais principais:
- Logo e título na navegação
- Título principal do hero
- Nome no footer

### Logo

Para alterar o ícone do logo:

1. Abra `client/src/pages/Home.tsx`
2. Procure por `<Brain className="w-5 h-5 text-white" />`
3. Substitua `Brain` por outro ícone do Lucide:

```tsx
// Exemplos de ícones
import { Zap, Rocket, Star, Sparkles } from "lucide-react";

// Use assim
<Zap className="w-5 h-5 text-white" />
```

Veja todos os ícones em [lucide.dev](https://lucide.dev)

---

## 🎨 Customizar Cores

### Entendendo o Sistema de Cores

O projeto usa **OKLCH** (um espaço de cores perceptualmente uniforme):

```
oklch(luminância saturação hue)
```

- **Luminância**: 0 (preto) a 1 (branco)
- **Saturação**: 0 (sem cor) a 0.4 (muito colorido)
- **Hue**: 0-360 (ângulo da cor no círculo cromático)

### Alterar Tema Escuro

Edite `client/src/index.css` na seção `.dark`:

```css
.dark {
  --background: oklch(0.141 0.005 285.823);  /* Fundo principal */
  --foreground: oklch(0.85 0.005 65);        /* Texto principal */
  --card: oklch(0.21 0.006 285.885);         /* Fundo dos cards */
  --border: oklch(1 0 0 / 10%);              /* Bordas */
  /* ... mais cores ... */
}
```

### Exemplo: Mudar para Tema Roxo

```css
.dark {
  --background: oklch(0.12 0.008 280);       /* Roxo escuro */
  --foreground: oklch(0.95 0.01 280);        /* Roxo claro */
  --card: oklch(0.18 0.01 280);              /* Roxo médio */
  --border: oklch(1 0 0 / 15%);
}
```

### Exemplo: Mudar para Tema Verde

```css
.dark {
  --background: oklch(0.12 0.008 150);       /* Verde escuro */
  --foreground: oklch(0.95 0.01 150);        /* Verde claro */
  --card: oklch(0.18 0.01 150);              /* Verde médio */
  --border: oklch(1 0 0 / 15%);
}
```

### Alterar Cor de Destaque (Cyan)

A cor cyan é usada em botões, links e destaques. Para mudar:

1. Procure por `bg-cyan-500` em `Home.tsx`
2. Substitua por outra cor Tailwind:

```tsx
// De
<Button className="bg-cyan-500 hover:bg-cyan-600 ...">

// Para
<Button className="bg-blue-500 hover:bg-blue-600 ...">
```

Cores disponíveis: `blue`, `purple`, `pink`, `red`, `orange`, `yellow`, `green`, `teal`, `indigo`

---

## ✏️ Modificar Conteúdo

### Alterar Textos

Todos os textos estão em `client/src/pages/Home.tsx`. Procure e edite:

```tsx
// Título do Hero
<h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
  Transforme Seus Dados em{" "}
  <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
    Insights Inteligentes
  </span>
</h1>
```

### Alterar Descrição

```tsx
<p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
  SynapseAI utiliza aprendizado de máquina avançado para processar e
  analisar dados complexos em tempo real, oferecendo soluções
  inteligentes para seu negócio.
</p>
```

### Modificar Cards de Recursos

Cada card de recurso tem a seguinte estrutura:

```tsx
<div className="p-6 rounded-lg border border-cyan-500/20 ...">
  <div className="w-12 h-12 bg-cyan-500/20 rounded-lg ...">
    <Brain className="w-6 h-6 text-cyan-400" />
  </div>
  <h3 className="font-semibold text-lg mb-2">Análise Inteligente</h3>
  <p className="text-sm text-muted-foreground">
    Processamento avançado de dados com algoritmos de IA de ponta
  </p>
</div>
```

Para adicionar um novo card, copie a estrutura acima e modifique:
- Ícone (Brain, Zap, Shield, Rocket)
- Título
- Descrição

### Alterar Planos de Preço

Cada plano tem a seguinte estrutura:

```tsx
<div className="p-8 rounded-lg border border-border ...">
  <h3 className="text-xl font-bold mb-2">Starter</h3>
  <p className="text-muted-foreground text-sm mb-6">Para pequenos projetos</p>
  <div className="mb-6">
    <span className="text-4xl font-bold">R$ 99</span>
    <span className="text-muted-foreground">/mês</span>
  </div>
  <ul className="space-y-3">
    <li className="flex gap-2 text-sm">
      <span className="text-cyan-400">✓</span>
      <span>Até 10.000 requisições/mês</span>
    </li>
  </ul>
</div>
```

---

## ➕ Adicionar Novas Seções

### Estrutura Básica de uma Seção

```tsx
<section
  id="nova-secao"
  className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-border"
>
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">
        Título da Seção
      </h2>
      <p className="text-muted-foreground max-w-2xl mx-auto">
        Descrição da seção
      </p>
    </div>

    {/* Conteúdo aqui */}
  </div>
</section>
```

### Adicionar Link de Navegação

1. Abra `Home.tsx`
2. Procure pelo menu desktop:

```tsx
<button
  onClick={() => scrollToSection("features")}
  className="text-sm hover:text-cyan-400 transition-colors"
>
  Recursos
</button>
```

3. Adicione um novo botão:

```tsx
<button
  onClick={() => scrollToSection("nova-secao")}
  className="text-sm hover:text-cyan-400 transition-colors"
>
  Nova Seção
</button>
```

4. Repita para o menu mobile

### Exemplo: Adicionar Seção de Testimoniais

```tsx
<section
  id="testimonials"
  className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-cyan-500/5"
>
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">
        O Que Nossos Clientes Dizem
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Testimonial Card */}
      <div className="p-6 rounded-lg border border-cyan-500/20 bg-background/50">
        <p className="text-muted-foreground mb-4">
          "SynapseAI transformou completamente nosso processo de análise de dados."
        </p>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-cyan-500/20" />
          <div>
            <p className="font-semibold text-sm">João Silva</p>
            <p className="text-xs text-muted-foreground">CEO, TechCorp</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

---

## 🖼️ Integrar Imagens

### Adicionar Imagens Estáticas

1. Coloque a imagem em `client/public/`
2. Use em `Home.tsx`:

```tsx
<img
  src="/nome-da-imagem.png"
  alt="Descrição da imagem"
  className="w-full rounded-lg"
/>
```

### Substituir Placeholders

Os placeholders atuais usam ícones. Para substituir por imagens reais:

```tsx
// De (placeholder)
<div className="rounded-lg overflow-hidden border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-600/5 aspect-video flex items-center justify-center">
  <Zap className="w-16 h-16 text-cyan-400 mx-auto mb-4 opacity-50" />
</div>

// Para (imagem real)
<img
  src="/dashboard.png"
  alt="Dashboard SynapseAI"
  className="rounded-lg overflow-hidden border border-cyan-500/20 w-full"
/>
```

### Otimizar Imagens

Para melhor performance:

1. Comprima as imagens (use [TinyPNG](https://tinypng.com))
2. Use formatos modernos (WebP)
3. Defina dimensões explícitas

```tsx
<img
  src="/dashboard.webp"
  alt="Dashboard"
  width={800}
  height={600}
  className="w-full rounded-lg"
/>
```

---

## ✨ Customizar Animações

### Adicionar Nova Animação

Edite `client/src/index.css`:

```css
@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slide-in-left {
  animation: slideInLeft 0.6s ease-out;
}
```

### Usar Animação em Elemento

```tsx
<div className="animate-slide-in-left">
  Conteúdo com animação
</div>
```

### Alterar Duração de Animação

```css
/* Mais rápido (0.3s) */
.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}

/* Mais lento (1s) */
.animate-fade-in {
  animation: fadeIn 1s ease-out;
}
```

### Alterar Easing

```css
/* Linear */
animation: fadeIn 0.6s linear;

/* Ease-in */
animation: fadeIn 0.6s ease-in;

/* Ease-out */
animation: fadeIn 0.6s ease-out;

/* Ease-in-out */
animation: fadeIn 0.6s ease-in-out;

/* Custom cubic-bezier */
animation: fadeIn 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
```

---

## 🔌 Adicionar Funcionalidades

### Integrar Formulário com Backend

Para enviar dados do formulário:

```tsx
const [loading, setLoading] = useState(false);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: e.target.name.value,
        email: e.target.email.value,
        company: e.target.company.value,
        message: e.target.message.value,
      }),
    });

    if (response.ok) {
      // Sucesso
      console.log('Mensagem enviada!');
    }
  } catch (error) {
    console.error('Erro:', error);
  } finally {
    setLoading(false);
  }
};
```

### Adicionar Google Analytics

1. Instale o pacote:
```bash
pnpm add react-ga4
```

2. Configure em `App.tsx`:
```tsx
import GA4React from "react-ga4";

GA4React.initialize("G-XXXXXXXXXX");
```

### Adicionar Notificações

Use o Sonner (já instalado):

```tsx
import { toast } from "sonner";

// Sucesso
toast.success("Mensagem enviada com sucesso!");

// Erro
toast.error("Erro ao enviar mensagem");

// Info
toast.info("Informação importante");
```

### Adicionar Dark/Light Mode Toggle

1. Edite `App.tsx`:
```tsx
<ThemeProvider
  defaultTheme="dark"
  switchable  // Adicione isso
>
```

2. Use em um componente:
```tsx
import { useTheme } from "@/contexts/ThemeContext";

const { theme, toggleTheme } = useTheme();

<button onClick={toggleTheme}>
  {theme === 'dark' ? '☀️' : '🌙'}
</button>
```

---

## 🎯 Checklist de Customização

- [ ] Alterar nome da empresa
- [ ] Alterar logo/ícone
- [ ] Customizar cores (tema escuro)
- [ ] Editar textos principais
- [ ] Modificar recursos/features
- [ ] Ajustar planos de preço
- [ ] Adicionar imagens reais
- [ ] Criar novas seções
- [ ] Integrar formulário com backend
- [ ] Adicionar analytics
- [ ] Testar responsividade
- [ ] Deploy

---

## 📞 Precisa de Ajuda?

- Consulte a [DOCUMENTACAO.md](./DOCUMENTACAO.md) para detalhes técnicos
- Veja exemplos em [shadcn/ui](https://ui.shadcn.com)
- Explore ícones em [lucide.dev](https://lucide.dev)
- Cores OKLCH em [oklch.com](https://oklch.com)

---

**Divirta-se customizando! 🎨**

