/**
 * Base de conhecimento que transforma cada funcionalidade informada pelo usuário
 * em uma especificação detalhada (objetivo, layout, componentes, comportamento,
 * estados, responsividade, acessibilidade e feedback visual).
 */

export interface FeatureSpec {
  title: string
  body: string
}

interface FeatureDefinition {
  keywords: string[]
  title: string
  build: () => string
}

const DEFINITIONS: FeatureDefinition[] = [
  {
    keywords: ['catálogo', 'catalogo', 'produtos', 'loja', 'e-commerce', 'ecommerce', 'vitrine'],
    title: 'Catálogo de Produtos',
    build: () => `**Objetivo:** exibir os produtos/serviços de forma clara e navegável, incentivando a descoberta.

- **Layout:** grade responsiva de cards (1 coluna no mobile, 2 no tablet, 3–4 no desktop) com barra de filtros no topo ou lateral.
- **Card de produto:** imagem com \`aspect-ratio\` fixo, nome, preço, tag de categoria e botão de ação (ver detalhes / adicionar).
- **Filtros e ordenação:** por categoria, faixa de preço e relevância, com atualização instantânea da grade.
- **Busca:** campo com debounce, destacando o termo pesquisado.
- **Interações:** hover eleva o card e revela ação secundária; clique abre página/modal de detalhes.
- **Estados:** \`loading\` com skeletons no formato dos cards; \`vazio\` com ilustração e CTA para limpar filtros; \`erro\` com opção de tentar novamente.
- **Responsividade:** filtros colapsam em um drawer no mobile.
- **Acessibilidade:** cada card é um link/botão com rótulo descritivo; imagens com \`alt\` real.`,
  },
  {
    keywords: ['agendamento', 'agenda', 'reserva', 'booking', 'marcar horário', 'marcar horario'],
    title: 'Agendamento',
    build: () => `**Objetivo:** permitir que o usuário reserve um horário sem fricção.

- **Fluxo:** seleção de serviço → escolha da data (calendário) → escolha do horário disponível → confirmação → feedback.
- **Calendário:** destaca datas disponíveis, desabilita datas passadas e sem vaga.
- **Grade de horários:** slots em botões; horário selecionado ganha destaque; slots ocupados ficam \`disabled\`.
- **Confirmação:** resumo com serviço, data, horário e dados de contato antes de finalizar.
- **Estados:** \`loading\` ao buscar disponibilidade; \`sucesso\` com confirmação clara; \`erro\` se o horário for tomado durante o processo.
- **Responsividade:** calendário e slots empilham no mobile.
- **Acessibilidade:** navegação por teclado no calendário, com \`aria-selected\` nos horários.`,
  },
  {
    keywords: ['pagamento', 'pagamentos', 'checkout', 'stripe', 'pix', 'cartão', 'cartao', 'assinatura'],
    title: 'Pagamentos e Checkout',
    build: () => `**Objetivo:** concluir a compra/assinatura com segurança e confiança.

- **Layout:** checkout em etapas (carrinho → dados → pagamento → confirmação) ou página única com resumo fixo.
- **Resumo do pedido:** itens, quantidades, subtotal, descontos e total sempre visíveis.
- **Formulário de pagamento:** validação em tempo real, máscaras de campo e selos de segurança.
- **Comportamento:** desabilitar o botão de pagar durante o processamento para evitar cobrança dupla.
- **Estados:** \`processando\` com spinner e mensagem; \`sucesso\` com recibo/confirmação; \`erro\` com motivo e ação de repetir.
- **Segurança:** validar preço e quantidade no servidor; nunca confiar apenas no cliente.
- **Acessibilidade:** mensagens de erro associadas aos campos via \`aria-describedby\`.`,
  },
  {
    keywords: ['login', 'autenticação', 'autenticacao', 'auth', 'cadastro', 'conta', 'usuário', 'usuario', 'registro'],
    title: 'Autenticação e Contas',
    build: () => `**Objetivo:** permitir acesso seguro e gestão de conta.

- **Telas:** login, cadastro, recuperação de senha e perfil.
- **Formulários:** validação inline, indicador de força de senha e mensagens claras.
- **Comportamento:** manter sessão, proteger rotas privadas e redirecionar após login.
- **Estados:** \`loading\` nos botões, \`erro\` para credenciais inválidas, \`sucesso\` com redirecionamento.
- **Segurança:** hashing de senha, sessões seguras e validação no servidor.
- **Acessibilidade:** rótulos explícitos, foco visível e suporte a gerenciadores de senha.`,
  },
  {
    keywords: ['dashboard', 'painel', 'admin', 'administrativo', 'gestão', 'gestao', 'relatório', 'relatorio', 'métricas', 'metricas'],
    title: 'Dashboard / Painel Administrativo',
    build: () => `**Objetivo:** centralizar métricas e gestão em uma interface legível.

- **Layout:** sidebar de navegação + área de conteúdo com cards de KPI no topo.
- **Componentes:** cards de métrica, gráficos (linha/barra/área), tabelas com paginação e filtros por período.
- **Interações:** filtros de data, ordenação de tabela e ações em massa.
- **Estados:** \`loading\` com skeletons; \`vazio\` para períodos sem dados; \`erro\` por seção.
- **Responsividade:** sidebar vira drawer; tabelas ganham scroll horizontal no mobile.
- **Acessibilidade:** tabelas com cabeçalhos semânticos e gráficos com resumo textual.`,
  },
  {
    keywords: ['whatsapp', 'contato', 'zap'],
    title: 'Integração com WhatsApp',
    build: () => `**Objetivo:** facilitar o contato direto via WhatsApp em pontos estratégicos.

- **Botão flutuante:** fixo no canto inferior, visível em todas as telas, com \`aria-label\`.
- **CTAs contextuais:** botão no Hero e após seções importantes (preços, serviços).
- **Mensagem pré-preenchida:** link \`https://wa.me/\` com texto inicial coerente com a seção de origem.
- **Comportamento:** abrir em nova aba; adaptar-se ao mobile (abre o app).
- **Feedback visual:** hover e leve animação de pulso no botão flutuante.
- **Acessibilidade:** rótulo claro e alvo de toque adequado (mínimo 44px).`,
  },
  {
    keywords: ['mapa', 'maps', 'localização', 'localizacao', 'endereço', 'endereco', 'google maps'],
    title: 'Localização com Mapa',
    build: () => `**Objetivo:** mostrar a localização física de forma clara.

- **Mapa embutido:** com marcador na posição correta e zoom adequado.
- **Bloco de endereço:** endereço completo, horário de funcionamento e botão "Como chegar".
- **Comportamento:** clique abre rota no app de mapas do dispositivo.
- **Estados:** \`loading\` do mapa com placeholder; \`erro\` com endereço textual como fallback.
- **Responsividade:** mapa e informações empilham no mobile.
- **Acessibilidade:** fornecer o endereço em texto além do mapa visual.`,
  },
  {
    keywords: ['blog', 'notícias', 'noticias', 'artigos', 'conteúdo', 'conteudo'],
    title: 'Blog / Conteúdo',
    build: () => `**Objetivo:** publicar e organizar conteúdo editorial.

- **Listagem:** cards com imagem de capa, título, resumo, autor e data.
- **Página do artigo:** tipografia legível, sumário, tempo de leitura e conteúdo relacionado.
- **Filtros:** por categoria e busca por termo.
- **Estados:** \`loading\` com skeletons; \`vazio\` para categorias sem posts.
- **Responsividade:** largura de leitura confortável (65–75 caracteres por linha).
- **SEO:** headings hierárquicos, meta description por artigo e Open Graph.`,
  },
  {
    keywords: ['notificação', 'notificacao', 'notificações', 'notificacoes', 'push', 'alerta'],
    title: 'Notificações',
    build: () => `**Objetivo:** informar o usuário sobre eventos relevantes.

- **Centro de notificações:** lista com título, descrição, horário e estado lido/não lido.
- **Toasts:** feedback imediato para ações (sucesso, erro, aviso).
- **Comportamento:** marcar como lida, marcar todas e limpar.
- **Estados:** \`vazio\` amigável; badge com contador de não lidas.
- **Acessibilidade:** toasts com \`role="status"\` e tempo de leitura suficiente.`,
  },
  {
    keywords: ['e-mail', 'email', 'newsletter', 'contato', 'formulário de contato', 'formulario de contato'],
    title: 'Envio de E-mails / Formulário de Contato',
    build: () => `**Objetivo:** capturar mensagens/leads e manter comunicação.

- **Formulário:** nome, e-mail, mensagem e consentimento, com validação inline.
- **Comportamento:** desabilitar envio durante o processo; limpar após sucesso.
- **Estados:** \`enviando\`, \`sucesso\` com confirmação e \`erro\` com opção de reenviar.
- **Anti-spam:** honeypot ou verificação leve.
- **Acessibilidade:** rótulos associados, foco no primeiro erro e mensagens claras.`,
  },
  {
    keywords: ['carrinho', 'cart'],
    title: 'Carrinho de Compras',
    build: () => `**Objetivo:** gerenciar itens antes da compra.

- **Painel/drawer do carrinho:** itens com imagem, quantidade editável, preço e subtotal.
- **Comportamento:** atualizar quantidade, remover item e recalcular total em tempo real.
- **Estados:** \`vazio\` com CTA para voltar ao catálogo; \`loading\` ao sincronizar.
- **Responsividade:** drawer lateral no desktop, tela cheia no mobile.
- **Acessibilidade:** botões de quantidade com rótulos e feedback de atualização.`,
  },
  {
    keywords: ['galeria', 'portfólio', 'portfolio', 'fotos', 'imagens'],
    title: 'Galeria / Portfólio',
    build: () => `**Objetivo:** exibir trabalhos e imagens com destaque visual.

- **Layout:** grade masonry ou uniforme com \`aspect-ratio\` consistente.
- **Lightbox:** visualização ampliada com navegação anterior/próximo.
- **Filtros:** por categoria/tipo de trabalho.
- **Estados:** \`loading\` com blur-up; \`vazio\` por categoria.
- **Performance:** lazy loading e imagens otimizadas.
- **Acessibilidade:** lightbox navegável por teclado com \`Esc\` para fechar.`,
  },
]

const GENERIC = (name: string): string =>
  `**Objetivo:** entregar "${name}" como parte central da experiência.

- **Layout:** seção dedicada com hierarquia visual clara e espaçamento generoso.
- **Componentes:** definir os elementos necessários para "${name}" com base no contexto do projeto.
- **Comportamento e interações:** ações principais evidentes, com feedback imediato.
- **Estados:** normal, hover, foco, carregamento, erro, sucesso e vazio.
- **Responsividade:** adaptar do desktop ao mobile mantendo a usabilidade.
- **Acessibilidade:** semântica correta, navegação por teclado e rótulos descritivos.`

export function buildFeatureSpecs(features: string[]): FeatureSpec[] {
  const used = new Set<string>()
  const specs: FeatureSpec[] = []

  for (const raw of features) {
    const feature = raw.trim()
    if (!feature) continue
    const normalized = feature
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')

    const match = DEFINITIONS.find(
      (d) =>
        !used.has(d.title) &&
        d.keywords.some((k) =>
          normalized.includes(k.normalize('NFD').replace(/[\u0300-\u036f]/g, '')),
        ),
    )

    if (match) {
      used.add(match.title)
      specs.push({ title: match.title, body: match.build() })
    } else {
      specs.push({ title: feature, body: GENERIC(feature) })
    }
  }

  return specs
}
