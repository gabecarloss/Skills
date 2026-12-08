# 🧰 Skills

Coleção curada de skills para agentes de código (Claude Code, Codex, Cursor etc.), escolhidas por adoção, qualidade e segurança.

Uma **skill** é um pacote de instruções, às vezes com scripts, que ensina o agente a fazer uma tarefa específica, como revisar uma interface ou editar um vídeo. O agente usa a skill quando o seu pedido combina com ela, ou quando você a chama pelo nome.

### Como usar esta lista

1. **Ache a skill.** Se você sabe o que quer fazer, comece por [Quero... → use](#quero--use). Para ver tudo por área, use a [Visão geral](#visão-geral).
2. **Leia o card.** O selo diz quanto confiar, o 💰 diz se há custo e os blocos de aviso dizem o que pode dar errado.
3. **Instale com o comando do card.** É a primeira vez? Veja [Como instalar](#como-instalar).
4. **Evite instalar duas skills que fazem a mesma coisa.** Confira [Escolha uma](#escolha-uma-não-instale-juntas).

| Selo | Significado |
|:---:|---|
| ⭐ | **Recomendada**: boa adoção e avaliação independente |
| ✅ | **Útil conforme o caso** |
| 🧪 | **Pouco avaliada**: teste antes |

> [!WARNING]
> Instale sempre pelo repositório oficial listado aqui. Já foram encontradas cópias falsas de skills e plugins populares com malware.

---

## Índice

1. [🧭 Por onde começar](#por-onde-começar)
2. [⚖️ Escolha uma (não instale juntas)](#escolha-uma-não-instale-juntas)
3. [📋 Visão geral](#visão-geral)
4. [📥 Como instalar](#como-instalar)
5. Detalhes por categoria
   - [🔒 Segurança](#segurança)
   - [🎨 Frontend](#frontend)
   - [🗄️ Backend](#backend)
   - [🧪 Testes](#testes)
   - [🧹 Qualidade de código](#qualidade-de-código)
   - [⚙️ Workflow e engenharia](#workflow-e-engenharia)
   - [🤖 IA e machine learning](#ia-e-machine-learning)
   - [🎬 Vídeo](#vídeo)
   - [📺 YouTube](#youtube)
   - [🔊 Áudio](#áudio)
   - [📝 Produtividade](#produtividade)
   - [📣 Marketing](#marketing)
   - [📦 Kits completos](#kits-completos)
6. [🤖 Como esta lista é mantida](#como-esta-lista-é-mantida)

---

## Por onde começar

### Quero... → use

| Quero... | Use | |
|---|---|:---:|
| Auditar a segurança do meu código | [Cloudflare Security Audit](#cloudflare-security-audit) | ⭐ |
| Criar uma UI nova sem cara de IA | [Taste Skill](#taste-skill) (mais caprichada) ou [Hallmark](#hallmark) (mais rápida) | ⭐ / ✅ |
| Revisar e refinar uma UI que já existe | [Impeccable](#impeccable) | ⭐ |
| Checar a UI contra boas práticas e acessibilidade | [Web Design Guidelines](#web-design-guidelines) | ⭐ |
| Animações e gestos fluidos, estilo Apple | [Apple Design](#apple-design-emil-kowalski) | ⭐ |
| Que o agente use os recursos atuais do navegador em vez de bibliotecas | [Modern Web Guidance](#modern-web-guidance) | ⭐ |
| Um visual consistente desde o início | [Awesome DESIGN.md](#awesome-designmd) | ✅ |
| Código 3D correto | [Three.js Skills](#threejs-skills) | ✅ |
| Que o agente teste o app no navegador | [agent-browser](#agent-browser) ou [Playwright CLI](#playwright-cli) | ⭐ |
| Menos código desnecessário | [Ponytail](#ponytail) | ⭐ |
| Que o agente use a documentação atual das bibliotecas | [Context7](#context7) | ⭐ |
| Esclarecer o pedido antes do agente codar | [Grilling](#grilling-grill-me-e-grill-with-docs) ou [Brainstorming](#brainstorming) | ⭐ |
| Escrever um prompt pronto para colar em outra IA | [Prompt Master](#prompt-master) | ✅ |
| Que o agente siga um processo de engenharia | [Superpowers](#superpowers) (automático) ou [Matt Pocock Skills](#matt-pocock-skills) (sob demanda) | ⭐ |
| Criar ou melhorar minhas próprias skills | [Skill Creator](#skill-creator) | ⭐ |
| Entender uma base de código grande | [Graphify](#graphify) | ✅ |
| Memória entre sessões | [claude-mem](#claude-mem) | ✅ |
| Descobrir skills novas | [find-skills](#find-skills) | ⭐ |
| Medir a qualidade de um chatbot, RAG ou agente que estou construindo | [DeepEval](#deepeval) | ✅ |
| Treinar, avaliar ou publicar modelos no Hugging Face | [Hugging Face Skills](#hugging-face-skills) | ✅ |
| Fazer vídeo com código | [Remotion](#skills-do-remotion) ou [HyperFrames](#hyperframes) | ⭐ |
| Um curta com visual marcante | [Lemo-Opuscar](#lemo-opuscar) | ⭐ |
| Tirar cortes de vídeos longos | [Claude Shorts](#claude-shorts) ou [YouTube Clipper](#youtube-clipper) | 🧪 / ✅ |
| Que o agente assista a um vídeo (imagem e fala) | [Claude Video](#claude-video) | ⭐ |
| Pegar a transcrição de um vídeo do YouTube | [Baoyu YouTube Transcript](#baoyu-youtube-transcript) | ⭐ |
| Roteiro, título e retenção para o meu canal | [YouTube Agent Skill](#youtube-agent-skill) | 🧪 |
| Efeitos sonoros por texto | [Earshot](#earshot) | 🧪 |
| Tirar a cara de IA de um texto | [Humanizer](#humanizer) | ⭐ |
| Que o agente trabalhe no meu Obsidian | [Obsidian Skills](#obsidian-skills) | ⭐ |
| Ler ou gerar PDF, Word, PowerPoint e Excel | [Documentos](#documentos-pdf-word-powerpoint-e-excel) | ⭐ |
| Aprender um tema ao longo de semanas | [teach](#teach-matt-pocock) | ✅ |
| Saber o que estão falando de um tema agora | [last30days](#last30days) | ✅ |
| Fazer o marketing do meu produto | [Corey Haines Marketing Skills](#corey-haines-marketing-skills) | ⭐ |

---

## Escolha uma (não instale juntas)

Algumas skills resolvem o mesmo problema. Usar duas ao mesmo tempo duplica instruções e gasta tokens à toa.

| Problema | Opções | Como decidir |
|---|---|---|
| **Design de UI** | Taste Skill · Impeccable · Hallmark | **Taste**: a mais detalhada, porém mais lenta e cara. **Impeccable**: melhor para criticar e refinar. **Hallmark**: foco em gerar telas novas. A **Web Design Guidelines** só revisa, então combina com qualquer uma delas. |
| **Navegador** | agent-browser · Playwright CLI | **agent-browser**: mais rápido e econômico. **Playwright CLI**: caminho oficial se você já usa Playwright nos testes. |
| **Processo de engenharia** | Superpowers · Matt Pocock Skills | **Superpowers**: age sozinho em toda sessão. **Matt Pocock**: comandos que você chama quando quer. |
| **Esclarecer o pedido antes de codar** | Grilling · Brainstorming | **Grilling**: entrevista longa, sob demanda, que registra as decisões no repo. **Brainstorming**: automático, termina em especificação e plano. Já vem no Superpowers. |
| **Memória entre sessões** | claude-mem · ECC | O ECC já tem memória própria. Se usar o ECC, dispense o claude-mem. |
| **Base para vídeo** | Remotion · HyperFrames | **Remotion**: React, mas empresas acima de certo porte pagam licença. **HyperFrames**: HTML, sem cobrança para empresas. |
| **Cortes para Shorts** | Claude Shorts · YouTube Clipper | **Claude Shorts**: dá nota aos trechos e serve melhor para conteúdo em português. **YouTube Clipper**: mais usado, mas as instruções são em chinês e as legendas bilíngues são chinês–inglês. |

---

## Visão geral

`*` = tem partes opcionais pagas ou restrições (veja o detalhe de cada uma).

#### 🔒 Segurança
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [Cloudflare Security Audit](#cloudflare-security-audit) | Auditoria de segurança a fundo | Grátis | ⭐ |

#### 🎨 Frontend
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [Impeccable](#impeccable) | Revisar e refinar o design da UI | Grátis | ⭐ |
| [Taste Skill](#taste-skill) | UI premium sem cara de IA | Grátis | ⭐ |
| [Web Design Guidelines](#web-design-guidelines) | Revisar UI contra boas práticas | Grátis | ⭐ |
| [Apple Design](#apple-design-emil-kowalski) | Interfaces e animações fluidas estilo Apple na web | Grátis | ⭐ |
| [Modern Web Guidance](#modern-web-guidance) | APIs nativas e atuais da web, com suporte por navegador | Grátis | ⭐ |
| [Awesome DESIGN.md](#awesome-designmd) | Design systems prontos para o agente seguir | Grátis | ✅ |
| [Hallmark](#hallmark) | Gerar UI sem cara de IA | Grátis | ✅ |
| [Image to Code](#image-to-code) | Gera a imagem do design e depois o código | Grátis* | ✅ |
| [Three.js Skills](#threejs-skills) | Código 3D correto | Grátis | ✅ |
| [Expo Skills](#expo-skills) | Apps Expo e React Native: do código ao EAS | Grátis* | 🧪 |

#### 🗄️ Backend
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [Cloudflare Skills](#cloudflare-skills) | Construir e operar apps na Cloudflare (Workers e mais) | Grátis* | ✅ |
| [Supabase Agent Skills](#supabase-agent-skills) | Auth, RLS e Postgres no Supabase sem armadilhas | Grátis | ✅ |

#### 🧪 Testes
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [Playwright CLI](#playwright-cli) | Agente controla o navegador para testar | Grátis | ⭐ |
| [agent-browser](#agent-browser) | Agente controla o navegador (rápido, em Rust) | Grátis* | ⭐ |

#### 🧹 Qualidade de código
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [Ponytail](#ponytail) | Menos código desnecessário | Grátis | ⭐ |
| [Context7](#context7) | Documentação atual das bibliotecas, sem APIs inventadas | Grátis | ⭐ |

#### ⚙️ Workflow e engenharia
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [Matt Pocock Skills](#matt-pocock-skills) | TDD, diagnóstico, PRD | Grátis | ⭐ |
| [Grilling](#grilling-grill-me-e-grill-with-docs) | Agente te interroga antes de codar | Grátis | ⭐ |
| [find-skills](#find-skills) | Agente busca e instala skills para você | Grátis | ⭐ |
| [Superpowers](#superpowers) | Processo de engenharia completo | Grátis | ⭐ |
| [Brainstorming](#brainstorming) | Design aprovado com você antes de qualquer código | Grátis | ⭐ |
| [Prompt Master](#prompt-master) | Transforma ideias soltas em um prompt pronto para qualquer IA | Grátis | ✅ |
| [Skill Creator](#skill-creator) | Criar, testar e melhorar suas próprias skills | Grátis | ⭐ |
| [Graphify](#graphify) | Mapa da base de código | Grátis* | ✅ |
| [claude-mem](#claude-mem) | Memória entre sessões do agente | Grátis* | ✅ |

#### 🤖 IA e machine learning
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [DeepEval](#deepeval) | Evals de chatbots, RAG e agentes em Python | Grátis* | ✅ |
| [Hugging Face Skills](#hugging-face-skills) | Modelos, datasets, Spaces e treino no Hugging Face | Grátis* | ✅ |

#### 🎬 Vídeo
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [Skills do Remotion](#skills-do-remotion) | Vídeo com React | Grátis* | ⭐ |
| [HyperFrames](#hyperframes) | Vídeo com HTML | Grátis* | ⭐ |
| [Lemo-Opuscar](#lemo-opuscar) | Curtas feitos só com código, em dezenas de estilos | Grátis | ⭐ |
| [FFmpeg Skill](#ffmpeg-skill) | Edição local com FFmpeg | Grátis | 🧪 |
| [Claude Shorts](#claude-shorts) | Cortes de vídeos longos | Grátis* | 🧪 |
| [explainroo](#explainroo) | Vídeos explicativos narrados | Grátis* | 🧪 |
| [Ghost Editor](#ghost-editor) | Reels de cabeça falante (Mac) | Grátis* | 🧪 |
| [motion-video-kit](#motion-video-kit) | Comerciais para empresas | Grátis* | 🧪 |
| [Motion Skills](#motion-skills) | Pacotes por tipo de vídeo | Grátis* | 🧪 |
| [Awesome Claude Video Skills](#awesome-claude-video-skills) | Índice de skills de vídeo | Grátis | 🧪 |

#### 📺 YouTube
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [Claude Video](#claude-video) | O agente assiste a qualquer vídeo: quadros e transcrição | Grátis* | ⭐ |
| [Baoyu YouTube Transcript](#baoyu-youtube-transcript) | Transcrição organizada em frases, com capítulos e falantes | Grátis | ⭐ |
| [YouTube Agent Skill](#youtube-agent-skill) | Roteiro, título, retenção e mais para o seu canal | Grátis | 🧪 |
| [YouTube Clipper](#youtube-clipper) | Cortes legendados de vídeos longos | Grátis | ✅ |

#### 🔊 Áudio
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [Earshot](#earshot) | Efeitos sonoros por texto | Grátis | 🧪 |
| [Real SFX](#real-sfx-real-sound) | Trilha sonora realista | Grátis | 🧪 |

#### 📝 Produtividade
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [Humanizer](#humanizer) | Tira a "cara de IA" dos textos | Grátis | ⭐ |
| [Obsidian Skills](#obsidian-skills) | Agente lê e escreve no seu vault do Obsidian | Grátis | ⭐ |
| [Documentos](#documentos-pdf-word-powerpoint-e-excel) | Ler e gerar PDF, Word, PowerPoint e Excel de verdade | Grátis | ⭐ |
| [teach](#teach-matt-pocock) | Agente te ensina um tema ao longo de várias sessões | Grátis | ✅ |
| [last30days](#last30days) | O que estão falando de um tema nos últimos 30 dias | Grátis* | ✅ |

#### 📣 Marketing
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [Corey Haines Marketing Skills](#corey-haines-marketing-skills) | Pacote com dezenas de skills de marketing | Grátis | ⭐ |
| [Marketing Psychology](#marketing-psychology) | Psicologia e vieses aplicados a marketing | Grátis | ✅ |

#### 📦 Kits completos
| Skill | Para quê | Custo | |
|---|---|---|:---:|
| [ECC](#ecc-everything-claude-code) | Sistema completo de agentes | Grátis | ✅ |

---

## Como instalar

Cada card traz o comando certo para aquela skill. Os comandos seguem três formatos:

| Formato | Onde funciona | Exemplo |
|---|---|---|
| `npx skills add` | Claude Code, Codex, Cursor e dezenas de outros agentes. Precisa do Node.js. | `npx skills add pbakaus/impeccable` |
| `/plugin` | Só no Claude Code. Pode trazer, além das skills, comandos e hooks. | `/plugin install superpowers@claude-plugins-official` |
| `git clone` | Qualquer agente que leia uma pasta de skills. Você copia a pasta à mão, como o card explica. | veja o card |

- **Só neste projeto ou em todos:** o `npx skills add` instala no projeto atual. Com `-g` (ou `--global`), a skill vale para todos os projetos.
- **Uma skill de um pacote grande:** adicione `--skill <nome>`, como em `npx skills add mattpocock/skills --skill=grill-me`. Sem isso, o instalador pergunta quais você quer.
- **Usar:** peça a tarefa normalmente ou chame a skill pelo nome, com `/nome-da-skill`. Se o agente não a encontrar, abra uma sessão nova.

**Listar, atualizar e remover:**
| | Instalada com `npx skills` | Instalada como plugin do Claude Code |
|---|---|---|
| Listar | `npx skills list` | `claude plugin list` |
| Atualizar | `npx skills update` | `claude plugin update <plugin>` |
| Remover | `npx skills remove <skill>` | `claude plugin uninstall <plugin>` |

> [!WARNING]
> Uma skill pode rodar comandos no seu computador. Instale só pelo repositório indicado no card e leia os avisos antes.

[↑ Índice](#índice)

---

## Segurança

### Cloudflare Security Audit
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex, Copilot e outros

> Transforma o agente em um auditor de segurança focado em falhas exploráveis e com impacto real.

**O que faz:** roda em seis fases com subagentes isolados (reconhecimento, caça às falhas, validação, relatório, saída estruturada e verificação independente). Gera um relatório em JSON validado por schema, com achados conferidos por um agente que não participou da busca, o que reduz falsos positivos.

**Quando usar:** para uma revisão de segurança a fundo de apps web, APIs, serviços, CLIs, bibliotecas ou daemons. Abra o agente no repositório e peça uma auditoria. Para uma checagem rápida antes de um release, uma skill de checklist sai mais barata.

> [!CAUTION]
> Use só em código e sistemas seus ou que você tem autorização para auditar. Os resultados ficam fora do projeto, em `~/security-audit-skill/<repo>/run-N`.

**Instalar** (adicione `--global` para todos os projetos):
```bash
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit
```
🔗 [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) · MIT

[↑ Índice](#índice)

---

## Frontend

### Impeccable
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Cursor, Codex, Gemini CLI e outros

> Dá ao agente vocabulário e critério de designer para planejar, revisar e refinar interfaces.

**O que faz:** cobre tipografia, cor, espaçamento, responsividade e interações, com mais de 20 comandos e um detector local de antipadrões visuais.

**Quando usar:** para dar acabamento a uma UI existente, revisá-la ou planejar uma nova. Comece com `/impeccable teach`, que configura o contexto de design do projeto.

**Comandos principais:**
| Comando | O que faz |
|---|---|
| `shape` | Planeja antes do código |
| `audit` · `critique` | Avaliam a UI |
| `polish` | Refina |
| `document` | Gera um DESIGN.md |
| `extract` | Puxa componentes e tokens para o design system |

**Instalar:**
```bash
npx skills add pbakaus/impeccable
```
No Claude Code também dá com `/plugin marketplace add pbakaus/impeccable`.

🔗 [pbakaus/impeccable](https://github.com/pbakaus/impeccable) · Apache-2.0

### Taste Skill
⭐ **Recomendada** · 💰 Grátis, sem chave de API · 🧩 Claude Code, Codex, Cursor, Gemini CLI, Windsurf, Copilot e outros

> Skill "anti-slop" que faz o agente entregar interfaces com cara de premium em vez de genéricas.

**O que faz:** lê o briefing antes de desenhar e cobre layout, tipografia, cores, espaçamento e motion, com uma checagem final antes de entregar. Funciona com qualquer framework (React, Vue, Svelte etc.).

**Quando usar:** em landing pages, portfólios e redesigns. Rende mais se você der referências, palavras de "vibe" e o público-alvo no pedido.

> [!NOTE]
> **Custo de uso:** é a mais detalhada das três skills de design (o SKILL.md tem cerca de 1.200 linhas), por isso é mais lenta e cara. Num teste independente, levou 13 turnos e US$ 2,28, contra 2 turnos e US$ 0,98 sem a skill. Veja [Escolha uma](#escolha-uma-não-instale-juntas).

> [!WARNING]
> A versão padrão (v2) é marcada como experimental. Para a original, instale `design-taste-frontend-v1`.

**Requisitos:** Node 22+ e Chrome, Edge ou Chromium

**Instalar:**
```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```
🔗 [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)

### Web Design Guidelines
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex, Cursor e outros

> Skill da Vercel que revisa o código da sua interface contra as Web Interface Guidelines dela.

**O que faz:** confere acessibilidade, UX, hierarquia visual, interações e formulários. A cada revisão, baixa a versão mais recente das regras, lê os arquivos que você indicar e aponta os problemas no formato `arquivo:linha`.

**Quando usar:** antes de publicar uma página, ou quando você pedir "revise minha UI", "cheque a acessibilidade" ou "audite o design". Se você não indicar arquivos, ela pergunta quais revisar.

**Combina com:** Impeccable ou Taste. Ela só revisa e não desenha nada, então uma cria e a outra confere.

> [!NOTE]
> Precisa de internet, porque busca as regras atualizadas a cada uso.

**Instalar:**
```bash
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
```
🔗 [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) · MIT

### Apple Design (Emil Kowalski)
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex, Cursor e outros

> Traz para a web os princípios de interface e movimento que a Apple apresenta na WWDC.

**O que faz:** baseada principalmente na palestra "Designing Fluid Interfaces". Cobre interfaces guiadas por gestos, animações com mola (spring) que podem ser interrompidas no meio, continuidade de velocidade e inércia ao soltar um arraste, consistência espacial, materiais translúcidos e profundidade, tipografia (tamanho óptico, espaçamento entre letras e linhas) e respeito ao modo de movimento reduzido. Tudo com CSS, Pointer Events, `requestAnimationFrame` e bibliotecas como Motion/Framer Motion.

**Quando usar:** ao construir ou revisar uma gaveta (sheet) arrastável, ações de deslizar, menus por gesto ou qualquer animação que precise parecer "física" e natural.

> [!TIP]
> Chamada sem uma pergunta concreta, ela só responde que está pronta, então já peça a interação que você quer. É para web: para apps nativos de iPhone e Mac, use a Apple HIG Skills.

**Combina com** outras skills do mesmo autor:
- `emil-design-eng`: a principal, sobre animação e design
- `animate`: cria uma animação escolhendo curva e duração certas
- `review-animations` · `improve-animations`: auditam as animações do projeto
- `pick-ui-library`: escolhe bibliotecas confiáveis em vez de reinventar componentes

**Instalar:**
```bash
npx skills add https://github.com/emilkowalski/skills --skill apple-design
# ou o pacote inteiro:
npx skills@latest add emilkowalski/skills
```
🔗 [emilkowalski/skills](https://github.com/emilkowalski/skills) · MIT

### Modern Web Guidance
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex, Cursor, Gemini CLI e outros

> Skill do time do Chrome que faz o agente usar os recursos atuais do navegador em vez de bibliotecas e gambiarras.

**O que faz:** antes de escrever HTML, CSS ou JavaScript de frontend, o agente busca em cerca de 200 guias a API nativa que resolve o problema (`<dialog>`, popover, view transitions, container queries e outras), com o suporte em cada navegador e um fallback quando falta suporte. Vem junto a skill `chrome-extensions`, para extensões Manifest V3 e publicação na Chrome Web Store.

**Quando usar:** ao construir interfaces web, para o agente não reinventar o que o navegador já faz nem usar uma API sem suporte. Ela atua na hora de implementar; para revisar a UI pronta, use a [Web Design Guidelines](#web-design-guidelines).

**📊 Adoção:** cerca de 108 mil instalações no skills.sh e versão nova toda semana. Nas avaliações publicadas pelo próprio Google, a taxa de acerto do Claude Code em tarefas de frontend sobe de 54% para 93% com a skill.

> [!WARNING]
> - **Telemetria ligada por padrão:** envia ao Google o nome do agente, os guias consultados e as buscas feitas. Para desligar, defina `DISABLE_TELEMETRY=1` ou passe `--telemetry=false`.
> - A cada uso, a skill roda `npx modern-web-guidance@latest`, que baixa a versão mais recente do pacote.
> - Ela se descreve como obrigatória em toda tarefa de HTML, CSS ou JS de frontend, então entra em quase todo pedido desse tipo.

**Requisitos:** Node.js 22+

**Instalar (Claude Code):**
```
/plugin marketplace add GoogleChrome/modern-web-guidance
/plugin install modern-web-guidance@googlechrome
```
Outros agentes:
```bash
npx skills add GoogleChrome/modern-web-guidance
```
🔗 [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) · Apache-2.0

### Awesome DESIGN.md
✅ **Útil conforme o caso** · 💰 Grátis · 🧩 Qualquer agente que leia arquivos do projeto

> Biblioteca de arquivos DESIGN.md inspirados no visual de empresas conhecidas (Stripe, Linear, Vercel, Claude, Figma, IBM e outras).

**O que faz:** um DESIGN.md é um arquivo Markdown na raiz do projeto com os tokens de design (cores, tipografia, espaçamento) e a filosofia visual, que o agente segue ao criar interfaces. Trocar o arquivo muda o estilo do resultado sem mudar o prompt.

**Quando usar:** quando você quer um visual consistente e definido desde o início, em vez de deixar o agente escolher. Bom para MVPs, dashboards e landing pages.

**Como usar:**
1. Escolha um estilo no repo (ou em getdesign.md)
2. Salve como `DESIGN.md` na raiz do projeto
3. Peça ao agente: *"construa esta página seguindo o DESIGN.md"*

**Combina com:** Impeccable (`/impeccable document` gera um DESIGN.md do seu próprio projeto) e Web Design Guidelines (para revisar o resultado).

> [!WARNING]
> Use como ponto de partida e adapte à sua marca. Copiar o visual de uma empresa real em um produto público pode gerar problema de marca.

**Instalar:** nada a instalar, é só copiar o arquivo.

🔗 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)

### Hallmark
✅ **Útil conforme o caso** · 💰 Grátis · 🧩 Claude Code, Codex, Cursor, OpenCode

> Impede que o agente gere interfaces com cara de "feitas por IA".

**O que faz:** evita layouts, cores e tipografia genéricos e traz 50 temas prontos.

**Quando usar:** ao criar um app ou landing page nova, ou com os comandos `audit`, `redesign` e `study`. Foca em gerar telas novas, enquanto o Impeccable foca em criticar e refinar. Na maioria dos casos, uma das duas basta.

**Instalar ou atualizar:**
```bash
npx skills add nutlope/hallmark
```
🔗 [Nutlope/hallmark](https://github.com/Nutlope/hallmark) · MIT

### Image to Code
✅ **Útil conforme o caso** · 💰 Grátis (o gerador de imagens pode ser pago) · 🧩 Codex e Claude Code

> Gera primeiro uma imagem do design e só depois escreve o código, fiel a ela.

**O que faz:** antes de escrever código, o agente gera uma imagem da página, analisa essa imagem e implementa o frontend mantendo layout, espaçamento, ordem das seções, tipografia e estilo dos componentes. Assim o resultado não descamba para layouts genéricos.

**Quando usar:** em landing pages, hero sections e páginas onde a fidelidade visual importa mais que a velocidade.

> [!WARNING]
> Apesar do nome, ela **não** transforma um print seu em código: ela gera o design primeiro. A geração de imagem é obrigatória. Sem um gerador disponível, ela só descreve o design e a qualidade cai. Foi escrita pensando no Codex, que já gera imagens. No Claude Code, você precisa conectar um gerador.

**Combina com:** Taste Skill, do mesmo autor.

**Instalar:**
```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill image-to-code
```
🔗 [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (`skills/image-to-code-skill`) · MIT

### Three.js Skills
✅ **Útil conforme o caso** · 💰 Grátis

> Conhecimento preciso da API do Three.js para o agente parar de inventar código 3D.

**O que faz:** cobre construtores, imports, padrões e performance, dividido por tema: fundamentos, loaders (GLTF, Draco), animação, shaders, pós-processamento e interação.

**Quando usar:** em projetos web com cenas 3D, modelos, shaders ou efeitos.

**Instalar:** clone o repo e copie a pasta `.claude/skills` para o seu projeto.

🔗 [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) · MIT

### Expo Skills
🧪 **Pouco avaliada** · 💰 Grátis* · 🧩 Claude Code, Codex, Cursor, OpenCode, GitHub Copilot, Windsurf, Gemini e outros

> Skills da Expo para criar, publicar, atualizar e depurar apps Expo e React Native.

**O que faz:** reúne skills para Expo Router, animações, UI nativa, busca de dados, módulos nativos, upgrade de SDK e EAS (builds, lojas, EAS Update, workflows). A skill de EAS Update manda usar `update:configure` em vez de escrever `updates.url` e `runtimeVersion` à mão, e explica quando basta uma atualização OTA e quando é preciso um novo build.

**Quando usar:** em qualquer tarefa com Expo ou EAS, como montar telas com Expo Router, configurar atualizações OTA, subir para a TestFlight ou migrar de SDK. A skill `expo-overview` serve de porta de entrada e indica a skill certa.

> [!NOTE]
> As skills do grupo de serviços usam o EAS, que tem plano gratuito e limites ou planos pagos. Cada uma abre com um aviso de custo. Builds locais são gratuitos.

> [!NOTE]
> O plugin inclui o servidor MCP da Expo, que se conecta a um endereço externo.

**Instalar:**
```bash
npx skills@latest add expo/skills --skill '*'
```
No Claude Code, também dá para instalar o plugin:
```bash
claude plugin install expo@claude-plugins-official
```
🔗 [expo/skills](https://github.com/expo/skills) · MIT

[↑ Índice](#índice)

---

## Backend

### Cloudflare Skills
✅ **Útil conforme o caso** · 💰 Grátis* · 🧩 Claude Code, Codex, Cursor, VS Code/GitHub Copilot, OpenCode

> Skills oficiais da Cloudflare para criar apps em Workers, no Agents SDK e no resto da plataforma.

**O que faz:** ajuda o agente a escolher os produtos da Cloudflare para o que você descreve e a decidir entre a CLI `cf` e o Wrangler conforme o projeto. Cobre Workers, Durable Objects, Turnstile, Cloudflare One e outros. Manda consultar a documentação atual antes de citar limites ou campos de API e usar `--dry-run` antes de comandos que alteram recursos.

**Quando usar:** ao começar ou manter um projeto na Cloudflare, ao investigar uma página de erro 52x ou 1xxx, ou quando um agente precisa acessar uma URL protegida pelo Cloudflare Access usando service token.

> [!NOTE]
> O plugin inclui o servidor MCP oficial da Cloudflare, que se conecta a um endereço externo. As skills são gratuitas, mas os produtos da plataforma têm preços próprios.

**Instalar:**
```bash
npx skills add https://github.com/cloudflare/skills
```
No Claude Code, também dá para usar o marketplace de plugins:
```bash
/plugin marketplace add cloudflare/skills
/plugin install cloudflare@cloudflare
```
🔗 [cloudflare/skills](https://github.com/cloudflare/skills) · Apache-2.0

### Supabase Agent Skills
✅ **Útil conforme o caso** · 💰 Grátis · 🧩 Claude Code, GitHub Copilot, Cursor, Cline e outros

> Skills da Supabase para trabalhar com Auth, RLS, Edge Functions e Postgres sem cair em armadilhas de segurança.

**O que faz:** a skill `supabase` manda conferir o changelog e a documentação atual antes de implementar, verificar cada correção com uma consulta de teste e seguir um checklist de segurança. O checklist inclui não usar `user_metadata` em decisões de autorização, ativar RLS nas tabelas expostas e criar views com `security_invoker`. A `supabase-postgres-best-practices` traz regras de índices, conexões, bloqueios e RLS, com exemplos de SQL errado e certo.

**Quando usar:** ao mexer em qualquer produto da Supabase, ao depurar login, sessões, JWT ou RLS, ao escrever migrations e ao investigar consultas lentas.

> [!NOTE]
> O plugin inclui o servidor MCP da Supabase, que se conecta a um endereço externo.

**Instalar:**
```bash
npx skills add supabase/agent-skills
```
🔗 [supabase/agent-skills](https://github.com/supabase/agent-skills) · MIT

[↑ Índice](#índice)

---

## Testes

> 💡 **agent-browser** e **Playwright CLI** fazem praticamente o mesmo trabalho. Escolha um.

### Playwright CLI
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, GitHub Copilot, Cursor e outros

> Skill oficial da Microsoft para o agente controlar um navegador de verdade.

**O que faz:** ensina o agente a usar o `playwright-cli` para abrir páginas, clicar, preencher formulários, tirar screenshots, ler o console e as requisições de rede e rodar código Playwright direto na página. A árvore de acessibilidade é salva em disco e o agente recebe só um resumo, o que gasta bem menos tokens que o Playwright MCP.

**Quando usar:** para o agente testar o que acabou de construir (fluxos, formulários, validações), reproduzir bugs, conferir a UI visualmente ou automatizar tarefas em sites.

> [!NOTE]
> **CLI x MCP:** os dois fazem a mesma coisa, mas a Microsoft fez o CLI pensando em agentes de código, por ser mais econômico. Use um só.

**Requisitos:** Node e um navegador instalado pelo Playwright (`npx playwright install chromium`)

**Instalar** (no projeto atual):
```bash
npm install -g @playwright/cli
playwright-cli install --skills
# alternativa:
npx skills add https://github.com/microsoft/playwright-cli --skill playwright-cli
```
🔗 [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli)

### agent-browser
⭐ **Recomendada** · 💰 Grátis e local (integrações na nuvem são pagas e opcionais) · 🧩 Claude Code, Codex, Cursor e qualquer agente que leia SKILL.md

> CLI da Vercel, feita em Rust, para o agente controlar um Chrome de verdade. É a skill mais instalada do skills.sh.

**O que faz:** abre páginas, clica, preenche formulários, extrai texto e dados, tira screenshots e espera elementos. Em vez de ler o HTML bruto, o agente recebe uma "foto" da árvore de acessibilidade com referências curtas para cada elemento (`@e1`, `@e2`...) e usa essas referências para interagir, gastando cerca de 200 a 400 tokens por página. Não depende de Playwright nem Puppeteer.

**Quando usar:** para testar fluxos de ponta a ponta em um site rodando, automatizar tarefas web de vários passos ou extrair dados de páginas atrás de um login seu.

**Por que esta e não o Playwright CLI:** é mais rápida e econômica. Prefira o Playwright CLI se você já usa Playwright nos testes.

> [!NOTE]
> A skill instalada é só um ponteiro. As instruções vêm do próprio CLI (`agent-browser skills get core`), então ficam sempre em dia com a versão instalada. As integrações com Vercel Sandbox e AWS AgentCore são pagas.

**Instalar** (baixa o Chrome na primeira vez):
```bash
npm i -g agent-browser && agent-browser install
npx skills add vercel-labs/agent-browser
# no Mac também dá com:
brew install agent-browser
```
🔗 [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) · Apache-2.0

[↑ Índice](#índice)

---

## Qualidade de código

### Ponytail
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex, Cursor, OpenCode, Gemini e outros

> Faz o agente escrever o mínimo de código necessário.

**O que faz:** prioriza o que já existe (HTML nativo, biblioteca padrão, dependências do projeto), mantendo validação, tratamento de erros, segurança e acessibilidade. Os atalhos ficam marcados com um comentário `ponytail:`.

**Quando usar:** quando o agente cria abstrações, classes e libs desnecessárias, ou para gastar menos tokens e tempo.

**Comandos:**
| Comando | O que faz |
|---|---|
| `/ponytail` | Ativa (`/ponytail off` desliga) |
| `/ponytail-review` · `/ponytail-audit` | Apontam o que cortar |
| `/ponytail-debt` | Lista atalhos pendentes |
| `/ponytail-help` | Ajuda |

**📊 Resultado real:** o autor diz que o código cai cerca de 54%. Um teste independente da JetBrains mediu cerca de 15% a menos de código e 10% a menos de custo, com ganho maior onde o agente exageraria.

**Instalar (Claude Code)** — precisa do Node no PATH:
```
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```
🔗 [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) · MIT

### Context7
⭐ **Recomendada** · 💰 Grátis (com conta; o login aumenta os limites) · 🧩 Claude Code, Cursor, OpenCode e qualquer agente com terminal ou MCP

> Busca a documentação atual da biblioteca antes de o agente escrever código, para ele não inventar APIs nem usar versões antigas.

**O que faz:** quando você vai usar uma biblioteca, o agente consulta a documentação atualizada dela num índice hospedado pela Upstash, em vez de confiar no que aprendeu no treino. Funciona de dois jeitos:
| Modo | Como funciona |
|---|---|
| **Skill + CLI** (`ctx7`) | O agente roda `ctx7 library` e `ctx7 docs` no terminal. Não precisa de MCP. |
| **Servidor MCP** | O agente chama as ferramentas do Context7 diretamente |

Dá para apontar a biblioteca exata no pedido, como *"use context7 com /vercel/next.js para o app router"*. O `ctx7` também busca, instala e gera skills (`ctx7 skills search`, `ctx7 skills suggest`), o que ajuda na curadoria deste repositório.

**Quando usar:** em projetos com bibliotecas que mudam rápido, ou quando você vai atualizar para uma versão mais nova que o conhecimento do modelo.

**📊 Resultado real:** num teste independente com uma versão de SDK mais nova que o modelo, o Claude Code acertou 0 de 9 tentativas sem o Context7 e 7 de 9 com ele.

**MCP ou CLI?** Os dois gastam pouco contexto. Use o MCP onde o agente suporta MCP, e a skill com CLI em qualquer agente que tenha terminal.

> [!WARNING]
> - O setup faz login na sua conta Context7 e cria uma chave de API.
> - Suas consultas vão para os servidores do Context7, então evite colar código confidencial nos pedidos.
> - Existem cópias do repositório em outras contas. Use o da `upstash`.

**Instalar (Claude Code)** — escolha CLI ou MCP; com `--cli`, vai direto para a skill:
```bash
npx ctx7 setup --claude
```
Ou como plugin:
```
/plugin marketplace add upstash/context7
/plugin install context7@context7-marketplace
```
Outros agentes: troque `--claude` por `--cursor`, `--opencode` ou `--universal`. Para remover: `npx ctx7 remove`.

🔗 [upstash/context7](https://github.com/upstash/context7) · MIT

[↑ Índice](#índice)

---

## Workflow e engenharia

### Matt Pocock Skills
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex e outros

> As skills que o Matt Pocock usa no dia a dia para engenharia de verdade, não vibe coding.

**O que faz:** corrige falhas comuns dos agentes, como não entender o pedido ou estruturar mal o código. Você escolhe quais instalar:

| Skill | O que faz |
|---|---|
| `tdd` | Ciclo red-green-refactor, uma fatia vertical por vez |
| `diagnose` | Investiga bugs difíceis e regressões de performance com método (reproduzir, minimizar, hipóteses, instrumentar, corrigir, teste de regressão) |
| `to-prd` | Transforma a conversa em um PRD |
| `improve-codebase-architecture` | Aponta melhorias de design e gera um relatório em HTML |
| `zoom-out` | Visão de alto nível de um trecho de código desconhecido |
| `git-guardrails-claude-code` | Hooks que bloqueiam comandos git perigosos (push, reset --hard, clean) |
| `caveman` | Respostas ultracomprimidas, com cerca de 75% menos tokens |
| `ask-matt` | Indica qual skill serve para a sua situação |

Também fazem parte do pacote: [Grilling](#grilling-grill-me-e-grill-with-docs) e [teach](#teach-matt-pocock).

**Quando usar:** em projetos sérios, quando você quer que o agente siga um processo (PRD, issues, TDD, diagnóstico) em vez de sair codando. Se você já usa o Superpowers, escolha um dos dois.

**Instalar:**
```bash
npx skills@latest add mattpocock/skills
```
Escolha as skills (inclua `setup-matt-pocock-skills`) e rode `/setup-matt-pocock-skills` uma vez por repo.

🔗 [mattpocock/skills](https://github.com/mattpocock/skills)

### Grilling (grill-me e grill-with-docs)
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex e outros

> Em vez de sair codando, o agente te interroga sobre o plano até cada decisão estar resolvida.

**O que faz:** faz perguntas detalhadas sobre o plano ou design, uma rodada por vez e sempre com uma resposta recomendada, até cada ramo da árvore de decisões estar resolvido. Ataca a causa mais comum de erro do agente: o pedido mal explicado.

| Comando | O que faz |
|---|---|
| `/grill-me` | Só a entrevista. Serve para qualquer plano, inclusive fora de código. |
| `/grill-with-docs` | A mesma entrevista aplicada ao repositório. Confronta o plano com o modelo de domínio e, conforme as decisões fecham, atualiza o glossário (`CONTEXT.md`) e registra ADRs (`docs/adr/`). |

**Quando usar:** antes de começar uma feature ou mudança grande. É o primeiro passo do fluxo do Matt: **grill-with-docs → spec → tickets → implementação → code review**.

**Grilling x Brainstorming:** os dois esclarecem o pedido antes de codar. O Grilling é sob demanda e registra as decisões no repo. O [Brainstorming](#brainstorming) é automático e termina em especificação e plano. Escolha um.

> [!IMPORTANT]
> O `grill-with-docs` só funciona junto com as skills `grilling` e `domain-modeling`, então instale as três. Ele escreve arquivos no repositório e só roda quando você digita o comando.

**Instalar** (para o `grill-me`, adicione `--skill=grill-me`):
```bash
npx skills@latest add mattpocock/skills --skill=grill-with-docs --skill=grilling --skill=domain-modeling
```
🔗 [mattpocock/skills](https://github.com/mattpocock/skills) · MIT

### find-skills
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex, Cursor e qualquer agente compatível com o skills.sh

> Transforma o agente em um buscador de skills.

**O que faz:** quando você pergunta "como faço X?" ou "existe uma skill para X?", ele pesquisa no registro do skills.sh (`npx skills find <termo>`), mostra as opções com o que cada uma faz, o comando de instalação e o link, e instala se você aprovar.

**Quando usar:** para descobrir skills novas sem sair do agente, ou quando você está prestes a fazer algo comum e quer saber se já existe uma skill pronta.

> [!WARNING]
> As versões mais recentes conferem a qualidade antes de recomendar (de preferência mais de mil instalações, fontes oficiais como `vercel-labs`, `anthropics` e `microsoft`, e estrelas no GitHub). Mesmo assim, confira o repo antes de instalar: já existem cópias falsas de skills populares com malware.

**Requisitos:** Node.js

**Instalar:**
```bash
npx skills add vercel-labs/skills --skill find-skills
```
🔗 [vercel-labs/skills](https://github.com/vercel-labs/skills)

### Superpowers
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Cursor, Codex, OpenCode, Gemini CLI, Copilot CLI e outros

> Pacote do Jesse Vincent (obra) que dá ao agente um processo de engenharia disciplinado, aplicado sozinho em toda sessão.

**O que faz:** brainstorming para refinar o design antes de codar (`/superpowers:brainstorm`, veja o card [Brainstorming](#brainstorming)), planejamento e execução em etapas, TDD, debugging sistemático, pedir e receber code review, e uma skill para criar e testar suas próprias skills. Ao iniciar cada sessão, um hook carrega a skill `using-superpowers`, então o agente encontra e usa a skill certa para cada tarefa sem você precisar chamar.

**Quando usar:** quando você quer que o agente siga sempre o mesmo método (entender, planejar, testar, revisar) em vez de sair codando.

> [!NOTE]
> **Superpowers x Matt Pocock:** atacam o mesmo problema. O Superpowers age sozinho em toda sessão; o do Matt Pocock é sob demanda. Usar os dois tende a duplicar instruções, então escolha um como base.

**Instalar (Claude Code)** — está no marketplace oficial da Anthropic:
```
/plugin install superpowers@claude-plugins-official
```
Alternativa:
```
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace
```
🔗 [obra/superpowers](https://github.com/obra/superpowers)

### Brainstorming
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex, Cursor, Copilot, Gemini CLI e outros

> A skill de design colaborativo do Superpowers, instalada sozinha. Nenhuma linha de código antes de você aprovar o design.

**O que faz:** antes de criar qualquer coisa, o agente verifica o que realmente sabe do pedido. Se for simples e claro, ele faz e pronto. Se faltar algo importante, ele trava a implementação e conduz uma conversa: explora o contexto do projeto, faz perguntas de esclarecimento, propõe abordagens, apresenta o design, escreve a especificação, revisa com você e só segue com o seu aval. Pode usar um apoio visual para mockups, diagramas e comparação de layouts. No fim, chama a skill `writing-plans` para transformar a especificação num plano de implementação.

**Quando usar:** antes de qualquer feature, componente ou mudança de comportamento em que o "o quê" e o "por quê" ainda não estão claros.

**📊 Adoção:** cerca de 458 mil instalações no skills.sh, aprovada nas três auditorias de segurança do site (Gen Agent Trust Hub, Socket e Snyk).

> [!IMPORTANT]
> - **Se você já usa o [Superpowers](#superpowers),** não instale de novo: ela já vem no pacote.
> - **Instalada sozinha,** ela chama a `writing-plans` no final, então instale as duas.
> - **Ela concorre com o [Grilling](#grilling-grill-me-e-grill-with-docs):** os dois esclarecem o pedido antes de codar, então escolha um.

> [!WARNING]
> Existem dezenas de cópias com o mesmo nome no skills.sh. Instale do `obra/superpowers`.

**Instalar:**
```bash
npx skills add https://github.com/obra/superpowers --skill brainstorming --skill writing-plans
```
🔗 [obra/superpowers](https://github.com/obra/superpowers)

### Prompt Master
✅ **Útil conforme o caso** · 💰 Grátis · 🧩 claude.ai (recomendado pelo autor), Claude Code e outros

> Transforma um pedido solto em um prompt enxuto e pronto para a ferramenta de IA que você vai usar.

**O que faz:** recebe uma ideia bagunçada e devolve um único prompt otimizado, em oito passos:
1. Detecta para qual ferramenta é o prompt.
2. Extrai a intenção: tarefa, entrada, saída, restrições, critério de pronto etc.
3. Faz **no máximo 3 perguntas** quando falta algo essencial.
4. Escolhe sozinho o modelo de prompt certo.
5. Aplica só técnicas seguras.
6. Confere os modelos mais recentes quando o pedido depende disso.
7. Corta toda palavra que não muda o resultado.
8. Entrega um bloco pronto para copiar, com uma linha explicando a estratégia.

Tem perfis para mais de 30 ferramentas (Claude Code, Cursor, Codex, ChatGPT, Midjourney, Sora, ElevenLabs, n8n e outras) e detecta 37 padrões que fazem você gastar créditos à toa, como pedido vago, falta de critério de pronto ou agente sem limite de arquivos. Em conversas longas, monta um "bloco de memória" com as decisões já tomadas, para o próximo prompt não contradizer o que veio antes.

**Quando usar:** quando você vai pedir algo grande a um agente (ou a outra IA) e quer acertar na primeira tentativa. Ex.: *"escreva um prompt para o Claude Code criar uma API REST, me pergunte o que precisar"* ou `/prompt-master` seguido da ideia.

**Diferença para Grilling e Brainstorming:** o Prompt Master gera um **prompt** para você colar em outra ferramenta, com poucas perguntas. O [Grilling](#grilling-grill-me-e-grill-with-docs) e o [Brainstorming](#brainstorming) mantêm a conversa até fechar o plano e depois executam no próprio agente.

**📊 Adoção:** cerca de 16 mil estrelas no GitHub. Passou nas 3 varreduras de segurança do Skillselion. Não há teste independente de eficácia, por isso o selo ✅.

> [!NOTE]
> Está na versão 1.8.0, já atualizada para os modelos atuais. Exclui de propósito técnicas que tendem a gerar respostas imprevisíveis, como Tree of Thought e encadeamento de prompts.

> [!WARNING]
> Há outras skills com o mesmo nome no skills.sh, de outros autores. Instale do repositório `nidhinjs`.

**Instalar:**
- **claude.ai** (recomendado pelo autor): baixe o repo como ZIP e envie como skill nas configurações.
- **Claude Code:**
  ```bash
  mkdir -p ~/.claude/skills
  git clone https://github.com/nidhinjs/prompt-master.git ~/.claude/skills/prompt-master
  ```
- **Outros agentes:**
  ```bash
  npx skills add https://github.com/nidhinjs/prompt-master --skill prompt-master
  ```

🔗 [nidhinjs/prompt-master](https://github.com/nidhinjs/prompt-master) · MIT

### Skill Creator
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code (completa), claude.ai (versão reduzida), Codex, Cursor e outros

> Skill oficial da Anthropic para criar, testar e melhorar as suas próprias skills, com evidência de que a skill funciona.

**O que faz:** conduz o ciclo inteiro de criação de uma skill:
1. **Entende o que você quer.** Faz perguntas, ou extrai da conversa um processo que você acabou de fazer com o agente.
2. **Escreve o rascunho.** Monta o SKILL.md e as pastas de apoio (`scripts/`, `references/`, `assets/`) no padrão certo.
3. **Testa.** Cria de 2 a 3 pedidos realistas e roda cada um com e sem a skill, para comparar.
4. **Mostra os resultados.** Gera um visualizador em HTML com as saídas lado a lado, onde você deixa comentários, e um benchmark com taxa de acerto, tempo e tokens.
5. **Melhora.** Reescreve a skill com base no seu feedback e repete até ficar bom.

No fim, ainda otimiza a descrição (o texto que decide quando o agente usa a skill), testando pedidos que deveriam e que não deveriam acioná-la.

**Quando usar:** para transformar um processo que você repete em uma skill, para consertar uma skill que o agente ignora ou usa errado, ou para provar com números que uma versão nova é melhor que a antiga. Ex.: `/skill-creator`, *"transforme o que fizemos agora em uma skill"* ou *"minha skill de deploy quase nunca é usada, melhore a descrição"*.

**Modos:**
| Pedido | O que ela faz |
|---|---|
| Criar do zero | Entrevista → rascunho → testes → sua revisão → nova versão |
| Melhorar uma existente | Guarda uma cópia da versão antiga e compara com a nova |
| Otimizar a descrição | Cria 20 pedidos de teste, separa parte para validação e roda até 5 rodadas, escolhendo a melhor versão pelos pedidos de validação |
| Comparação cega | Um agente independente julga duas saídas sem saber qual é qual |

**Onde funciona melhor:**
| Ambiente | O que dá para fazer |
|---|---|
| Claude Code | Tudo: testes em paralelo, comparação com e sem a skill, benchmark, visualizador e otimização da descrição |
| claude.ai | Rascunho, testes um por um e revisão na própria conversa. Sem benchmark, sem comparação com e sem a skill e sem otimização da descrição. |
| Outros agentes | O rascunho funciona. O ciclo de avaliação depende do `claude -p`, do Claude Code. |

> [!NOTE]
> Gasta bastante. Cada rodada roda cada teste duas vezes (com e sem a skill), e a otimização da descrição repete cada pedido três vezes por rodada. Se você só quer um rascunho rápido, diga isso: ela pula a avaliação.

> [!WARNING]
> Também vem dentro do pacote `example-skills` do repositório `anthropics/skills`. Instale por um caminho só, senão ela aparece duplicada e gasta contexto. Foi relatado que o `claude plugin update` pode dizer que ela já está na última versão sem atualizar de fato. Na dúvida, desinstale e instale de novo.

**Combina com:** o [Superpowers](#superpowers), que tem a própria skill de criar e testar skills (escolha uma das duas para isso). Os testes dela também servem de evidência antes de dar ⭐ a uma skill sua.

**Requisitos:** Python (para o benchmark, o visualizador e o empacotamento)

**Instalar (Claude Code):**
```
/plugin install skill-creator@claude-plugins-official
```
Outros agentes:
```bash
npx skills add anthropics/claude-plugins-official --skill skill-creator
```
🔗 [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) · Apache-2.0

### Graphify
✅ **Útil conforme o caso** · 💰 Leitura do código grátis; documentos gastam do seu plano

> Transforma o projeto em um grafo de conhecimento que o agente consulta em vez de dar grep em tudo.

**O que faz:** lê código, docs, PDFs e imagens e gera um `graph.html` interativo, um `GRAPH_REPORT.md` com os conceitos principais e um `graph.json` para consultas.

**Quando usar:** em bases de código grandes ou desconhecidas, para o agente entender a arquitetura antes de mexer. Em projetos pequenos não compensa.

> [!NOTE]
> A passada sobre documentos usa modelo e gasta do seu plano. O serviço na nuvem é outro produto.

**Instalar** (o pacote tem dois "y"):
```bash
uv tool install graphifyy
graphify install
```
Depois, no agente, rode `/graphify .`

🔗 [safishamsi/graphify](https://github.com/safishamsi/graphify) · Apache-2.0

### claude-mem
✅ **Útil conforme o caso** · 💰 Grátis e local (CMEM Pro, hospedado, é pago e opcional) · 🧩 Claude Code, Codex, Gemini CLI, OpenCode, Copilot e outros

> Memória persistente para o agente: ele não relê o que já analisou nem repete erros que você já corrigiu.

**O que faz:** durante a sessão, registra o que o agente faz (arquivos lidos, ferramentas usadas, decisões), comprime isso com IA em observações estruturadas e guarda num banco local (`~/.claude-mem/claude-mem.db`). Na próxima sessão, injeta o contexto relevante automaticamente. Tem busca no histórico (skill `mem-search`) e um painel em `http://localhost:37777` para ver as memórias sendo criadas.

**Quando usar:** em projetos longos, ou quando você alterna entre várias bases de código e cansa de reexplicar o contexto.

> [!WARNING]
> - A compressão gasta do seu plano do Claude por padrão. Dá para apontar para um modelo mais barato ou gratuito (Gemini Flash Lite, OpenRouter).
> - Instale pelo `/plugin` ou pelo `npx claude-mem install`. O `npm install -g claude-mem` instala só a biblioteca, sem os hooks.
> - Se você usa o ECC, ele já tem memória entre sessões, então evite os dois juntos.

**Requisitos:** Node 20+ (Bun e uv são instalados automaticamente)

**Instalar (Claude Code)** — depois, reinicie o Claude Code:
```
/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem
```
Para outros agentes: `npx claude-mem install --ide <agente>`

🔗 [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)

[↑ Índice](#índice)

---

## IA e machine learning

### DeepEval
✅ **Útil conforme o caso** · 💰 Grátis (as métricas pagam chamadas a um LLM juiz) · 🧩 Claude Code, Cursor e outros

> Skills da Confident AI para montar e rodar avaliações (evals) de apps de IA em Python com o DeepEval.

**O que faz:**
| Skill | O que faz |
|---|---|
| `deepeval` | Monta uma suíte de evals com pytest, gera casos de teste de referência a partir dos seus documentos e roda um ciclo de melhoria |
| `deepeval-tracing` | Instrumenta o app com `@observe` e integrações como LangGraph e CrewAI |
| `deepeval-otel` | Envia traces por OpenTelemetry para o Confident AI, sem o pacote do DeepEval |

**Quando usar:** quando você constrói um chatbot, RAG ou agente em Python e quer medir a qualidade das respostas a cada mudança, em vez de conferir no olho.

> [!WARNING]
> - Cada métrica usa um LLM como juiz (OpenAI por padrão; também aceita Anthropic, Gemini ou modelo local), e essas chamadas são cobradas pelo provedor.
> - A biblioteca envia telemetria por padrão. Para desligar: `export DEEPEVAL_TELEMETRY_OPT_OUT=1`.
> - As skills incentivam enviar resultados e traces ao Confident AI, serviço do mantenedor com planos pagos. A `deepeval-otel` só funciona com conta lá.

**Requisitos:** Python 3.10+ e `pip install -U deepeval`

**Instalar (Claude Code):**
```
/plugin install deepeval@claude-plugins-official
```
Outros agentes:
```bash
npx skills add confident-ai/deepeval --skill deepeval
```
🔗 [confident-ai/deepeval](https://github.com/confident-ai/deepeval) · Apache-2.0

### Hugging Face Skills
✅ **Útil conforme o caso** · 💰 Grátis (treino no HF Jobs exige plano pago) · 🧩 Claude Code, Codex, Gemini CLI, Cursor e outros

> Skills oficiais do Hugging Face para o agente trabalhar no Hub: modelos, datasets, Spaces e treino na nuvem.

**O que faz:** a `hf-cli` ensina o CLI `hf` para baixar, subir e gerenciar repositórios no Hub. As outras skills cobrem fine-tuning de modelos de linguagem (TRL) e de visão no HF Jobs, datasets, Spaces com Gradio e ZeroGPU, papers, modelos locais e Transformers.js no navegador, com comandos reais e um script para estimar o custo do treino.

**Quando usar:** quando você treina, avalia ou publica modelos e datasets no Hugging Face e quer que o agente faça isso por você.

> [!CAUTION]
> - **Custo:** o treino roda no HF Jobs, que exige plano Pro, Team ou Enterprise e cobra a GPU pelo tempo de uso. Peça ao agente o custo estimado antes de enviar um job.
> - **Instale pelo repositório:** a versão do marketplace oficial da Anthropic está desatualizada e inclui uma skill de treino antiga que manda o agente enviar o job pago na hora, sem confirmar.
> - **Uploads:** repositórios novos no Hub são públicos por padrão. Peça `private` quando for o caso.
> - **Token e AWS:** as skills usam um token do Hugging Face com permissão de escrita, e as `hf-cloud-*` criam permissões (roles IAM) na sua conta AWS.

**Requisitos:** conta no Hugging Face, CLI `hf` e `uv`

**Instalar (Claude Code)**, só a skill principal:
```
/plugin marketplace add huggingface/skills
/plugin install hf-cli@huggingface-skills
```
As outras entram uma a uma com `hf skills add <nome>`. Em outros agentes:
```bash
npx skills add huggingface/skills --skill hf-cli
```
🔗 [huggingface/skills](https://github.com/huggingface/skills) · Apache-2.0

[↑ Índice](#índice)

---

## Vídeo

> [!TIP]
> Para vídeo por código, escolha uma base, **Remotion** ou **HyperFrames**, e teste as outras skills em cima dela.

### Skills do Remotion
⭐ **Recomendada** · 💰 Grátis* (licença paga para empresas acima de certo porte)

> As skills oficiais do Remotion, framework de vídeo em React.

**O que faz:** ensinam o agente a criar projetos, animar, fazer legendas e mapas animados, abrir o preview, renderizar e consultar a documentação atual.

**Quando usar:** em qualquer projeto Remotion. Na dúvida, comece por `/remotion-best-practices`.

> [!NOTE]
> O uso é grátis, mas o repo não declara licença, então o texto não pode ser copiado. O Remotion em si é grátis para pessoas e equipes pequenas; empresas acima de um certo tamanho pagam licença.

**Instalar:**
```bash
npx skills add remotion-dev/skills
# ou, dentro de um projeto Remotion:
npx remotion skills add
```
🔗 [remotion-dev/skills](https://github.com/remotion-dev/skills)

### HyperFrames
⭐ **Recomendada** · 💰 Grátis* (modelos prontos e cópia de vídeo de referência pedem conta paga)

> Framework da HeyGen que transforma HTML, CSS e animações em MP4. É a alternativa ao Remotion sem cobrança para empresas.

**O que faz:** as skills ensinam o agente a planejar, compor, animar (GSAP, Lottie, Three.js etc.), checar e renderizar. Tem extras para narração, transcrição, remoção de fundo e site → vídeo.

**Quando usar:** como base para vídeos feitos por código.

> [!NOTE]
> Renderizar, conferir e medir são grátis e locais. Baixar modelos prontos e copiar um vídeo de referência pedem conta paga.

**Requisitos:** Node 22+ e FFmpeg

**Instalar** (use com `/hyperframes`):
```bash
npx skills add heygen-com/hyperframes
```
🔗 [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) · Apache-2.0

### Lemo-Opuscar
⭐ **Recomendada** · 💰 Grátis, sem serviços pagos · 🧩 Claude Code (plugin); em outros agentes, copie `plugin/skills/lemo-opuscar/` para a pasta de skills

> O agente dirige, desenha, compõe a trilha, mixa e renderiza um curta inteiro em código, em dezenas de estilos de filme.

**O que faz:** estilos como pintura a óleo, aquarela, ukiyo-e, briefing de satélite, vista explodida de produto, documentário e outros. Cada quadro é desenhado com Canvas e WebGL, a trilha original usa uma biblioteca gratuita de samples e a narração é feita com voz local. Não usa modelo de geração de vídeo nem banco de imagens. Os estilos "Evidence Films" trabalham com material real, com cada número medido ou com fonte.

**Quando usar:** para curtas, clipes musicais, vídeos documentais ou de dados com visual marcante. Peça o filme dizendo o estilo, ou digite `/lemo-opuscar:lemo-opuscar` sem nada para abrir um menu guiado. Dá para adaptar um estilo à sua marca (fica salvo em `~/lemo-my-styles/`).

> [!WARNING]
> - Os estilos foram calibrados para o Claude Opus 5.5 e podem não sair iguais com outros modelos.
> - Não serve para editar ou converter vídeos que você já tem.
> - No primeiro uso, baixa a biblioteca para `~/lemo-opuscar`.

**Requisitos:** Node 20+, FFmpeg e Python 3.11+ (ou uv)

**Instalar (Claude Code):**
```bash
claude plugin marketplace add lemomo-ai/lemo-opuscar
claude plugin install lemo-opuscar@lemolab
```
🔗 [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) · MIT

### FFmpeg Skill
🧪 **Pouco avaliada** · 💰 Grátis e local, sem chave de API nem conta · 🧩 Claude Code, Cursor, Codex

> Um editor de vídeo com FFmpeg local, que analisa, edita e confere o resultado.

**O que faz:** cortes, legendas animadas (até estilo karaokê) e formatos para Shorts, Reels e afins.

**Quando usar:** para edição ou conversão de vídeo e áudio sem nuvem.

**Instalar:**
```bash
npx ffmpeg-skill
npx ffmpeg-skill doctor   # checa o FFmpeg
```
🔗 [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) · MIT

### Claude Shorts
🧪 **Pouco avaliada** · 💰 Grátis* (renderiza com Remotion: vale a mesma regra de licença para empresas)

> Transforma vídeos longos em shorts verticais.

**O que faz:** transcreve, dá nota aos melhores trechos (gancho, coerência, emoção, valor, desfecho), pergunta quais você quer e exporta com legendas animadas para YouTube Shorts, TikTok ou Reels.

**Quando usar:** para tirar cortes de podcasts, palestras e lives. Para a comparação com o YouTube Clipper, veja [Escolha uma](#escolha-uma-não-instale-juntas).

**Requisitos:** FFmpeg, Python 3.10+, Node 18+. GPU NVIDIA recomendada. No Windows, só via WSL.

**Instalar** (use com `/shorts`):
```bash
git clone https://github.com/AgriciDaniel/claude-shorts.git
cd claude-shorts
bash setup.sh
bash install.sh
```
🔗 [AgriciDaniel/claude-shorts](https://github.com/AgriciDaniel/claude-shorts) · MIT

### explainroo
🧪 **Pouco avaliada** · 💰 Grátis e local (vozes ElevenLabs, clipes por IA e publicação automática são pagos e opcionais)

> O agente escreve o roteiro e as cenas, e o explainroo gera um vídeo explicativo narrado em MP4.

**O que faz:** a voz (Kokoro) e o sincronismo das palavras (Whisper) rodam no seu computador. Tem vários estilos visuais, tamanhos por rede, legendas e demos de produto com cursor.

**Quando usar:** para tutoriais, explicações técnicas, demos de produto e vídeos curtos narrados.

**Requisitos:** testado no Linux. Mac e Windows tiveram menos testes.

**Instalar:** diga ao agente:
> use explainroo: rode `npx --yes explainroo docs` e siga o que aparecer

🔗 [vincentsch/explainroo](https://github.com/vincentsch/explainroo) · MIT

### Ghost Editor
🧪 **Pouco avaliada** · 💰 Grátis* · 🍎 Só Mac com Apple Silicon

> Transforma gravações brutas de você falando para a câmera em reels verticais.

**O que faz:** legendas que não cobrem o rosto, B-roll e motion graphics. Você escolhe um estilo de uma palavra (clean, pop, cinematic, kinetic...). Roda em cima do HyperFrames.

**Quando usar:** para reels de "cabeça falante" no Instagram, TikTok ou Shorts.

> [!NOTE]
> O código é grátis. A narração de um dos estilos usa serviço pago. A checagem de B-roll usa uma chave Gemini no plano gratuito, e os quadros vão para o Google.

**Requisitos:** Mac com Apple Silicon (não testado em Linux) e cerca de 4 GB livres

**Instalar:**
```bash
git clone https://github.com/kurbaitaev/ghost-editor ~/.claude/skills/ghost-editor
bash ~/.claude/skills/ghost-editor/scripts/doctor.sh
```
🔗 [kurbaitaev/ghost-editor](https://github.com/kurbaitaev/ghost-editor) · MIT

### motion-video-kit
🧪 **Pouco avaliada** · 💰 Grátis (geração de material por modelo pago é opcional)

> Comerciais no estilo "vídeo de lançamento" para negócios reais.

**O que faz:** combina imagens de IA, motion em HTML/GSAP e Three.js, com loop de crítica independente, regras de qualidade e design de som. Obriga a rotular imagens de IA.

**Quando usar:** para vídeos promocionais e institucionais de empresas.

**Requisitos:** FFmpeg. Opcional: Node 22+ e HyperFrames.

**Instalar:**
```bash
git clone https://github.com/echris6/motion-video-kit.git
cp -r motion-video-kit/business-motion-film ~/.claude/skills/
```
🔗 [echris6/motion-video-kit](https://github.com/echris6/motion-video-kit) · MIT

### Motion Skills
🧪 **Pouco avaliada** · 💰 Quase tudo grátis

> Pacotes de vídeo separados por público.

**O que faz:** pacotes para TikTok/Reels, YouTube, e-commerce, anúncios, animação de dados, explicativos, motion design, tipografia cinética, WebGL e outros.

**Quando usar:** quando você quer um pacote pronto para um tipo específico de vídeo. Instale só o que precisa.

> [!NOTE]
> Ficam de fora do "grátis" os pacotes que dependem de serviço pago: avatar falando, ilustração por modelo e música por IA.

**Instalar:**
```bash
npx skills add iart-ai/<pacote>
# exemplo:
npx skills add iart-ai/data-animation-skills
```
🔗 [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) · MIT

### Awesome Claude Video Skills
🧪 **Pouco avaliada** · 💰 Grátis

> Índice de skills e kits open source de vídeo com agentes, com um ranking de testes comparando os resultados.

**Quando usar:** para descobrir e comparar skills de vídeo. Não instala nada. Das 641 entradas, 118 dependem de serviço pago.

🔗 [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills)

[↑ Índice](#índice)

---

## YouTube

> [!TIP]
> - **Entender vídeos:** use o **Baoyu YouTube Transcript** quando só a fala importa, porque é mais barato. Use o **Claude Video** quando o visual importa (edição, thumbnail, o que aparece na tela).
> - **Ideias de vídeo:** o [last30days](#last30days) pesquisa o que está sendo falado sobre um tema. As fontes do YouTube pedem configuração extra.
> - **Cortes para Shorts:** veja também o [Claude Shorts](#claude-shorts), na seção Vídeo.

### Claude Video
⭐ **Recomendada** · 💰 Grátis* (transcrição por API do Whisper é paga; o Whisper local é grátis) · 🧩 Claude Code, claude.ai, Codex, Cursor, Copilot, Gemini CLI e mais de 50 agentes

> Dá ao agente a capacidade de assistir a um vídeo: baixa, extrai quadros, transcreve e entrega tudo para o Claude analisar.

**O que faz:**
- **Entrada:** aceita um link (YouTube, Loom, TikTok, X, Instagram e centenas de outros sites suportados pelo `yt-dlp`) ou um arquivo local (`.mp4`, `.mov`, `.mkv`, `.webm`).
- **Fala:** busca primeiro a legenda do próprio vídeo. Quando não existe, transcreve o áudio com Whisper.
- **Imagem:** extrai quadros com FFmpeg, ajustando a taxa e a quantidade de quadros à duração, para não estourar o contexto.

**Quando usar:** para analisar o vídeo de um concorrente (ritmo, edição, o que aparece na tela), revisar o seu antes de publicar, entender um tutorial em vídeo ou investigar um bug a partir de uma gravação de tela. Ex.: `/watch` seguido do link e da sua pergunta.

**📊 Adoção:** cerca de 19,8 mil estrelas e 18,8 mil instalações. Atualizado com frequência.

> [!WARNING]
> - Cada quadro é uma imagem enviada ao modelo. Vídeos longos consomem bem mais do seu plano que uma transcrição.
> - Não faz login em nada: só links públicos e arquivos locais.
> - O Whisper local baixa pacotes e modelos de fontes externas (PyPI, Hugging Face) na instalação.
> - No claude.ai, precisa da execução de código ativada, porque roda FFmpeg e `yt-dlp`.

**Requisitos:** Python, FFmpeg e `yt-dlp`. No Mac com Homebrew, ele instala os dois sozinho; no Linux e no Windows, mostra os comandos. Chave de API do Whisper só se o vídeo não tiver legenda e você não usar o Whisper local.

**Instalar (Claude Code):**
```
/plugin marketplace add bradautomates/claude-video
/plugin install watch@claude-video
```
Outros agentes:
```bash
npx skills add bradautomates/claude-video -g
```
No claude.ai: baixe o `watch.skill` da página de releases do repositório e envie como skill.

🔗 [bradautomates/claude-video](https://github.com/bradautomates/claude-video) · MIT

### Baoyu YouTube Transcript
⭐ **Recomendada** · 💰 Grátis, sem chave de API · 🧩 Claude Code, Codex, Cursor e outros

> Baixa a transcrição de vídeos do YouTube já organizada em frases completas, com capítulos, falantes e capa.

**O que faz:**
- **Entrada:** aceita link completo, `youtu.be`, Shorts, link de incorporação ou só o ID do vídeo.
- **Legendas:** baixa as manuais ou automáticas, em vários idiomas por ordem de prioridade, com opção de tradução.
- **Limpeza:** junta os fragmentos que o YouTube entrega palavra por palavra em frases completas, distribuindo os horários corretamente.
- **Extras:** capítulos, identificação de quem está falando e capa do vídeo.
- **Cache:** guarda os dados brutos para reformatar rápido depois.

**Quando usar:** para resumir um vídeo, tirar citações, estudar a estrutura de um concorrente, transformar uma aula em notas ou alimentar outras skills com o texto.

**📊 Avaliação:** cerca de 23 mil instalações. Nota de qualidade 89% na Tessl e risco baixo na varredura da Snyk.

**Combina com:** [Obsidian Skills](#obsidian-skills), para salvar a transcrição como nota no vault, e [Humanizer](#humanizer), para reescrever trechos aproveitados.

> [!WARNING]
> - **Cookies:** o ClawHub marcou a skill como suspeita por causa de uma variável opcional, `YOUTUBE_TRANSCRIPT_COOKIES_FROM_BROWSER`, que passa os cookies do seu navegador para o `yt-dlp`. Não use essa opção.
> - **Pacote grande:** faz parte do `baoyu-skills`, que tem muitas outras skills. Instale só esta, com `--skill`.
> - **Conteúdo não confiável:** a transcrição é texto escrito por quem subiu o vídeo. Se ela "mandar" o agente fazer algo, ele não deve obedecer.

**Instalar:**
```bash
npx skills add JimLiu/baoyu-skills --skill baoyu-youtube-transcript
```
🔗 [JimLiu/baoyu-skills](https://github.com/JimLiu/baoyu-skills) · MIT

### YouTube Agent Skill
🧪 **Pouco avaliada** · 💰 Grátis, sem chave de API nem conta · 🧩 Claude Code, Codex e claude.ai (sem os scripts)

> Onze skills para tocar um canal no YouTube: roteiro, título e thumbnail, edição, retenção, Shorts e auditoria.

**Principais comandos:**
| Comando | O que faz |
|---|---|
| `/yt-script` | Transforma uma ideia em roteiro: 5 ganchos a partir de 21 fórmulas, com nota, e o roteiro falado com os pontos de retenção marcados |
| `/yt-package` | Escreve e revisa título e thumbnail como um par: título cortado, palavras repetidas e termos vagos |
| `/yt-retention` | Lê o CSV de retenção do YouTube Studio e aponta o maior vazamento e uma única mudança para corrigir. Com a legenda (`.srt`), mostra a frase dita em cada queda. |
| `/yt-edit` | Gera uma lista de cortes com horários a partir da transcrição: silêncios, vícios de linguagem e regravações |
| `/yt-chapters` | Capítulos a partir da transcrição, conferidos contra as regras do YouTube para aparecerem |
| `/yt-viral` | O que está funcionando no seu nicho, ranqueado pelo quanto cada vídeo superou a média do próprio canal |
| `/yt-audit` | Auditoria do canal inteiro, terminando em **uma** correção prioritária |

Também tem skills para Shorts, planejamento semanal e respostas a comentários. Todas leem um arquivo com o seu jeito de falar (`~/.claude/youtube/voice.md`). Para criá-lo, mande ao Claude três vídeos seus e peça para escrever o arquivo.

**Quando usar:** se você tem ou vai ter um canal e quer ferramentas focadas, que conferem o próprio resultado com scripts.

> [!NOTE]
> - **Não publica nada** nem faz login na sua conta. Toda skill termina com um bloco para copiar e a pergunta "publicar ou mudar?".
> - **Não inventa números.** Se falta um dado, pergunta a você.
> - **Notas são heurísticas:** a nota do gancho é uma heurística de texto, não uma previsão de desempenho.
> - Os seis scripts são Python puro, sem dependências.

> [!WARNING]
> - **Repositório novo,** publicado num único commit e sem histórico, por isso o selo 🧪.
> - **Dependências entre skills:** o `yt-retention` e o `yt-chapters` usam código do `yt-edit`, então instale o pacote inteiro.
> - **Auditoria:** o Gen Agent Trust Hub marcou risco médio no `yt-retention`, porque o script importa código de outra pasta e o CSV e a legenda entram no contexto sem filtro. O script em si não acessa a rede.

**Instalar:**
```bash
git clone https://github.com/Jakeschincariol/youtube-agent-skill.git
cp -r youtube-agent-skill/skills/yt-* ~/.claude/skills/
```
Ou como plugin no Claude Code:
```
/plugin marketplace add Jakeschincariol/youtube-agent-skill
/plugin install youtube-agent
```
Depois, abra uma nova sessão do Claude Code.

🔗 [Jakeschincariol/youtube-agent-skill](https://github.com/Jakeschincariol/youtube-agent-skill) · MIT

### YouTube Clipper
✅ **Útil conforme o caso** · 💰 Grátis e local · 🧩 Claude Code, Cursor, Codex, Copilot e outros

> Transforma um vídeo longo do YouTube em cortes legendados, prontos para Shorts, Reels e TikTok.

**O que faz:**
1. Baixa o vídeo e a legenda.
2. A IA analisa e divide em capítulos de poucos minutos.
3. Você escolhe os trechos.
4. Ele corta, traduz a legenda para versão bilíngue, grava a legenda no vídeo e escreve um texto de resumo para redes sociais.

Para cada capítulo, entrega o corte bruto, a versão legendada, o arquivo `.srt` e o resumo em Markdown.

**Quando usar:** para tirar cortes de podcasts, entrevistas e aulas longas.

**📊 Adoção:** cerca de 5 mil instalações e 2,4 mil estrelas.

> [!WARNING]
> - **Feita para o público chinês:** as instruções são em chinês, a legenda bilíngue é chinês–inglês e os resumos são pensados para Xiaohongshu, Douyin e WeChat. Para conteúdo em português, o [Claude Shorts](#claude-shorts) tende a servir melhor.
> - **Direitos:** só corte vídeos que você tem direito de usar.
> - **Cópias:** há versões redistribuídas por outros repositórios. Instale do `op7418`.

**Requisitos:** Python, `yt-dlp` e FFmpeg. O instalador manual também instala `pysrt` e `python-dotenv`.

**Instalar:**
```bash
npx skills add https://github.com/op7418/Youtube-clipper-skill
```
Instalação manual:
```bash
git clone https://github.com/op7418/Youtube-clipper-skill.git
cd Youtube-clipper-skill
bash install_as_skill.sh
```
🔗 [op7418/Youtube-clipper-skill](https://github.com/op7418/Youtube-clipper-skill) · MIT

[↑ Índice](#índice)

---

## Áudio

### Earshot
🧪 **Pouco avaliada** · 💰 Grátis e local, só CPU

> Dá "ouvidos" ao agente: cria efeitos sonoros a partir de texto e descreve arquivos de áudio.

**O que faz:** usa um catálogo de 922 sons (muitos aprendidos de gravações em domínio público), monta sons que faltam e descreve qualquer arquivo de áudio. Tem conjuntos prontos para interface, jogos e filmes. Os sons gerados são seus, inclusive para uso comercial.

**Quando usar:** quando um site, app, jogo ou vídeo precisa de efeitos sonoros, ou para o agente avaliar um áudio.

> [!WARNING]
> - A qualidade dos sons foi julgada só pelo autor, sem teste cego.
> - Para "escutar" arquivos, baixa cerca de 1,1 GB de modelos.
> - Instale pelo GitHub: o `earshot` do PyPI é outro projeto.

**Instalar:**
```bash
pip install "earshot @ git+https://github.com/Leonxlnx/earshot"
npx skills add Leonxlnx/earshot
```
🔗 [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) · MIT

### Real SFX (real-sound)
🧪 **Pouco avaliada** · 💰 Grátis

> Trilhas sonoras realistas para vídeos feitos por código, a partir de gravações reais licenciadas. Vem dentro do Earshot.

**O que faz:** busca com checagem de licença, edição da música, mixagem, masterização, créditos e junção com o vídeo.

**Quando usar:** para dar som profissional a vídeos de motion e explicativos.

**Instalar:** já vem com `npx skills add Leonxlnx/earshot`.

🔗 [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) (`skills/real-sound`) · MIT

[↑ Índice](#índice)

---

## Produtividade

### Humanizer
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex, OpenCode, claude.ai e Claude Desktop (enviando o ZIP do repo como skill nas configurações) e outros

> Reescreve textos com cara de IA para que soem escritos por uma pessoa, sem mudar o conteúdo nem inventar nada.

**O que faz:** procura cerca de 25 padrões típicos de texto gerado por IA, baseados no guia "Signs of AI writing" da Wikipédia (como frases de efeito vazias, listas de três itens forçadas e "não é X, é Y"), marca os mais fortes primeiro e depois revisa a própria reescrita. **Calibragem de voz:** cole 2 ou 3 parágrafos escritos por você e ele imita o seu estilo.

**Quando usar:** em e-mails, posts, artigos, documentação ou qualquer texto rascunhado com IA que vai sair com o seu nome. Ex.: `/humanizer` seguido do texto, ou *"use a skill humanizer para reescrever este e-mail"*.

> [!NOTE]
> Melhora o estilo, mas não garante que o texto passe em detectores de IA, e não substitui a sua revisão do conteúdo.

**Instalar (Claude Code)** — precisa do Claude Code 2.1.142+; aí o comando vira `/humanizer:humanizer`:
```
/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer
```
Alternativa:
```bash
npx skills add blader/humanizer --global
```
🔗 [blader/humanizer](https://github.com/blader/humanizer) · MIT

### Obsidian Skills
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex, OpenCode, Cursor, Gemini CLI, Copilot e outros

> Ensina o agente a trabalhar no seu vault do Obsidian do jeito certo, em vez de tratar tudo como Markdown comum.

**Skills incluídas:**
| Skill | O que faz |
|---|---|
| `obsidian-markdown` | Escreve notas com wikilinks (`[[nota]]`), embeds, callouts e propriedades |
| `obsidian-bases` | Cria e edita Bases (`.base`) com visualizações, filtros, fórmulas e resumos |
| `json-canvas` | Cria e edita Canvas (`.canvas`), como mapas mentais montados a partir das suas notas |
| `obsidian-cli` | Usa o Obsidian CLI para buscar e mexer no vault |
| `defuddle` | Transforma páginas da web em Markdown limpo (sem anúncios e menus) antes de salvar, gastando menos tokens |

**Quando usar:** se você usa o Obsidian como segundo cérebro e quer que o agente crie, organize e conecte notas, ou salve pesquisas direto no vault.

> [!NOTE]
> As skills de Markdown, Bases e Canvas funcionam em qualquer agente que leia e escreva arquivos no vault. A do CLI precisa do Obsidian CLI ativado nas configurações. O Defuddle é uma ferramenta separada, instalada à parte.

**Instalar (Claude Code):**
```bash
claude plugin marketplace add obsidianmd/obsidian-skills
claude plugin install obsidian@obsidian-skills
```
Alternativa:
```bash
npx skills add https://github.com/kepano/obsidian-skills
```
🔗 [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills) · MIT

### Documentos: PDF, Word, PowerPoint e Excel
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, claude.ai (já incluídas nos planos pagos) e API

> As skills oficiais que a própria Anthropic usa por baixo dos panos para o Claude criar e editar documentos.

**O que fazem:** ensinam o agente a trabalhar com arquivos reais em vez de improvisar:
| Skill | Para quê |
|---|---|
| `pdf` | Extrair texto, tabelas e campos de formulário, preencher formulários, juntar e dividir PDFs |
| `docx` | Criar e editar documentos do Word, incluindo comentários e controle de alterações |
| `pptx` | Criar e editar apresentações, inclusive a partir de um modelo |
| `xlsx` | Criar e editar planilhas com fórmulas e formatação |

**Quando usar:** sempre que o agente precisa ler dados de um documento sem inventar nada, ou entregar um arquivo de verdade. Ex.: *"use a skill de PDF para extrair os campos do formulário em contratos/proposta.pdf"*.

> [!NOTE]
> São **source-available, não open source**: dá para usar e estudar, mas não para copiar e redistribuir como quiser. A Anthropic avisa que o comportamento no Claude pode ser diferente do que está nesses arquivos.

> [!WARNING]
> - O marketplace tem dois plugins, `document-skills` e `example-skills`, e os dois instalam a mesma lista completa de skills. Instale só um, senão as skills aparecem duplicadas e gastam contexto.
> - No claude.ai elas já vêm incluídas nos planos pagos, então não precisa instalar.

**Instalar (Claude Code):**
```
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills
```
🔗 [anthropics/skills](https://github.com/anthropics/skills) (`skills/pdf`, `skills/docx`, `skills/pptx`, `skills/xlsx`)

### teach (Matt Pocock)
✅ **Útil conforme o caso** · 💰 Grátis · 🧩 Claude Code, Codex e outros

> O agente vira professor de um tema que você quer aprender ao longo de semanas.

**O que faz:** cria um "espaço de ensino" na pasta onde você rodou o comando, com sua missão, registros do que você já aprendeu e materiais. A cada sessão, escolhe a próxima lição no ponto certo: difícil o bastante para exigir esforço, mas não tão à frente que você não consiga acompanhar. O foco é fixar o conhecimento, não só dar a sensação de que entendeu.

**Quando usar:** para aprender algo de verdade aos poucos (uma linguagem, um framework, um conceito de arquitetura). Para uma dúvida pontual, é melhor só perguntar na sessão em que você está.

> [!NOTE]
> Só roda quando você digita `/teach`. Os arquivos ficam na pasta onde você executou o comando, então use uma pasta própria para cada tema. Não confunda com o `/impeccable teach`, que só configura o contexto de design.

**Instalar:**
```bash
npx skills@latest add mattpocock/skills --skill=teach
```
🔗 [mattpocock/skills](https://github.com/mattpocock/skills) · MIT

### last30days
✅ **Útil conforme o caso** · 💰 Grátis* (algumas fontes pedem chaves de API pagas) · 🧩 Claude Code, Codex, Gemini CLI, Cursor e outros

> Pesquisa o que as pessoas publicaram sobre um tema nos últimos 30 dias, ordenado por engajamento real.

**O que faz:** busca em Reddit, X, YouTube, Hacker News, GitHub, Polymarket e outras fontes e ordena por upvotes, curtidas e apostas, em vez de curadoria editorial. Entrega um resumo com os padrões encontrados, as fontes citadas e, quando faz sentido, um prompt pronto baseado no que está funcionando agora.

**Quando usar:** para descobrir técnicas de prompt que estão dando certo numa ferramenta, ver o que a comunidade acha de um produto novo, acompanhar tendências, encontrar ideias de vídeo ou comparar opções.
- `/last30days como estão usando Remotion com Claude Code`
- `/last30 Claude Code vs Codex`: faz três pesquisas em paralelo e devolve uma tabela comparativa com veredito

> [!WARNING]
> A qualidade depende do que circula nas redes. É bom para "o que estão dizendo", não para fatos verificados. Confira as fontes antes de agir.

> [!NOTE]
> Reddit, Hacker News, Polymarket e GitHub funcionam sem configuração. X, YouTube, TikTok e outras fontes pedem uma configuração extra, que pode envolver chaves de API pagas.

**Instalar (Claude Code)** — depois rode `/last30days` uma vez para o assistente liberar mais fontes:
```
/plugin marketplace add mvanhorn/last30days-skill
/plugin install last30days@last30days-skill
```
🔗 [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill)

[↑ Índice](#índice)

---

## Marketing

### Corey Haines Marketing Skills
⭐ **Recomendada** · 💰 Grátis · 🧩 Claude Code, Codex, Cursor, Windsurf e outros

> Dezenas de skills de marketing de nível profissional, focadas em SaaS e produtos digitais. Você instala só as que precisa.

**Principais skills:**
| Área | Skills |
|---|---|
| 🏁 **Comece por aqui** | `product-marketing-context`: registra público, posicionamento e diferenciais para as outras skills usarem |
| ✍️ Texto | `copywriting` · `copy-editing` |
| 📈 Conversão | `page-cro` · `form-cro` · `popup-cro` · `paywall-upgrade-cro` |
| 🔍 SEO | `seo-audit` · `programmatic-seo` · `ai-seo` (aparecer em respostas de IA) |
| 📅 Conteúdo | `content-strategy` · `social-content` (LinkedIn, X e Instagram) |
| 🚀 Estratégia | `pricing-strategy` · `launch-strategy` · `competitor-alternatives` |
| 📊 Dados | `analytics-tracking` · `ab-test-setup` (plano de eventos, GA4, testes A/B) |
| 🤝 Outras | `cold-email` · `churn-prevention` · `marketing-ideas` · [`marketing-psychology`](#marketing-psychology) |

**Quando usar:** quando você precisa fazer o marketing do seu produto sem um time dedicado, ou quer que o agente siga boas práticas em vez de dar conselhos genéricos.

> [!NOTE]
> O pacote cresce rápido (já passa de 60 skills), então confira o README para ver a lista atual. O README divulga cursos e serviços pagos do autor, mas as skills em si são grátis.

**Instalar** (o instalador pergunta quais skills você quer):
```bash
npx skills add coreyhaines31/marketingskills
# ou uma específica:
npx skills add coreyhaines31/marketingskills --skill <nome>
```
🔗 [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)

### Marketing Psychology
✅ **Útil conforme o caso** · 💰 Grátis · 🧩 Claude Code, Codex, Cursor e outros

> Mais de 70 modelos mentais e princípios de ciência comportamental aplicados a marketing. Faz parte do pacote acima.

**O que faz:** cobre modelos de pensamento (primeiros princípios, jobs to be done, inversão), psicologia do comprador (prova social, aversão à perda, ancoragem), técnicas de persuasão (reciprocidade, compromisso, autoridade, escassez) e psicologia de preços (preços terminados em ,99, desconto em % ou em valor). Para cada caso, identifica quais modelos se aplicam, explica a psicologia por trás, sugere aplicações concretas e indica como usar de forma ética.

**Quando usar:** ao escrever copy, montar páginas de venda, definir preços ou entender por que os clientes compram ou não. Para aplicar a uma página, use junto a `page-cro`; para preços, a `pricing-strategy`; para texto, a `copywriting`.

**📊 Resultado:** numa avaliação da Tessl, aumentou a taxa de acerto do agente em cerca de 1,2 vez.

**Instalar** (sem `--skill` você escolhe outras do pacote):
```bash
npx skills add https://github.com/coreyhaines31/marketingskills --skill marketing-psychology
```
🔗 [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)

[↑ Índice](#índice)

---

## Kits completos

### ECC (Everything Claude Code)
✅ **Útil conforme o caso** · 💰 Grátis (não é da Anthropic) · 🧩 Claude Code, Codex, Cursor, OpenCode, Gemini, Zed, GitHub Copilot e outros

> Transforma o Claude Code em um sistema completo de agentes. É um ambiente inteiro e opinativo, não uma skill pontual.

**O que faz:** centenas de skills, dezenas de subagentes (planejador, arquiteto, revisor de código e de segurança, resolvedor de build e outros), hooks, regras e MCPs. Inclui memória entre sessões, aprendizado contínuo, otimização de tokens, evals e varredura de segurança com o AgentShield.

**Quando usar:** quando você quer adotar um ambiente completo. É grande, então leia os guias Shorthand e Longform antes. Como já tem memória própria, dispense o claude-mem.

> [!WARNING]
> Instale só pelo caminho abaixo. A instalação manual junto conflita.

**Instalar (Claude Code):**
```
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```
🔗 [affaan-m/ECC](https://github.com/affaan-m/ECC) · MIT

[↑ Índice](#índice)

---

## Como esta lista é mantida

Toda segunda de manhã, um robô procura skills novas no [skills.sh](https://skills.sh) e no GitHub. Só seguem as que já provaram adoção: pelo menos 1.000 estrelas no GitHub e 10 mil instalações no skills.sh, além de mais de três semanas de vida e atividade nos últimos meses. Repositórios que parecem cópia de outro mais conhecido ficam de fora. Em seguida, o robô procura sinais de malware no código e pede ao Claude uma avaliação com critérios fixos: se a skill resolve um problema concreto, se as instruções são específicas, se a instalação está documentada, se ela não repete uma skill que já está aqui e se não é só marketing. Só passa quem tira nota máxima em todos. O robô só lê os repositórios e nunca instala nem executa nada do que encontra.

As aprovadas, no máximo três por semana, chegam num Pull Request já na categoria certa e com o selo definido pelos critérios. O ⭐ só vai para skills com adoção ampla (pelo menos 50 mil instalações), mantenedor reconhecido e alguma evidência de que funcionam além da palavra do autor. Skills populares que não estão no skills.sh não entram sozinhas, porque não há como medir o uso delas: o Pull Request as lista à parte, para análise manual.

O código do robô está em [`scripts/`](scripts/) e em [`.github/workflows/skills-da-semana.yml`](.github/workflows/skills-da-semana.yml).

[↑ Índice](#índice)
