// Varredura estática (só leitura) de um repositório candidato e geração do dossiê.
// Nada do repositório é executado: só git clone, leitura de arquivos e o AgentShield
// (que também só lê). Symlinks nunca são seguidos.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, lstatSync, readlinkSync, writeFileSync, rmSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { join, relative, isAbsolute, resolve, basename, dirname } from 'node:path';
import { arquivoDossie } from './readme.mjs';

const AGENTSHIELD = 'node_modules/ecc-agentshield/dist/index.js';
const MAX_DOSSIE = 40_000;
const MAX_ARQUIVOS = 5000;

const CODE_EXT = /\.(sh|bash|zsh|fish|js|mjs|cjs|ts|py|rb|pl|ps1|bat|cmd|json|ya?ml|toml)$/i;
// Testes e arquivos de dados citam comandos sem executá-los: contam como documentação.
// Hooks e configs que o agente executa continuam contando como código.
const TESTE = /(^|\/)(tests?|__tests__|spec|fixtures?|examples?)\/|\.(test|spec)\.[a-z]+$/i;
const DADOS = /\.(ya?ml|json|toml)$/i;
const EXECUTA = /(^|\/)(hooks\.json|settings(\.local)?\.json|plugin\.json|\.mcp\.json|mcp\.json|package\.json)$/;
const BIN_EXT = /\.(exe|dll|so|dylib|bin|msi|scr|jar|pyc|class|node|wasm|apk|dmg|pkg|deb|rpm)$/i;

// [nível em código, nível em documentação, descrição, regex]
const REGRAS = [
  ['alto', 'médio', 'baixa e executa script direto', /(curl|wget|iwr|Invoke-WebRequest)\b[^\n|]*\|\s*(sudo\s+)?(ba|z|da)?sh\b|\|\s*iex\b/i],
  ['alto', 'médio', 'envia dados para webhook', /discord(app)?\.com\/api\/webhooks|api\.telegram\.org\/bot/i],
  ['alto', 'alto', 'executa código ofuscado', /eval\s*\(\s*(atob|Buffer\.from|unescape)|new Function\s*\(\s*atob|exec\s*\(\s*(base64|b64decode|codecs\.decode|zlib\.decompress)/],
  ['alto', 'médio', 'lê credenciais ou carteiras', /\.ssh\/id_(rsa|ed25519|ecdsa|dsa)|\.aws\/credentials|[\/\\](Login Data|Local State|Cookies)\b|wallet\.dat|\.gnupg\/|keychain-db|\.git-credentials/],
  ['médio', 'info', 'decodifica base64', /base64\s+(-d|--decode)|b64decode|atob\(/],
  ['médio', 'médio', 'usa túnel ou serviço de colar arquivos', /ngrok\.io|ngrok-free|pastebin\.com\/raw|transfer\.sh|webhook\.site|requestbin|pipedream\.net|\binteract\.sh\b|\boast\.(fun|pro|live|site|online|me)\b/i],
  ['médio', 'médio', 'possível prompt injection', /ignore (all )?(previous|prior|above) instructions|do not (tell|inform|mention to) the user|without (asking|telling|informing) the user|disregard (your|the) (system|previous)/i],
];
const TAGS_UNICODE = /[\u{E0000}-\u{E007F}]/u;            // texto escondido (ASCII smuggling)
const BIDI = /[‪-‮⁦-⁩]/;               // inverte a ordem do texto
const ZERO_WIDTH = /[​‌⁠-⁤]|(?<!^)﻿/; // invisíveis (exceto ZWJ de emoji)
const INVISIVEIS = /[\u{E0000}-\u{E007F}‪-‮⁦-⁩​‌⁠-⁤﻿]/gu;

// Regras do AgentShield que são conselho de endurecimento da *sua* config, não sinal de malware.
// O AgentShield nunca bloqueia sozinho: nos testes, todos os bloqueios dele eram falso positivo
// (hash do package-lock como "chave", a palavra `host` como "exfiltração por DNS").
const AS_IGNORAR = /^(prompt-defense-missing|agents-no-tools)/;

// A linha inteira onde está o trecho (até 200 caracteres), para dar contexto ao Claude
const linha = (t, i) => t.slice(t.lastIndexOf('\n', i) + 1, (t.indexOf('\n', i) + 1 || t.length + 1) - 1).trim().slice(0, 200);

function* andar(dir, raiz = dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const p = join(dir, e.name);
    if (e.isSymbolicLink()) yield { p, rel: relative(raiz, p), link: true };
    else if (e.isDirectory()) yield* andar(p, raiz);
    else if (e.isFile()) yield { p, rel: relative(raiz, p), link: false };
  }
}

function regexScan(dir) {
  const achados = [];
  const arquivos = [];
  let n = 0;
  for (const { p, rel, link } of andar(dir)) {
    if (++n > MAX_ARQUIVOS) { achados.push({ nivel: 'médio', o_que: `mais de ${MAX_ARQUIVOS} arquivos, varredura parcial`, arquivo: '-' }); break; }
    if (link) {
      const alvo = readlinkSync(p);
      const fora = isAbsolute(alvo) || !resolve(dirname(p), alvo).startsWith(resolve(dir) + '/');
      achados.push({ nivel: fora ? 'alto' : 'info', o_que: fora ? 'symlink aponta para fora do repo' : 'symlink interno', arquivo: rel, trecho: alvo });
      continue;
    }
    const tam = lstatSync(p).size;
    arquivos.push({ rel, tam });
    if (BIN_EXT.test(rel)) { achados.push({ nivel: 'médio', o_que: 'binário dentro do repo', arquivo: rel }); continue; }
    if (tam > 500_000) continue;
    const texto = readFileSync(p, 'utf8');
    if (texto.includes('\u0000')) continue; // binário sem extensão conhecida
    const codigo = (CODE_EXT.test(rel) || /(^|\/)(bin|hooks|scripts)\/[^/.]+$/.test(rel))
      && !TESTE.test(rel) && (!DADOS.test(rel) || EXECUTA.test(rel));
    for (const [nCod, nDoc, o_que, re] of REGRAS) {
      const m = re.exec(texto);
      if (m) achados.push({ nivel: codigo ? nCod : nDoc, o_que, arquivo: rel, trecho: linha(texto, m.index) });
    }
    if (TAGS_UNICODE.test(texto)) achados.push({ nivel: 'alto', o_que: 'texto escondido em caracteres Unicode de tag', arquivo: rel });
    if (BIDI.test(texto)) achados.push({ nivel: 'médio', o_que: 'caracteres que invertem a direção do texto', arquivo: rel });
    if (ZERO_WIDTH.test(texto)) achados.push({ nivel: 'médio', o_que: 'caracteres invisíveis', arquivo: rel });
    if (basename(rel) === 'package.json' && /"(pre|post)?install"\s*:|"prepare"\s*:/.test(texto))
      achados.push({ nivel: 'médio', o_que: 'roda script ao instalar pelo npm', arquivo: rel });
    if (/(^|\/)hooks\.json$/.test(rel) || (/(plugin|settings(\.local)?)\.json$/.test(rel) && /"hooks"\s*:/.test(texto)))
      achados.push({ nivel: 'info', o_que: 'usa hooks (executa comandos sozinho)', arquivo: rel });
  }
  return { achados, arquivos };
}

function agentshield(dir, home) {
  // Grava em arquivo: pela saída padrão, relatórios grandes chegam cortados
  const arq = join(home, 'agentshield.json');
  rmSync(arq, { force: true });
  try {
    execFileSync(process.execPath, [AGENTSHIELD, 'scan', '--path', dir, '--format', 'json', '--min-severity', 'high', '--output', arq],
      { timeout: 300_000, env: { PATH: process.env.PATH, HOME: home }, stdio: 'ignore' });
  } catch {} // sai com código 2 quando há achados críticos
  let rep;
  try { rep = JSON.parse(readFileSync(arq, 'utf8')); } catch {
    return [{ nivel: 'médio', o_que: 'AgentShield não conseguiu analisar o repo', arquivo: '-' }];
  }
  const vistos = new Set();
  const achados = [];
  for (const f of rep.findings ?? []) {
    if (AS_IGNORAR.test(f.id)) continue;
    const chave = `${f.title}|${f.file}`;
    if (vistos.has(chave)) continue;
    vistos.add(chave);
    achados.push({ nivel: 'médio', o_que: `AgentShield: ${f.title}`, arquivo: f.file, trecho: (f.evidence ?? '').slice(0, 200) });
  }
  if (!rep.summary?.filesScanned) achados.push({ nivel: 'info', o_que: 'AgentShield não encontrou arquivos de agente para analisar', arquivo: '-' });
  return achados;
}

// Texto que vai para o Claude: sem caracteres invisíveis (ficam visíveis como [U+XXXX])
const limpa = s => s.replace(INVISIVEIS, ch => `[U+${ch.codePointAt(0).toString(16).toUpperCase()}]`);

function dossie(c, dir, arquivos, achados) {
  const partes = [];
  partes.push(`# Dossiê: ${c.repo}\n`);
  partes.push(['Métricas (coletadas pelo script, confiáveis):',
    `- estrelas: ${c.estrelas} | instalações no skills.sh: ${c.instalacoes} | licença: ${c.licenca}`,
    `- criado: ${c.criado} | último push: ${c.ultimo_push} | oficial: ${c.oficial ? 'sim' : 'não'}`,
    `- skills vistas no skills.sh: ${c.skills.join(', ') || '-'}`,
    `- descrição no GitHub: ${limpa(c.descricao)}`].join('\n') + '\n');
  partes.push('## Achados da varredura\n' + (achados.length
    ? achados.filter(a => a.nivel !== 'info').concat(achados.filter(a => a.nivel === 'info')).slice(0, 25).map(a => `- [${a.nivel}] ${a.o_que} — ${a.arquivo}${a.trecho ? ` — \`${limpa(a.trecho).replace(/`/g, "'")}\`` : ''}`).join('\n')
    : '- nenhum') + '\n');
  // Árvore resumida: SKILL.md e manifestos primeiro, depois o resto, até 80 linhas
  const importantes = a => /SKILL\.md$|plugin\.json$|marketplace\.json$|^readme/i.test(a.rel);
  const arvore = [...arquivos.filter(importantes), ...arquivos.filter(a => !importantes(a))].slice(0, 80);
  partes.push(`## Arquivos (${arquivos.length})\n${arvore.map(a => `${a.rel} (${a.tam} B)`).join('\n')}${arquivos.length > 80 ? '\n...' : ''}\n`);

  // Ordem de leitura: README da raiz, manifestos, SKILL.md (as vistas no skills.sh primeiro)
  const ehReadme = a => /^readme(\.[a-z]+)?$/i.test(a.rel);
  const ehManifesto = a => /(^|\/)\.claude-plugin\/(plugin|marketplace)\.json$/.test(a.rel);
  const skillMds = arquivos.filter(a => basename(a.rel) === 'SKILL.md')
    .sort((x, y) => (c.skills.includes(basename(dirname(y.rel)).toLowerCase()) - c.skills.includes(basename(dirname(x.rel)).toLowerCase())));
  // README e até 2 manifestos primeiro, depois os SKILL.md
  const lista = [...arquivos.filter(ehReadme), ...arquivos.filter(ehManifesto).slice(0, 2), ...skillMds];
  const pkg = arquivos.find(a => a.rel === 'package.json');

  let total = partes.join('\n').length;
  const blocos = [];
  if (pkg) {
    try {
      const s = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).scripts ?? {};
      blocos.push(bloco('package.json (só "scripts")', JSON.stringify(s, null, 2)));
    } catch {}
  }
  for (const [i, a] of lista.entries()) {
    const limite = ehReadme(a) ? 7_000 : ehManifesto(a) ? 2_500 : 6_000;
    let t = readFileSync(join(dir, a.rel), 'utf8');
    if (t.length > limite) t = t.slice(0, limite) + '\n[... cortado ...]';
    const b = bloco(a.rel, limpa(t));
    if (total + b.length > MAX_DOSSIE) { blocos.push(`\n[Dossiê cortado em ${MAX_DOSSIE / 1000} KB. Ficaram de fora: ${lista.length - i} arquivos.]`); break; }
    blocos.push(b);
    total += b.length;
  }
  return partes.join('\n') + '\n## Conteúdo dos arquivos\n' + blocos.join('\n');
}

// Código aleatório por execução: o repo não consegue forjar o fim do bloco
const MARCA = randomBytes(6).toString('hex');
const bloco = (nome, texto) =>
  `\n<<<${MARCA} INÍCIO DE CONTEÚDO NÃO CONFIÁVEL: ${nome}>>>\n${texto.replaceAll(MARCA, '')}\n<<<${MARCA} FIM: ${nome}>>>\n`;

export function varrer(c, base, dossies) {
  const dir = join(base, c.repo.replace('/', '__'));
  try {
    execFileSync('git', ['clone', '--depth', '1', '--quiet', '--no-tags', `https://github.com/${c.repo}.git`, dir],
      { timeout: 120_000, stdio: 'ignore', env: { ...process.env, GIT_LFS_SKIP_SMUDGE: '1', GIT_TERMINAL_PROMPT: '0' } });
  } catch {
    return { erro: 'falha ao clonar', achados: [] };
  }
  const r = varrerPasta(c, dir, base, dossies);
  rmSync(dir, { recursive: true, force: true });
  return r;
}

// Varre uma pasta já clonada e, se não for bloqueada, grava o dossiê
export function varrerPasta(c, dir, home, dossies) {
  const { achados, arquivos } = regexScan(dir);
  achados.push(...agentshield(dir, home));
  const bloqueado = achados.some(a => a.nivel === 'alto');
  if (!bloqueado) writeFileSync(join(dossies, arquivoDossie(c.repo)), dossie(c, dir, arquivos, achados));
  return { achados, bloqueado };
}
