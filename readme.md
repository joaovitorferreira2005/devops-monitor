# DevOps Monitor — UNISO
Projeto Integrador: Automação e Monitoramento de Aplicações Web com Práticas DevOps.

## Executar no VS Code
Requer Node.js 18 ou superior. Abra a pasta extraída e execute `npm start`. Acesse http://localhost:3000. Não há dependências externas.

## Testes
Em outro terminal, execute `npm test`. O teste verifica interface, saúde, falha HTTP 503, recuperação HTTP 200, métricas, logs e rota inexistente.

## Docker
Com Docker Desktop em execução: `docker build -t devops-monitor .` e `docker run --rm -p 3001:3000 devops-monitor`. Acesse http://localhost:3001.

## GitHub e CI/CD
Crie um repositório vazio no GitHub e execute `git init`, `git add .`, `git commit -m "Projeto DevOps"`, `git branch -M main`, `git remote add origin URL_DO_REPOSITORIO`, `git push -u origin main`. A aba Actions executa testes, build Docker e implantação temporária no runner, com validação HTTP. Não é uma hospedagem permanente. Link do repositório: preencher após publicação.

## Arquivos
- server.js: servidor HTTP, health check, métricas reais e logs em memória.
- public/index.html: dashboard e controles de falha/recuperação.
- tests/server.test.js: teste automatizado de integração.
- package.json: comandos de execução e testes.
- Dockerfile: imagem e health check do container.
- .github/workflows/ci.yml: pipeline de CI e implantação temporária.
- .gitignore e .dockerignore: exclusões de arquivos.
- evidencias/: saída dos testes locais e local para adicionar prints.

## Demonstração
Abra o dashboard, clique em Simular falha, observe HTTP 503 e logs, clique em Restaurar serviço e observe HTTP 200. Mostre o resultado de npm test e, se executados, Docker e GitHub Actions.

## Limitações
Protótipo acadêmico local, sem autenticação, com logs voláteis e falha simulada apenas no endpoint de saúde. Não expor publicamente. Docker e GitHub Actions precisam ser validados em ambiente com acesso a essas ferramentas. Acrescente TAP e relatório preenchidos e evidências reais antes da entrega final.
