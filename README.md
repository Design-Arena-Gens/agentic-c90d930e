# Merchant Center Expert

Aplicação web focada em resolver suspensões por deturpação no Google Merchant Center. O projeto oferece diagnóstico guiado, checklists operacionais, templates de comunicação e cronograma de remediação para acelerar a aprovação da conta.

## Tecnologias

- Next.js 14 (App Router + TypeScript)
- Tailwind CSS com design em modo escuro
- Componentes client-side para diagnóstico em tempo real

## Scripts

- `npm run dev` – inicia o servidor de desenvolvimento.
- `npm run build` – gera o build de produção.
- `npm run start` – sobe o servidor após o build.
- `npm run lint` – executa validação com ESLint.

## Estrutura de Conteúdo

- `src/lib/content.ts`: fonte única da verdade com causas raiz, checklists, templates e links úteis.
- `src/components/diagnostic-planner.tsx`: componente interativo de diagnóstico e priorização.
- `src/app/page.tsx`: landing page principal orquestrando os blocos do playbook.

## Deploy

- `npm run build` para validar localmente.
- `vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-c90d930e` para publicar em produção.

## Próximos passos sugeridos

- Conectar com planilhas Notion/Sheets via API para registrar auditorias.
- Adicionar exportação em PDF do plano de remediação.
- Criar versão em inglês para operações globais.
