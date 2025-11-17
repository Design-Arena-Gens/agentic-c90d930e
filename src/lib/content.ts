export const rootCauses = [
  {
    id: 'company-mismatch',
    title: 'Informações comerciais inconsistentes',
    description:
      'Diferenças entre razão social, domínio, dados da conta e comprovantes criam dúvida sobre a legitimidade da empresa.',
    signals: [
      'Endereço ou telefone diferentes entre site, Merchant Center e documentos.',
      'Domínio recém-registrado ou sem presença corporativa clara.',
      'Políticas de devolução e contato de suporte ausentes ou incompletas.',
    ],
    fixes: [
      'Unificar CNPJ, razão social, endereço, telefones e e-mails em todos os pontos de contato.',
      'Adicionar página “Sobre a Empresa” com dados oficiais, fotos do time ou instalações e links para perfis sociais ativos.',
      'Criar políticas detalhadas de entrega, devolução, cancelamento e atendimento, visíveis no rodapé.',
      'Disponibilizar comprovante atualizado de endereço (conta de consumo, contrato social ou cartão CNPJ).',
    ],
  },
  {
    id: 'produto-incompleto',
    title: 'Informações de produto insuficientes',
    description:
      'Fichas incompletas ou divergências de preço/estoque indicam possível deturpação das ofertas.',
    signals: [
      'Produtos com preço no site diferente do feed.',
      'Uso de imagens genéricas sem variações obrigatórias.',
      'Descrição pobre ou que exagera benefícios sem comprovação.',
    ],
    fixes: [
      'Garantir sincronização automática entre ERP/e-commerce e feed de dados.',
      'Exibir informações chave (SKU, dimensões, composição, certificações) e reviews quando disponíveis.',
      'Utilizar imagens reais com fundo neutro e destacando variações.',
      'Manter estoque atualizado; pausar anúncios de itens fora de estoque imediatamente.',
    ],
  },
  {
    id: 'checkout-problematico',
    title: 'Experiência de checkout problemática',
    description:
      'Fluxos confusos, taxas escondidas ou métodos de pagamento fora do padrão sinalizam risco para o usuário final.',
    signals: [
      'Checkout redireciona para outro domínio sem SSL válido.',
      'Cálculo de frete e impostos apenas no passo final.',
      'Solicitação de dados sensíveis além do necessário para pagamento.',
    ],
    fixes: [
      'Manter todo o processo em domínio seguro com certificado ativo (HTTPS).',
      'Apresentar frete e prazos antes do carrinho ou no mínimo no primeiro passo.',
      'Oferecer pagamentos com provedores reconhecidos (ex.: Mercado Pago, Stripe, PayPal) e destacar selos de segurança.',
      'Criar página de FAQ sobre cobrança, parcelamento e contato pós-venda.',
    ],
  },
  {
    id: 'historico-suspeito',
    title: 'Histórico de reputação ou revisões negativas',
    description:
      'Contas suspensas anteriormente, denúncias ou ausência de presença digital oficial reduz credibilidade.',
    signals: [
      'Conta suspensa e recriada recentemente.',
      'Reclamações em massa em sites de avaliação ou redes sociais.',
      'Ausência de CNPJ válido ou empresa em situação cadastral irregular.',
    ],
    fixes: [
      'Resolver pendências de suporte com comprovações documentais antes de solicitar nova análise.',
      'Apresentar histórico de boas práticas (Selo Reclame Aqui, certificações, notas fiscais).',
      'Evitar criar múltiplas contas; se necessário, apresentar carta explicativa com histórico.',
      'Anexar prints de avaliações positivas e relatórios de satisfação.',
    ],
  },
]

export const auditChecklist = [
  {
    title: 'Base legal e cadastral',
    items: [
      'Validar situação cadastral do CNPJ no site da Receita Federal.',
      'Gerar e salvar cartão CNPJ em PDF atualizado.',
      'Separar comprovante de endereço com menos de 90 dias.',
      'Garantir que o domínio principal está em nome da empresa ou possui contrato de cessão.',
    ],
  },
  {
    title: 'Experiência do usuário',
    items: [
      'Testar navegação em desktop e mobile, garantindo responsividade.',
      'Disponibilizar política de privacidade, termos de uso, política de devolução e canal de contato visíveis no rodapé.',
      'Ativar chat, WhatsApp ou telefone com horário de atendimento divulgado.',
      'Inserir selo SSL e avisos de segurança próximos ao formulário de pagamento.',
    ],
  },
  {
    title: 'Consistência de oferta',
    items: [
      'Rodar auditoria de feed para checar atributos obrigatórios por categoria.',
      'Comparar preço do feed com o preço do site (incluindo promoções).',
      'Garantir que benefícios como brindes ou bônus estejam claramente descritos.',
      'Excluir produtos que não podem ser anunciados (restrições de política).',
    ],
  },
  {
    title: 'Comunicação com o Google',
    items: [
      'Documentar cronologia do problema: data da suspensão, ações executadas e resultados.',
      'Capturar prints do site mostrando páginas atualizadas.',
      'Redigir carta técnica explicando correções, com linguagem objetiva e evidências anexas.',
      'Abrir contato com o suporte Merchant Center citando ID da conta e anexando documentação.',
    ],
  },
]

export const objectionTemplates = [
  {
    title: 'Carta técnica pós-ajustes',
    body: `Olá equipe Google,

Atualizamos completamente nosso site para garantir total conformidade com as políticas de deturpação, conforme descrito nos tópicos abaixo:

1. Informações comerciais consistentes: {detalhes_curta}
2. Transparência de oferta: {detalhes_oferta}
3. Segurança de checkout: {detalhes_checkout}

Anexamos prints e documentos comprobatórios. Solicitamos gentilmente uma nova avaliação da conta Merchant Center {id_conta}.

Obrigado pelo suporte.`,
    tips: [
      'Substituir as chaves `{detalhes_*}` por bullets reais e objetivos.',
      'Adicionar links diretos para páginas do site com informações atualizadas.',
      'Evitar linguagem emocional; foque em fatos verificáveis.',
    ],
  },
  {
    title: 'Resposta para follow-up do suporte',
    body: `Olá,

Recebemos o retorno de vocês e implementamos as ações adicionais solicitadas. Segue resumo objetivo:

- Ajustes implementados: {ajustes}
- Evidências: {evidencias}
- Políticas específicas observadas: {politicas}

Permanecemos à disposição para qualquer outra validação necessária.

Atenciosamente.`,
    tips: [
      'Responder em até 24h para demonstrar comprometimento.',
      'Anexar prints comparativos antes/depois quando possível.',
      'Referenciar sempre o número do ticket original.',
    ],
  },
]

export const resourceLibrary = [
  {
    title: 'Política oficial de deturpação do Merchant Center',
    url: 'https://support.google.com/merchants/answer/6150127',
    description: 'Documento primário de referência com exemplos do que é considerado deturpação.',
  },
  {
    title: 'Checklist de qualidade do site Google Ads',
    url: 'https://support.google.com/adspolicy/answer/6020955',
    description:
      'Diretrizes para experiência pós-clique que se aplicam também ao Merchant Center.',
  },
  {
    title: 'Ferramenta de diagnóstico do feed',
    url: 'https://merchants.google.com/mc/diagnostics',
    description: 'Acesse diretamente o painel para identificar itens reprovados e motivos detalhados.',
  },
  {
    title: 'Central de políticas do Merchant Center',
    url: 'https://support.google.com/merchants/topic/7294605',
    description: 'Coleção completa de políticas e categorias sensíveis.',
  },
]

export const remediationTimeline = [
  {
    phase: 'D0 • Contenção imediata',
    description:
      'Identifique os produtos reprovados, pause campanhas e comunique stakeholders internos.',
    deliverables: [
      'Export do relatório de diagnósticos.',
      'Prints das páginas impactadas.',
      'Slack/email informando suspensão.',
    ],
  },
  {
    phase: 'D1-D2 • Auditoria acelerada',
    description:
      'Rodar checklist completo, corrigir inconsistências prioritárias e coletar evidências de antes/depois.',
    deliverables: [
      'Documento de auditoria preenchido.',
      'Planilha com divergências e owners.',
      'Biblioteca de prints atualizados.',
    ],
  },
  {
    phase: 'D3 • Submissão ao suporte',
    description:
      'Preparar carta técnica, anexar documentação e abrir chamado formal pelo Merchant Center.',
    deliverables: [
      'Carta técnica final em PDF.',
      'Ticket aberto com ID e prazo estimado.',
      'Agenda de follow-up definido com time interno.',
    ],
  },
  {
    phase: 'D4+ • Monitoramento e hardening',
    description:
      'Acompanhar respostas, realizar ajustes adicionais e implementar automações para evitar reincidência.',
    deliverables: [
      'Playbook de prevenção revisado.',
      'Alertas configurados (Search Console, feed, uptime).',
      'Relatório final para diretoria.',
    ],
  },
]

export const trustSignals = [
  {
    label: 'Cartão CNPJ em PDF visível na página de “Sobre nós”.',
    category: 'Confiança institucional',
  },
  {
    label: 'Depoimentos verificados com nome completo e data.',
    category: 'Prova social',
  },
  {
    label: 'Selo SSL com link para certificado emitido.',
    category: 'Segurança',
  },
  {
    label: 'Fotos reais da equipe ou da loja física.',
    category: 'Transparência',
  },
  {
    label: 'Widget de avaliação do Google ou Reclame Aqui.',
    category: 'Reputação',
  },
  {
    label: 'Página de acompanhamento de pedidos com login transparente.',
    category: 'Pós-venda',
  },
]
