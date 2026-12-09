// Formato do README e dos cards, e nomes de arquivo usados por mais de um script.

// Categorias = itens de "Catalog" no Contents, ex.: "   - [🎨 Frontend](#frontend)" → Map(nome → emoji)
export const categorias = md => new Map([...md.matchAll(/^   - \[(\S+) ([^\]]+)\]\(#[^)]+\)$/gm)].map(m => [m[2], m[1]]));

// Seção "## Categoria" até o "[↑ Back to top]"; ini < 0 quando a categoria não existe
export function secao(md, cat) {
  const ini = md.indexOf(`\n## ${cat}\n`);
  const fim = ini < 0 ? -1 : md.indexOf('\n[↑ Back to top](#contents)', ini);
  return { ini, fim, texto: ini < 0 ? '' : md.slice(ini, fim) };
}

export const arquivoDossie = repo => repo.replace('/', '__') + '.md';

// Texto de terceiros (GitHub, Claude) que vai para o PR: sem links, markdown nem HTML
export const textoSimples = s => (s ?? '').replace(/https?:\/\/\S+/g, '').replace(/[\[\]<>|`*_#\\]/g, '').replace(/\s+/g, ' ').trim();

// Selos: o Claude propõe, o publish.mjs limita. A ordem é a do README (melhor primeiro).
export const SELOS = { recomendada: '⭐ Recommended', util: '✅ Situational', pouco_avaliada: '🧪 Unproven' };
export const ORDEM_SELO = Object.values(SELOS);
export const SELO_RE = new RegExp(ORDEM_SELO.join('|'));
export const LINHA_SELO = new RegExp(`^\\*\\*Rating:\\*\\* (${SELO_RE.source}) · \\*\\*Cost:\\*\\*`);

// O card é um bloco <details> completo, no formato do README
export function validarCard(card, repo) {
  if (!card || card.length > 6000) return 'empty or too long';
  const t = card.trim();
  const linhas = t.split('\n');
  if (linhas[0] !== '<details>' || linhas.at(-1) !== '</details>') return 'not a single <details> block';
  // O nome vira a 1ª coluna da tabela: sem | nem colchetes
  if (!/^<summary><b>[^<|\[\]]{2,60}<\/b>: [^<]{3,80}<\/summary>$/.test(linhas[1])) return 'bad <summary> line';
  if (!linhas.some(l => LINHA_SELO.test(l))) return 'missing the "**Rating:** … · **Cost:**" line';
  for (const parte of ['**What it does:**', '**When to use:**', '**Install**'])
    if (!t.includes(parte)) return `missing "${parte}"`;
  const fora = t.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  if (/^#{1,6} /m.test(fora)) return 'contains a heading';
  // Só as tags do próprio bloco: nada de <img>, <a>, <script> etc.
  const tag = [...fora.matchAll(/<\/?([a-zA-Z][\w-]*)/g)].map(m => m[1].toLowerCase()).find(x => !['details', 'summary', 'b'].includes(x));
  if (tag) return `HTML tag not allowed: <${tag}>`;
  if ((fora.match(/<details>/g) ?? []).length !== 1) return 'nested <details>';
  const repoLinha = linhas.slice(0, -1).filter(l => l.trim()).at(-1);
  const m = repoLinha.match(/^\*\*Repository:\*\* \[[^\]]+\]\(https:\/\/github\.com\/([^)\s]+)\)/);
  if (!m || m[1].toLowerCase() !== repo.toLowerCase()) return `last line is not "**Repository:**" linking ${repo}`;
  const repoUrl = `https://github.com/${repo.toLowerCase()}`;
  for (const [url] of t.matchAll(/https?:\/\/[^\s)`'"<>]+/g)) {
    const u = url.toLowerCase().replace(/\.git$/, '');
    if (!(u === repoUrl || u.startsWith(repoUrl + '/') || u.startsWith('https://skills.sh/')))
      return `link not allowed: ${url}`;
  }
  return null;
}
