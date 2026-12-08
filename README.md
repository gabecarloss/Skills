# 🧰 Skills

Coleção pessoal de skills para agentes de código (Claude Code, Codex, Cursor etc.) que testei e achei úteis.

**Legenda:** ⭐ recomendada (boa adoção e avaliação independente) · ✅ útil conforme o caso · 🧪 pouco avaliada, testar antes

> ⚠️ Instale sempre pelo repositório oficial listado aqui. Já foram encontradas cópias falsas de skills e plugins populares com malware.

## Índice

- [Resumo](#resumo)
- [Segurança](#segurança)
- [Frontend](#frontend)
- [Backend](#backend)
- [Testes](#testes)
- [Qualidade de código](#qualidade-de-código)
- [Workflow / Engenharia](#workflow--engenharia)
- [Vídeo](#vídeo)
- [Áudio](#áudio)
- [Kits completos](#kits-completos)

---

## Resumo

| Skill | Categoria | Para quê | Custo | Avaliação |
|---|---|---|---|---|
| Cloudflare Security Audit | Segurança | Auditoria de segurança a fundo | Grátis | ⭐ |
| Impeccable | Frontend | Revisar e refinar o design da UI | Grátis | ⭐ |
| Taste Skill | Frontend | UI premium sem cara de IA | Grátis | ⭐ |
| Web Design Guidelines | Frontend | Revisar UI contra boas práticas | Grátis | ⭐ |
| Apple Design (Emil Kowalski) | Frontend | Interfaces e animações fluidas estilo Apple na web | Grátis | ⭐ |
| Awesome DESIGN.md | Frontend | Design systems prontos para o agente seguir | Grátis | ✅ |
| Hallmark | Frontend | Gerar UI sem cara de IA | Grátis | ✅ |
| Image to Code | Frontend | Gera a imagem do design e depois o código | Grátis* | ✅ |
| Three.js Skills | Frontend | Código 3D correto | Grátis | ✅ |
| Playwright CLI | Testes | Agente controla o navegador para testar | Grátis | ⭐ |
| agent-browser | Testes | Agente controla o navegador (rápido, em Rust) | Grátis* | ⭐ |
| Ponytail | Qualidade | Menos código desnecessário | Grátis | ⭐ |
| Matt Pocock Skills | Workflow | TDD, diagnóstico, PRD | Grátis | ⭐ |
| Grilling (grill-me / grill-with-docs) | Workflow | Agente te interroga antes de codar | Grátis | ⭐ |
| find-skills | Workflow | Agente busca e instala skills para você | Grátis | ⭐ |
| Superpowers | Workflow | Processo de engenharia completo (brainstorm, TDD, debug, review) | Grátis | ⭐ |
| Graphify | Workflow | Mapa da base de código | Grátis* | ✅ |
| claude-mem | Workflow | Memória entre sessões do agente | Grátis* | ✅ |
| Skills do Remotion | Vídeo | Vídeo com React | Grátis* | ⭐ |
| HyperFrames | Vídeo | Vídeo com HTML | Grátis* | ⭐ |
| Lemo-Opuscar | Vídeo | Curtas-metragens feitos só com código, em dezenas de estilos | Grátis | ⭐ |
| FFmpeg Skill | Vídeo | Edição local com FFmpeg | Grátis | 🧪 |
| Claude Shorts | Vídeo | Cortes de vídeos longos | Grátis* | 🧪 |
| explainroo | Vídeo | Vídeos explicativos narrados | Grátis* | 🧪 |
| Ghost Editor | Vídeo | Reels de cabeça falante (Mac) | Grátis* | 🧪 |
| motion-video-kit | Vídeo | Comerciais para empresas | Grátis* | 🧪 |
| Motion Skills | Vídeo | Pacotes por tipo de vídeo | Grátis* | 🧪 |
| Awesome Claude Video Skills | Vídeo | Índice de skills de vídeo | Grátis | 🧪 |
| Earshot | Áudio | Efeitos sonoros por texto | Grátis | 🧪 |
| Real SFX | Áudio | Trilha sonora realista | Grátis | 🧪 |
| ECC | Kit completo | Sistema completo de agentes | Grátis | ✅ |
| Humanizer | Produtividade | Tira a "cara de IA" dos textos | Grátis | ⭐ |
| Obsidian Skills | Produtividade | Agente lê e escreve no seu vault do Obsidian | Grátis | ⭐ |
| teach (Matt Pocock) | Produtividade | Agente te ensina um tema ao longo de várias sessões | Grátis | ✅ |
| last30days | Produtividade | Pesquisa o que estão falando de um tema nos últimos 30 dias | Grátis* | ✅ |
| Corey Haines Marketing Skills | Marketing | Pacote com dezenas de skills de marketing | Grátis | ⭐ |
| Marketing Psychology | Marketing | Psicologia e vieses aplicados a marketing | Grátis | ✅ |

\* Tem partes opcionais pagas ou restrições. Veja os detalhes de cada uma.

---

## Segurança

### Cloudflare Security Audit ⭐
- **O que faz:** transforma o agente em um auditor de segurança focado em vulnerabilidades exploráveis e com impacto real. Roda em seis fases com subagentes isolados (reconhecimento, caça às falhas, validação, relatório, saída estruturada e verificação independente). Gera um relatório em JSON validado por schema, com achados conferidos por um agente que não participou da busca, o que reduz falsos positivos.
- **Quando usar:** para uma revisão de segurança a fundo de apps web, APIs, serviços, CLIs, bibliotecas ou daemons. Abra o agente no repositório e peça uma auditoria. Para uma checagem rápida antes de release, uma skill de checklist sai mais barata.
- **Atenção:** use só em código e sistemas seus ou que você tem autorização para auditar. Os resultados ficam fora do projeto, em `~/security-audit-skill/<repo>/run-N`.
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex, Copilot e outros
- **Instalar:** `npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit` (adicione `--global` para todos os projetos)
- **Repo:** [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) · MIT

---

## Frontend

### Impeccable ⭐
- **O que faz:** dá ao agente vocabulário e critério de designer para planejar, revisar e refinar interfaces. Cobre tipografia, cor, espaçamento, responsividade e interações, com mais de 20 comandos e um detector local de antipadrões visuais.
- **Quando usar:** para dar acabamento ou revisar uma UI existente, ou planejar uma nova. Comece com `/impeccable teach` (configura o contexto de design do projeto).
- **Comandos principais:** `shape` (planeja antes do código), `audit` e `critique` (avaliam), `polish` (refina), `document` (gera um DESIGN.md), `extract` (puxa componentes e tokens para o design system)
- **Custo:** grátis
- **Funciona em:** Claude Code, Cursor, Codex, Gemini CLI e outros
- **Instalar:** `npx skills add pbakaus/impeccable` (ou, no Claude Code, `/plugin marketplace add pbakaus/impeccable`)
- **Repo:** [pbakaus/impeccable](https://github.com/pbakaus/impeccable) · Apache-2.0

### Taste Skill ⭐
- **O que faz:** skill "anti-slop" de frontend que faz o agente entregar interfaces com cara de premium em vez de genéricas. Lê o briefing antes de desenhar e cobre layout, tipografia, cores, espaçamento e motion, com uma checagem final antes de entregar. Funciona com qualquer framework (React, Vue, Svelte etc.).
- **Quando usar:** em landing pages, portfólios e redesigns. Rende mais se você der referências, palavras de "vibe" e o público-alvo no pedido.
- **Taste x Impeccable x Hallmark:** as três atacam o mesmo problema. A Taste é a mais detalhada (o SKILL.md tem cerca de 1.200 linhas), por isso é mais lenta e cara: num teste independente, levou 13 turnos e US$ 2,28 contra 2 turnos e US$ 0,98 sem a skill. Escolha uma como principal.
- **Atenção:** a versão padrão (v2) é marcada como experimental. Para a original, instale `design-taste-frontend-v1`.
- **Custo:** grátis, sem chave de API
- **Requisitos:** Node 22+ e Chrome, Edge ou Chromium
- **Funciona em:** Claude Code, Codex, Cursor, Gemini CLI, Windsurf, Copilot e outros
- **Instalar:** `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`
- **Repo:** [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)

### Web Design Guidelines ⭐
- **O que faz:** skill da Vercel que revisa o código da sua interface contra as Web Interface Guidelines dela (acessibilidade, UX, hierarquia visual, interações, formulários). A cada revisão, baixa a versão mais recente das regras, lê os arquivos que você indicar e aponta os problemas no formato `arquivo:linha`.
- **Quando usar:** antes de publicar uma página, ou quando você pedir "revise minha UI", "cheque a acessibilidade" ou "audite o design". Se você não indicar arquivos, ela pergunta quais revisar.
- **Diferença para Impeccable e Taste:** essa só revisa e aponta problemas, não desenha nada. Combina bem com uma delas: uma cria, a outra confere.
- **Atenção:** precisa de internet, porque busca as regras atualizadas a cada uso.
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex, Cursor e outros
- **Instalar:** `npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines`
- **Repo:** [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) · MIT

### Apple Design (Emil Kowalski) ⭐
- **O que faz:** traduz para a web os princípios de interface e movimento que a Apple apresenta nas palestras da WWDC, principalmente a "Designing Fluid Interfaces". Cobre interfaces guiadas por gestos, animações com mola (spring) que podem ser interrompidas no meio, continuidade de velocidade e inércia ao soltar um arraste, consistência espacial, materiais translúcidos e profundidade, tipografia (tamanho óptico, espaçamento entre letras e linhas) e respeito ao modo de movimento reduzido. Tudo aplicado com CSS, Pointer Events, `requestAnimationFrame` e bibliotecas como Motion/Framer Motion.
- **Quando usar:** ao construir ou revisar interações como uma gaveta (sheet) arrastável, ações de deslizar, menus por gesto ou qualquer animação que precise parecer "física" e natural.
- **Atenção:** se for chamada sem uma pergunta concreta, ela só responde que está pronta, então já peça a interação que você quer. É para web: para apps nativos de iPhone e Mac, use a Apple HIG Skills.
- **Combina com:** as outras skills do mesmo autor, como `emil-design-eng` (a principal, sobre animação e design), `animate` (cria uma animação escolhendo curva e duração certas), `review-animations` e `improve-animations` (auditam as animações do projeto) e `pick-ui-library` (escolhe bibliotecas confiáveis em vez de reinventar componentes).
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex, Cursor e outros
- **Instalar:** `npx skills add https://github.com/emilkowalski/skills --skill apple-design` (ou o pacote inteiro com `npx skills@latest add emilkowalski/skills`)
- **Repo:** [emilkowalski/skills](https://github.com/emilkowalski/skills) · MIT

### Awesome DESIGN.md ✅
- **O que faz:** biblioteca com dezenas de arquivos DESIGN.md inspirados no visual de empresas conhecidas (Stripe, Linear, Vercel, Claude, Figma, IBM e outras). Um DESIGN.md é um arquivo Markdown na raiz do projeto com os tokens de design (cores, tipografia, espaçamento) e a filosofia visual, que o agente segue ao criar interfaces. Trocar o arquivo muda o estilo do resultado sem mudar o prompt.
- **Quando usar:** quando você quer um visual consistente e definido desde o início, em vez de deixar o agente escolher. Bom para MVPs, dashboards e landing pages.
- **Como usar:** escolha um estilo no repo (ou em getdesign.md), salve como `DESIGN.md` na raiz do projeto e peça ao agente algo como "construa esta página seguindo o DESIGN.md".
- **Atenção:** use como ponto de partida e adapte à sua marca. Copiar o visual de uma empresa real em um produto público pode gerar problema de marca.
- **Combina com:** Impeccable (`/impeccable document` gera um DESIGN.md do seu próprio projeto) e Web Design Guidelines (para revisar o resultado).
- **Custo:** grátis
- **Funciona em:** qualquer agente que leia arquivos do projeto (Claude Code, Cursor, Codex etc.)
- **Instalar:** nada a instalar, é só copiar o arquivo
- **Repo:** [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)

### Image to Code ✅
- **O que faz:** inverte a ordem normal. Antes de escrever código, o agente gera uma imagem do design da página, analisa essa imagem e só então implementa o frontend fiel a ela, mantendo layout, espaçamento, ordem das seções, tipografia e estilo dos componentes. Assim o resultado não descamba para layouts genéricos.
- **Quando usar:** em landing pages, hero sections e páginas onde a fidelidade visual importa mais que a velocidade.
- **Atenção:** apesar do nome, ela não transforma um print seu em código, e sim gera o design primeiro. A geração de imagem é obrigatória: sem um gerador de imagens disponível para o agente, ela só descreve o design e a qualidade cai. A skill foi escrita pensando no Codex, que já gera imagens. No Claude Code, você precisa conectar um gerador.
- **Combina com:** Taste Skill, do mesmo autor.
- **Custo:** grátis, mas o gerador de imagens pode ser pago
- **Funciona em:** Codex e Claude Code
- **Instalar:** `npx skills add https://github.com/Leonxlnx/taste-skill --skill image-to-code`
- **Repo:** [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (`skills/image-to-code-skill`) · MIT

### Hallmark ✅
- **O que faz:** impede que o agente gere interfaces com cara de "feitas por IA", evitando layouts, cores e tipografia genéricos. Traz 50 temas prontos.
- **Quando usar:** ao criar um app ou landing page nova, ou com os comandos `audit`, `redesign` e `study`.
- **Hallmark x Impeccable:** o Hallmark foca em gerar telas novas e o Impeccable em criticar e refinar. Dá para usar os dois, mas na maioria dos casos um basta.
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex, Cursor, OpenCode
- **Instalar/atualizar:** `npx skills add nutlope/hallmark`
- **Repo:** [Nutlope/hallmark](https://github.com/Nutlope/hallmark) · MIT

### Three.js Skills ✅
- **O que faz:** dá ao agente conhecimento preciso da API do Three.js (construtores, imports, padrões, performance) para ele parar de inventar código 3D. Dividido por tema: fundamentos, loaders (GLTF, Draco), animação, shaders, pós-processamento e interação.
- **Quando usar:** em projetos web com cenas 3D, modelos, shaders ou efeitos.
- **Custo:** grátis
- **Instalar:** clone o repo e copie a pasta `.claude/skills` para o seu projeto
- **Repo:** [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) · MIT

---

## Backend

_Nenhuma ainda._

---

## Testes

### Playwright CLI ⭐
- **O que faz:** skill oficial da Microsoft que ensina o agente a usar o `playwright-cli` para controlar um navegador de verdade: abrir páginas, clicar, preencher formulários, tirar screenshots, ler o console e as requisições de rede, e rodar código Playwright direto na página. A árvore de acessibilidade da página é salva em disco e o agente recebe só um resumo, o que gasta bem menos tokens que o Playwright MCP.
- **Quando usar:** para o agente testar o que acabou de construir (fluxos, formulários, validações), reproduzir bugs no navegador, conferir a UI visualmente ou automatizar tarefas em sites.
- **CLI x MCP:** os dois fazem a mesma coisa, mas a própria Microsoft fez o CLI pensando em agentes de código por ser mais econômico. Use um só e não instale os dois.
- **Custo:** grátis
- **Requisitos:** Node e um navegador instalado pelo Playwright (`npx playwright install chromium`)
- **Funciona em:** Claude Code, GitHub Copilot, Cursor e outros
- **Instalar:** `npm install -g @playwright/cli` e depois `playwright-cli install --skills` (instala no projeto atual). Também dá com `npx skills add https://github.com/microsoft/playwright-cli --skill playwright-cli`.
- **Repo:** [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli)

### agent-browser ⭐
- **O que faz:** CLI da Vercel, feita em Rust, para o agente controlar um Chrome de verdade: abrir páginas, clicar, preencher formulários, extrair texto e dados, tirar screenshots e esperar elementos. Em vez de ler o HTML bruto, o agente recebe uma "foto" da árvore de acessibilidade com referências curtas para cada elemento (`@e1`, `@e2`...) e usa essas referências para interagir, gastando cerca de 200 a 400 tokens por página. Não depende de Playwright nem Puppeteer.
- **Quando usar:** para testar fluxos de ponta a ponta em um site rodando, automatizar tarefas web de vários passos ou extrair dados de páginas atrás de um login seu.
- **agent-browser x Playwright CLI:** fazem praticamente o mesmo trabalho. O agent-browser é mais rápido e econômico e é a skill mais instalada do skills.sh. O Playwright CLI é o caminho oficial da Microsoft se você já usa Playwright nos testes. Escolha um.
- **Atenção:** a skill instalada é só um ponteiro. As instruções vêm do próprio CLI (`agent-browser skills get core`), então ficam sempre em dia com a versão instalada.
- **Custo:** grátis e local. As integrações com navegadores na nuvem (Vercel Sandbox, AWS AgentCore) são opcionais e pagas.
- **Funciona em:** Claude Code, Codex, Cursor e qualquer agente que leia SKILL.md
- **Instalar:** `npm i -g agent-browser && agent-browser install` (baixa o Chrome na primeira vez) e depois `npx skills add vercel-labs/agent-browser`. No Mac também dá com `brew install agent-browser`.
- **Repo:** [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) · Apache-2.0

---

## Qualidade de código

### Ponytail ⭐
- **O que faz:** faz o agente escrever o mínimo de código necessário, priorizando o que já existe (HTML nativo, biblioteca padrão, dependências do projeto). Mantém validação, tratamento de erros, segurança e acessibilidade. Os atalhos ficam marcados com um comentário `ponytail:`.
- **Quando usar:** quando o agente cria abstrações, classes e libs desnecessárias, ou para gastar menos tokens e tempo.
- **Comandos:** `/ponytail` (ativa; `/ponytail off` desliga), `/ponytail-review` e `/ponytail-audit` (apontam o que cortar), `/ponytail-debt` (lista atalhos pendentes), `/ponytail-help`
- **Resultado real:** o autor diz que o código cai cerca de 54%. Um teste independente da JetBrains mediu cerca de 15% a menos de código e 10% a menos de custo, com ganho maior onde o agente exageraria.
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex, Cursor, OpenCode, Gemini e outros
- **Instalar (Claude Code):** `/plugin marketplace add DietrichGebert/ponytail` e depois `/plugin install ponytail@ponytail` (precisa do Node no PATH)
- **Repo:** [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) · MIT

---

## Workflow / Engenharia

### Matt Pocock Skills (pacote) ⭐
- **O que faz:** reúne as skills que o Matt Pocock usa no dia a dia para engenharia de verdade, não vibe coding. Corrige falhas comuns dos agentes, como não entender o pedido ou estruturar mal o código. Você escolhe quais instalar:
  - `tdd`: ciclo red-green-refactor, uma fatia vertical por vez
  - `diagnose`: investiga bugs difíceis e regressões de performance com método (reproduzir, minimizar, hipóteses, instrumentar, corrigir, teste de regressão)
  - `to-prd`: transforma a conversa em um PRD
  - `improve-codebase-architecture`: aponta melhorias de design e gera um relatório em HTML
  - `zoom-out`: visão de alto nível de um trecho de código desconhecido
  - `git-guardrails-claude-code`: hooks que bloqueiam comandos git perigosos (push, reset --hard, clean)
  - `caveman`: respostas ultracomprimidas, com cerca de 75% menos tokens
  - `ask-matt`: indica qual skill serve para a sua situação
- **Quando usar:** em projetos sérios, quando você quer que o agente siga um processo (PRD, issues, TDD, diagnóstico) em vez de sair codando.
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex e outros
- **Instalar:** `npx skills@latest add mattpocock/skills`, escolha as skills (inclua `setup-matt-pocock-skills`) e rode `/setup-matt-pocock-skills` uma vez por repo
- **Repo:** [mattpocock/skills](https://github.com/mattpocock/skills)

### Grilling (`grill-me` / `grill-with-docs`) ⭐
- **O que faz:** inverte a conversa: em vez de sair codando, o agente te faz perguntas detalhadas sobre o plano ou design, uma rodada por vez e sempre com uma resposta recomendada, até cada ramo da árvore de decisões estar resolvido. Ataca a causa mais comum de erro do agente, que é o pedido mal explicado.
  - `/grill-me`: só a entrevista, serve para qualquer plano, inclusive fora de código.
  - `/grill-with-docs`: a mesma entrevista aplicada ao repositório. Confronta o plano com o modelo de domínio do projeto e, conforme as decisões fecham, atualiza o glossário (`CONTEXT.md`) e registra as decisões em ADRs (`docs/adr/`).
- **Quando usar:** antes de começar uma feature ou mudança grande. Ele é o primeiro passo do fluxo do Matt: grill-with-docs → spec → tickets → implementação → code review.
- **Atenção:** o `grill-with-docs` só funciona junto com as skills `grilling` e `domain-modeling`, então instale as três. Ele escreve arquivos no repositório e só roda quando você digita o comando.
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex e outros
- **Instalar:** `npx skills@latest add mattpocock/skills --skill=grill-with-docs --skill=grilling --skill=domain-modeling` (para o `grill-me`, adicione `--skill=grill-me`)
- **Repo:** [mattpocock/skills](https://github.com/mattpocock/skills) · MIT

### find-skills ⭐
- **O que faz:** skill da Vercel que transforma o agente em um "buscador de skills". Quando você pergunta "como faço X?" ou "existe uma skill para X?", ele pesquisa no registro do skills.sh (`npx skills find <termo>`), mostra as opções com o que cada uma faz, o comando de instalação e o link, e instala se você aprovar.
- **Quando usar:** para descobrir skills novas sem sair do agente, ou quando você está prestes a fazer algo comum e quer saber se já existe uma skill pronta.
- **Atenção:** as versões mais recentes conferem a qualidade antes de recomendar (de preferência mais de mil instalações, fontes oficiais como `vercel-labs`, `anthropics` e `microsoft`, e estrelas no GitHub), mas confira o repo antes de instalar. Já existem cópias falsas de skills populares com malware.
- **Custo:** grátis
- **Requisitos:** Node.js
- **Funciona em:** Claude Code, Codex, Cursor e qualquer agente compatível com o skills.sh
- **Instalar:** `npx skills add vercel-labs/skills --skill find-skills`
- **Repo:** [vercel-labs/skills](https://github.com/vercel-labs/skills)

### Superpowers ⭐
- **O que faz:** pacote de skills do Jesse Vincent (obra) que dá ao agente um processo de engenharia disciplinado: brainstorming para refinar o design antes de codar (`/superpowers:brainstorm`), planejamento e execução em etapas, TDD, debugging sistemático, pedir e receber code review, e uma skill para você criar e testar suas próprias skills. Ao iniciar cada sessão, um hook carrega a skill `using-superpowers`, então o agente encontra e usa sozinho a skill certa para cada tarefa, sem você precisar chamar.
- **Quando usar:** quando você quer que o agente siga sempre o mesmo método (entender, planejar, testar, revisar) em vez de sair codando.
- **Superpowers x Matt Pocock:** os dois atacam o mesmo problema. O Superpowers age sozinho em toda sessão; o do Matt Pocock é mais "sob demanda", com comandos que você chama. Usar os dois juntos tende a gerar instruções duplicadas, então escolha um como base.
- **Custo:** grátis
- **Funciona em:** Claude Code, Cursor, Codex, OpenCode, Gemini CLI, Copilot CLI e outros
- **Instalar (Claude Code):** `/plugin install superpowers@claude-plugins-official` (está no marketplace oficial da Anthropic). Alternativa: `/plugin marketplace add obra/superpowers-marketplace` e depois `/plugin install superpowers@superpowers-marketplace`.
- **Repo:** [obra/superpowers](https://github.com/obra/superpowers)

### Graphify ✅
- **O que faz:** transforma o projeto (código, docs, PDFs, imagens) em um grafo de conhecimento que o agente consulta em vez de dar grep em tudo. Gera um `graph.html` interativo, um `GRAPH_REPORT.md` com os conceitos principais e um `graph.json` para consultas.
- **Quando usar:** em bases de código grandes ou desconhecidas, para o agente entender a arquitetura antes de mexer. Em projetos pequenos não compensa.
- **Custo:** a leitura do código é grátis. A passada sobre documentos usa modelo e gasta do seu plano. O serviço na nuvem é outro produto.
- **Instalar:** `uv tool install graphifyy` (com dois "y"), depois `graphify install`, e no agente rode `/graphify .`
- **Repo:** [safishamsi/graphify](https://github.com/safishamsi/graphify) · Apache-2.0

### claude-mem ✅
- **O que faz:** dá memória persistente ao Claude Code. Durante a sessão, registra o que o agente faz (arquivos lidos, ferramentas usadas, decisões), comprime isso com IA em observações estruturadas e guarda num banco local (`~/.claude-mem/claude-mem.db`). Na próxima sessão, injeta o contexto relevante automaticamente, então o agente não relê o que já analisou nem repete erros que você já corrigiu. Tem busca no histórico (skill `mem-search`) e um painel em `http://localhost:37777` para ver as memórias sendo criadas.
- **Quando usar:** em projetos longos, ou quando você alterna entre várias bases de código e cansa de reexplicar o contexto a cada sessão.
- **Atenção:** a compressão gasta do seu plano do Claude por padrão. Dá para apontar para um modelo mais barato ou gratuito (Gemini Flash Lite, OpenRouter). Instale pelo `/plugin` ou pelo `npx claude-mem install`: o `npm install -g claude-mem` instala só a biblioteca, sem os hooks. Se você usa o ECC, ele já tem memória entre sessões, então evite os dois juntos.
- **Custo:** grátis e local. Existe uma versão de memória hospedada paga (CMEM Pro), que é opcional.
- **Requisitos:** Node 20+ (Bun e uv são instalados automaticamente)
- **Funciona em:** Claude Code, Codex, Gemini CLI, OpenCode, Copilot e outros
- **Instalar (Claude Code):** `/plugin marketplace add thedotmack/claude-mem` e depois `/plugin install claude-mem`. Reinicie o Claude Code. Para outros agentes: `npx claude-mem install --ide <agente>`.
- **Repo:** [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)

---

## Vídeo

> 💡 Para vídeo por código, escolha uma base, **Remotion** ou **HyperFrames**, e teste as outras skills em cima dela.

### Skills do Remotion (oficiais) ⭐
- **O que faz:** as skills oficiais do Remotion, framework de vídeo em React. Ensinam o agente a criar projetos, animar, fazer legendas e mapas animados, abrir o preview, renderizar e consultar a documentação atual.
- **Quando usar:** em qualquer projeto Remotion. Na dúvida, comece por `/remotion-best-practices`.
- **Custo:** uso grátis, mas o repo não declara licença, então o texto não pode ser copiado. O Remotion em si é grátis para pessoas e equipes pequenas, e empresas acima de um certo tamanho pagam licença.
- **Instalar:** `npx skills add remotion-dev/skills` (ou `npx remotion skills add` dentro de um projeto Remotion)
- **Repo:** [remotion-dev/skills](https://github.com/remotion-dev/skills)

### HyperFrames ⭐
- **O que faz:** framework da HeyGen que transforma HTML, CSS e animações em MP4. As skills ensinam o agente a planejar, compor, animar (GSAP, Lottie, Three.js etc.), checar e renderizar. Tem extras para narração, transcrição, remoção de fundo e site → vídeo.
- **Quando usar:** como base para vídeos feitos por código. É a alternativa ao Remotion sem cobrança para empresas.
- **Custo:** renderizar, conferir e medir são grátis e locais. Baixar modelos prontos e copiar um vídeo de referência pedem conta paga.
- **Requisitos:** Node 22+ e FFmpeg
- **Instalar:** `npx skills add heygen-com/hyperframes` e use com `/hyperframes`
- **Repo:** [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) · Apache-2.0

### Lemo-Opuscar ⭐
- **O que faz:** biblioteca de dezenas de estilos de filme (pintura a óleo, aquarela, ukiyo-e, briefing de satélite, vista explodida de produto, documentário e outros) em que o agente dirige, desenha, compõe a trilha, mixa e renderiza um curta inteiro em código. Cada quadro é desenhado com Canvas e WebGL, a trilha original usa uma biblioteca gratuita de samples e a narração é feita com voz local. Não usa modelo de geração de vídeo nem banco de imagens. Os estilos "Evidence Films" trabalham com material real, com cada número medido ou com fonte.
- **Quando usar:** para curtas, clipes musicais, vídeos documentais ou de dados com visual marcante. Peça o filme dizendo o estilo, ou digite `/lemo-opuscar:lemo-opuscar` sem nada para abrir um menu guiado. Também dá para adaptar um estilo à sua marca (fica salvo em `~/lemo-my-styles/`).
- **Atenção:** os estilos foram calibrados para o Claude Opus 5.5 e podem não sair iguais com outros modelos. Não serve para editar ou converter vídeos que você já tem. No primeiro uso, ele baixa a biblioteca para `~/lemo-opuscar`.
- **Custo:** grátis, sem serviços pagos
- **Requisitos:** Node 20+, FFmpeg e Python 3.11+ (ou uv)
- **Funciona em:** Claude Code (plugin). Em outros agentes, copie `plugin/skills/lemo-opuscar/` para a pasta de skills.
- **Instalar (Claude Code):** `claude plugin marketplace add lemomo-ai/lemo-opuscar` e depois `claude plugin install lemo-opuscar@lemolab`
- **Repo:** [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) · MIT

### FFmpeg Skill 🧪
- **O que faz:** dá ao agente um editor de vídeo com FFmpeg local, que analisa, edita e confere o resultado. Faz cortes, legendas animadas (até estilo karaokê) e formatos para Shorts, Reels e afins.
- **Quando usar:** para edição ou conversão de vídeo e áudio sem nuvem.
- **Custo:** grátis e local, sem chave de API nem conta
- **Funciona em:** Claude Code, Cursor, Codex
- **Instalar:** `npx ffmpeg-skill` e depois `npx ffmpeg-skill doctor` para checar o FFmpeg
- **Repo:** [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) · MIT

### Claude Shorts 🧪
- **O que faz:** transforma vídeos longos em shorts verticais. Transcreve, dá nota aos melhores trechos (gancho, coerência, emoção, valor, desfecho), pergunta quais você quer e exporta com legendas animadas para YouTube Shorts, TikTok ou Reels.
- **Quando usar:** para tirar cortes de podcasts, palestras e lives.
- **Custo:** grátis. Renderiza com Remotion, então vale a mesma regra de licença para empresas.
- **Requisitos:** FFmpeg, Python 3.10+, Node 18+. GPU NVIDIA recomendada. No Windows, só via WSL.
- **Instalar:** `git clone https://github.com/AgriciDaniel/claude-shorts.git`, depois `bash setup.sh` e `bash install.sh`. Use com `/shorts`.
- **Repo:** [AgriciDaniel/claude-shorts](https://github.com/AgriciDaniel/claude-shorts) · MIT

### explainroo 🧪
- **O que faz:** o agente escreve o roteiro e as cenas, e o explainroo gera um vídeo explicativo narrado em MP4. A voz (Kokoro) e o sincronismo das palavras (Whisper) rodam no seu computador. Tem vários estilos visuais, tamanhos por rede, legendas e demos de produto com cursor.
- **Quando usar:** para tutoriais, explicações técnicas, demos de produto e vídeos curtos narrados.
- **Custo:** grátis e local. Os conectores pagos (vozes ElevenLabs, clipes por IA, publicação automática) são opcionais.
- **Requisitos:** testado no Linux. Mac e Windows tiveram menos testes.
- **Instalar:** diga ao agente: "use explainroo: rode `npx --yes explainroo docs` e siga o que aparecer"
- **Repo:** [vincentsch/explainroo](https://github.com/vincentsch/explainroo) · MIT

### Ghost Editor 🧪
- **O que faz:** transforma gravações brutas de você falando para a câmera em reels verticais, com legendas que não cobrem o rosto, B-roll e motion graphics. Você escolhe um estilo de uma palavra (clean, pop, cinematic, kinetic...). Roda em cima do HyperFrames.
- **Quando usar:** para reels de "cabeça falante" no Instagram, TikTok ou Shorts.
- **Custo:** código grátis. A narração de um dos estilos usa serviço pago. A checagem de B-roll usa uma chave Gemini no plano gratuito, e os quadros vão para o Google.
- **Requisitos:** Mac com Apple Silicon (não testado em Linux) e cerca de 4 GB livres
- **Instalar:** `git clone https://github.com/kurbaitaev/ghost-editor ~/.claude/skills/ghost-editor` e depois `bash ~/.claude/skills/ghost-editor/scripts/doctor.sh`
- **Repo:** [kurbaitaev/ghost-editor](https://github.com/kurbaitaev/ghost-editor) · MIT

### motion-video-kit 🧪
- **O que faz:** cria comerciais no estilo "vídeo de lançamento" para negócios reais, combinando imagens de IA, motion em HTML/GSAP e Three.js, com loop de crítica independente, regras de qualidade e design de som. Obriga a rotular imagens de IA.
- **Quando usar:** para vídeos promocionais e institucionais de empresas.
- **Custo:** grátis. A geração de material por modelo pago é opcional.
- **Requisitos:** FFmpeg. Opcional: Node 22+ e HyperFrames.
- **Instalar:** `git clone https://github.com/echris6/motion-video-kit.git` e `cp -r motion-video-kit/business-motion-film ~/.claude/skills/`
- **Repo:** [echris6/motion-video-kit](https://github.com/echris6/motion-video-kit) · MIT

### Motion Skills 🧪
- **O que faz:** coleção de pacotes de vídeo separados por público: TikTok/Reels, YouTube, e-commerce, anúncios, animação de dados, explicativos, motion design, tipografia cinética, WebGL e outros.
- **Quando usar:** quando você quer um pacote pronto para um tipo específico de vídeo. Instale só o que precisa.
- **Custo:** quase tudo grátis. Ficam de fora os pacotes que dependem de serviço pago: avatar falando, ilustração por modelo e música por IA.
- **Instalar:** `npx skills add iart-ai/<pacote>` (ex.: `npx skills add iart-ai/data-animation-skills`)
- **Repo:** [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) · MIT

### Awesome Claude Video Skills 🧪
- **O que faz:** índice de skills e kits open source de vídeo com agentes, com um ranking de testes comparando os resultados.
- **Quando usar:** para descobrir e comparar skills de vídeo. Não instala nada.
- **Custo:** grátis. Das 641 entradas, 118 dependem de serviço pago.
- **Repo:** [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills)

---

## Áudio

### Earshot 🧪
- **O que faz:** dá "ouvidos" ao agente. Cria efeitos sonoros a partir de texto, usando um catálogo de 922 sons (muitos aprendidos de gravações em domínio público), monta sons que faltam e descreve qualquer arquivo de áudio. Tem conjuntos prontos para interface, jogos e filmes.
- **Quando usar:** quando um site, app, jogo ou vídeo precisa de efeitos sonoros, ou para o agente avaliar um áudio.
- **Atenção:** a qualidade dos sons foi julgada só pelo autor, sem teste cego.
- **Custo:** grátis e local, só CPU. Os sons gerados são seus, inclusive para uso comercial. Para "escutar" arquivos, baixa cerca de 1,1 GB de modelos.
- **Instalar:** `pip install "earshot @ git+https://github.com/Leonxlnx/earshot"` e `npx skills add Leonxlnx/earshot`. Instale pelo GitHub, porque o `earshot` do PyPI é outro projeto.
- **Repo:** [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) · MIT

### Real SFX (`real-sound`) 🧪
- **O que faz:** skill que vem dentro do Earshot e cria trilhas sonoras realistas para vídeos feitos por código, a partir de gravações reais licenciadas. Cuida de busca com checagem de licença, edição da música, mixagem, masterização, créditos e junção com o vídeo.
- **Quando usar:** para dar som profissional a vídeos de motion e explicativos.
- **Custo:** grátis
- **Instalar:** já vem com `npx skills add Leonxlnx/earshot`
- **Repo:** [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) (`skills/real-sound`) · MIT

---

## Kits completos

### ECC (Everything Claude Code) ✅
- **O que faz:** transforma o Claude Code em um sistema completo de agentes, com centenas de skills, dezenas de subagentes (planejador, arquiteto, revisor de código e de segurança, resolvedor de build e outros), hooks, regras e MCPs. Inclui memória entre sessões, aprendizado contínuo, otimização de tokens, evals e varredura de segurança com o AgentShield.
- **Quando usar:** quando você quer adotar um ambiente completo e opinativo, não uma skill pontual. É grande, então leia os guias Shorthand e Longform antes.
- **Custo:** grátis (não é da Anthropic)
- **Funciona em:** Claude Code, Codex, Cursor, OpenCode, Gemini, Zed, GitHub Copilot e outros
- **Instalar (Claude Code):** `/plugin marketplace add https://github.com/affaan-m/ECC` e depois `/plugin install ecc@ecc`. Use só esse caminho, porque a instalação manual junto conflita.
- **Repo:** [affaan-m/ECC](https://github.com/affaan-m/ECC) · MIT

---

## Produtividade

### Humanizer ⭐
- **O que faz:** reescreve textos com cara de IA para que soem como escritos por uma pessoa, sem mudar o conteúdo nem inventar nada. Procura cerca de 25 padrões típicos de texto gerado por IA, baseados no guia "Signs of AI writing" da Wikipédia (como frases de efeito vazias, listas de três itens forçadas e "não é X, é Y"), marca os mais fortes primeiro e depois revisa a própria reescrita. Tem calibragem de voz: se você colar 2 ou 3 parágrafos escritos por você, ele imita o seu estilo.
- **Quando usar:** em e-mails, posts, artigos, documentação ou qualquer texto rascunhado com IA que vai sair com o seu nome. Ex.: `/humanizer` seguido do texto, ou "use a skill humanizer para reescrever este e-mail".
- **Atenção:** melhora o estilo, mas não garante que o texto passe em detectores de IA, e não substitui a sua revisão do conteúdo.
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex, OpenCode, claude.ai e Claude Desktop (enviando o ZIP do repo como skill nas configurações) e outros
- **Instalar (Claude Code):** `/plugin marketplace add blader/humanizer` e depois `/plugin install humanizer@humanizer` (precisa do Claude Code 2.1.142+; aí o comando vira `/humanizer:humanizer`). Alternativa: `npx skills add blader/humanizer --global`.
- **Repo:** [blader/humanizer](https://github.com/blader/humanizer) · MIT

### Obsidian Skills ⭐
- **O que faz:** ensina o agente a trabalhar no seu vault do Obsidian do jeito certo, em vez de tratar tudo como Markdown comum. Skills incluídas:
  - `obsidian-markdown`: escreve notas com wikilinks (`[[nota]]`), embeds, callouts e propriedades
  - `obsidian-bases`: cria e edita Bases (`.base`) com visualizações, filtros, fórmulas e resumos
  - `json-canvas`: cria e edita Canvas (`.canvas`), como mapas mentais montados a partir das suas notas
  - `obsidian-cli`: usa o Obsidian CLI para buscar e mexer no vault
  - `defuddle`: transforma páginas da web em Markdown limpo (sem anúncios e menus) antes de salvar, gastando menos tokens
- **Quando usar:** se você usa o Obsidian como segundo cérebro e quer que o agente crie, organize e conecte notas, ou salve pesquisas direto no vault.
- **Atenção:** as skills de Markdown, Bases e Canvas funcionam em qualquer agente que leia e escreva arquivos no vault. A do CLI precisa do Obsidian CLI ativado nas configurações. O Defuddle é uma ferramenta separada, instalada à parte.
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex, OpenCode, Cursor, Gemini CLI, Copilot e outros
- **Instalar (Claude Code):** `claude plugin marketplace add obsidianmd/obsidian-skills` e depois `claude plugin install obsidian@obsidian-skills`. Alternativa: `npx skills add https://github.com/kepano/obsidian-skills`.
- **Repo:** [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills) · MIT

### teach (Matt Pocock) ✅
- **O que faz:** transforma o agente em professor de um tema que você quer aprender ao longo de semanas, com sessões que se somam. Ele cria um "espaço de ensino" na pasta onde você rodou o comando, com sua missão, registros do que você já aprendeu e materiais, e a cada sessão escolhe a próxima lição no ponto certo: difícil o bastante para exigir esforço, mas não tão à frente que você não consiga acompanhar. O foco é fixar o conhecimento, não só dar a sensação de que entendeu.
- **Quando usar:** para aprender algo de verdade aos poucos (uma linguagem, um framework, um conceito de arquitetura). Para tirar uma dúvida pontual, é melhor só perguntar na sessão em que você está.
- **Atenção:** só roda quando você digita `/teach`. Os arquivos ficam na pasta onde você executou o comando, então use uma pasta própria para cada tema. Não confunda com o `/impeccable teach`, que só configura o contexto de design.
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex e outros
- **Instalar:** `npx skills@latest add mattpocock/skills --skill=teach`
- **Repo:** [mattpocock/skills](https://github.com/mattpocock/skills) · MIT

### last30days ✅
- **O que faz:** pesquisa um tema no que as pessoas publicaram nos últimos 30 dias em Reddit, X, YouTube, Hacker News, GitHub, Polymarket e outras fontes, e ordena os resultados por engajamento real (upvotes, curtidas, apostas) em vez de curadoria editorial. Entrega um resumo com os padrões encontrados, as fontes citadas e, quando faz sentido, um prompt pronto baseado no que está funcionando agora.
- **Quando usar:** para descobrir técnicas de prompt que estão dando certo numa ferramenta, ver o que a comunidade acha de um produto novo, acompanhar tendências ou comparar opções. Ex.: `/last30days como estão usando Remotion com Claude Code` ou `/last30 Claude Code vs Codex`, que faz três pesquisas em paralelo e devolve uma tabela comparativa com veredito.
- **Atenção:** a qualidade depende do que circula nas redes, então é bom para "o que estão dizendo", não para fatos verificados. Confira as fontes antes de agir.
- **Custo:** grátis. Reddit, Hacker News, Polymarket e GitHub funcionam sem configuração. X, YouTube, TikTok e outras fontes pedem uma configuração extra, que pode envolver chaves de API pagas.
- **Funciona em:** Claude Code, Codex, Gemini CLI, Cursor e outros
- **Instalar (Claude Code):** `/plugin marketplace add mvanhorn/last30days-skill` e depois `/plugin install last30days@last30days-skill`. Rode `/last30days` uma vez para o assistente liberar mais fontes.
- **Repo:** [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill)

---

## Marketing

### Corey Haines Marketing Skills (pacote) ⭐
- **O que faz:** pacote com dezenas de skills que dão ao agente conhecimento de marketing de nível profissional, focado em SaaS e produtos digitais. Você instala só as que precisa. Principais:
  - `product-marketing-context`: registra o contexto do seu produto (público, posicionamento, diferenciais) para as outras skills usarem. Comece por ela.
  - `copywriting` e `copy-editing`: escrevem e revisam textos de páginas, e-mails e anúncios
  - `page-cro`, `form-cro`, `popup-cro` e `paywall-upgrade-cro`: otimizam a conversão de páginas, formulários, pop-ups e telas de upgrade
  - `seo-audit`, `programmatic-seo` e `ai-seo`: auditoria técnica de SEO, conteúdo de SEO em escala e otimização para aparecer em respostas de IA
  - `content-strategy` e `social-content`: planejamento de conteúdo e posts para LinkedIn, X e Instagram
  - `pricing-strategy`, `launch-strategy` e `competitor-alternatives`: preços, lançamentos e páginas de comparação com concorrentes
  - `analytics-tracking` e `ab-test-setup`: plano de eventos, GA4 e testes A/B
  - `cold-email`, `churn-prevention`, `marketing-ideas` e `marketing-psychology`: prospecção, retenção, ideias de marketing e psicologia aplicada
- **Quando usar:** quando você precisa fazer o marketing do seu produto e não tem um time dedicado, ou quer que o agente siga boas práticas em vez de dar conselhos genéricos.
- **Atenção:** o pacote cresce rápido (já passa de 60 skills), então confira o README para ver a lista atual. O README divulga cursos e serviços pagos do autor, mas as skills em si são grátis.
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex, Cursor, Windsurf e outros
- **Instalar:** `npx skills add coreyhaines31/marketingskills` (o instalador pergunta quais skills você quer) ou uma específica com `--skill <nome>`
- **Repo:** [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)

### Marketing Psychology ✅
- **O que faz:** dá ao agente um repertório de mais de 70 modelos mentais e princípios de ciência comportamental aplicados a marketing: modelos de pensamento (primeiros princípios, jobs to be done, inversão), psicologia do comprador (prova social, aversão à perda, ancoragem), técnicas de persuasão (reciprocidade, compromisso, autoridade, escassez) e psicologia de preços (preços terminados em ,99, desconto em % ou em valor). Para cada caso, o agente identifica quais modelos se aplicam, explica a psicologia por trás, sugere aplicações concretas e indica como usar de forma ética.
- **Quando usar:** ao escrever copy, montar páginas de venda, definir preços ou entender por que os clientes compram ou não compram.
- **Resultado:** numa avaliação da Tessl, a skill aumentou a taxa de acerto do agente em cerca de 1,2 vez.
- **Atenção:** faz parte de um pacote de marketing do mesmo autor. Para aplicar a uma página específica, use a skill `cro`; para preços, a `pricing`; para texto, a `copywriting`.
- **Custo:** grátis
- **Funciona em:** Claude Code, Codex, Cursor e outros
- **Instalar:** `npx skills add https://github.com/coreyhaines31/marketingskills --skill marketing-psychology` (sem `--skill` você escolhe outras do pacote)
- **Repo:** [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)
