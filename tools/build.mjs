// Writes every page of the site from src/. Run after any change there: node tools/build.mjs
// The output is committed, so Vercel serves it as is, with no build step.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { guides } from '../src/guides.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.stillbreakdryfire.com';
const UPDATED = '2026-12-21';
const part = Object.fromEntries(['sprite', 'header', 'home', 'catalog', 'product', 'footer', 'dialog']
  .map(n => [n, readFileSync(join(ROOT, 'src', n + '.html'), 'utf8')]));

/* ---------- addresses ---------- */
const url = {
  es: { home: '/', catalog: '/catalogo/', sh2: '/cz-shadow-2/', p07: '/cz-p-07/', guides: '/guias/' },
  en: { home: '/en/', catalog: '/en/catalogue/', sh2: '/en/cz-shadow-2/', p07: '/en/cz-p-07/', guides: '/en/guides/' },
};
for (const g of guides) for (const l of ['es', 'en']) url[l][g.key] = url[l].guides + g[l].slug + '/';

/* ---------- product facts ---------- */
const T = (es, en) => ({ es, en });
const LAUNCH = T('31 de enero de 2027', 'January 31, 2027');
const PRICE = 2250;
const alts = {
  'metal-1': T('Stillbreak naranja con punto de impacto metálico', 'Orange Stillbreak with the metal impact point'),
  'metal-2': T('Stillbreak con punto de impacto metálico', 'Stillbreak with the metal impact point'),
  'metal-3': T('Stillbreak con punto de impacto metálico, otra vista', 'Stillbreak with the metal impact point, another view'),
  'metal-4': T('Stillbreak con punto de impacto metálico montado en la pistola', 'Stillbreak with the metal impact point mounted on the pistol'),
  'goma-2': T('Stillbreak con punto de impacto de goma', 'Stillbreak with the rubber impact point'),
  'goma-4': T('Stillbreak con punto de impacto de goma montado en la pistola', 'Stillbreak with the rubber impact point mounted on the pistol'),
  'p07-metal': T('Stillbreak con punto de impacto metálico montado en la CZ P-07', 'Stillbreak with the metal impact point mounted on the CZ P-07'),
  'p07-goma': T('Stillbreak con punto de impacto de goma montado en la CZ P-07', 'Stillbreak with the rubber impact point mounted on the CZ P-07'),
};
const terms = [
  ['25', T('12% para los primeros 25 en México', '12% off for the first 25 in Mexico'), T('Las primeras 25 personas en México que se registren obtienen 12% de descuento.', 'The first 25 people in Mexico who sign up get 12% off.')],
  ['+', T('Regalo de prelanzamiento', 'Pre-launch gift'), T(`Todas las personas que se registren en México antes del lanzamiento oficial, el ${LAUNCH.es}, recibirán un regalo en su primer pedido.`, `Everyone in Mexico who signs up before the official launch on ${LAUNCH.en} will get a gift with their first order.`)],
  ['1º', T('¿Otro país?', 'Another country?'), T('Regístrate y tendrás la primicia cuando Stillbreak llegue a tu región.', 'Sign up and be the first to know when Stillbreak launches in your region.')],
];
const why = [
  [T('Conserva tu agarre', 'Keep your grip'), T('Sin ciclar entre repeticiones.', 'No racking between reps.')],
  [T('Reset real', 'True reset'), T('Ajústalo a tu reset con fuego real.', 'Set it to match your live-fire reset.')],
  [T('10,000 repeticiones. Cero cartuchos.', '10,000 reps. Zero rounds.'), T('Todas las repeticiones. Sin gastar munición.', 'All the reps. No ammo bill.')],
  [T('Hecho para pistolas Acción Simple / Doble Acción (SA/DA)', 'Built for Single Action / Double Action (SA/DA) pistols'), T('Para miras abiertas/metálicas y miras ópticas, sin modificar tu arma.', 'For iron sights and optical sights, with no changes to your gun.')],
];
const products = {
  sh2: {
    name: 'Stillbreak SH2', gun: 'CZ Shadow 2', photos: ['metal-1', 'metal-4', 'goma-2', 'goma-4', 'metal-3'],
    desc: T('Un solo equipo, dos formas de entrenar. Con el punto de impacto metálico tu timer detecta cada disparo en seco y mides tus splits; con el de goma entrenas en silencio, en casa, a cualquier hora.', 'One trainer, two ways to train. With the metal impact point your shot timer hears every dry-fire break and you measure your splits; with the rubber one you train in silence, at home, any time.'),
  },
  p07: {
    name: 'Stillbreak P07', gun: 'CZ P-07', photos: ['metal-1', 'p07-metal', 'goma-2', 'p07-goma', 'metal-3'],
    desc: T('Un solo equipo, dos formas de entrenar, ahora para tu CZ P-07. Con el punto de impacto metálico tu timer detecta cada disparo en seco y mides tus splits; con el de goma entrenas en silencio, en casa, a cualquier hora.', 'One trainer, two ways to train, now for your CZ P-07. With the metal impact point your shot timer hears every dry-fire break and you measure your splits; with the rubber one you train in silence, at home, any time.'),
  },
};
const incl = T('Incluye punto de impacto metálico y de goma', 'Metal and rubber impact points included');
const specs = gun => [
  [T('Arma', 'Gun'), T(gun, gun)],
  [T('Tipo de arma', 'Gun type'), T('DA/SA de martillo externo', 'DA/SA external hammer')],
  [T('Puntos de impacto', 'Impact points'), T('Incluye metálico (detectable por timer) y de goma (silencioso)', 'Metal (timer-detectable) and rubber (silent) both included')],
  [T('Precio', 'Price'), T('$2,250 MXN más envío. Precio equivalente a menos de 150 disparos con fuego real.', '$2,250 MXN plus shipping. Price equivalent to less than 150 live rounds.')],
  [T('Puntos de impacto adicionales', 'Additional impact points'), T('Metálico o goma, $390 MXN c/u', 'Metal or rubber, $390 MXN each')],
  [T('Montaje', 'Mount'), T('Parte trasera de la corredera; no se modifica nada de tu arma', 'Back of the slide; nothing on your gun is modified')],
  [T('Uso', 'Use'), T('Solo entrenamiento en seco, nunca con munición real', 'Dry-fire training only, never with live ammunition')],
  [T('Miras', 'Sights'), T('Compatible con miras abiertas/metálicas o miras ópticas', 'Compatible with iron sights or optical sights')],
  [T('Reset', 'Reset'), T('Ajustable a tu reset real', 'Adjustable to your real reset')],
  [T('Peso', 'Weight'), T('&lt;15 g', '&lt;15 g')],
];
const box = [
  [T('Cuerpo', 'Body'), T('Anodizado naranja', 'Orange anodised')],
  [T('Clip de sujeción', 'Retaining clip'), T('Mantiene el cuerpo en su lugar', 'Holds the body in place')],
  [T('Punto de impacto metálico', 'Metal impact point'), T('Tornillo de aluminio suave que protege tu martillo. Se recomienda cambiarlo después de 10,000 usos.', 'Soft aluminium screw that protects your hammer. Replacement recommended after 10,000 uses.')],
  [T('Punto de impacto de goma', 'Rubber impact point'), T('Para entrenar en silencio, en casa', 'For silent training at home')],
  [T('Llave de apriete', 'Tightening key'), T('Para montar y ajustar el Stillbreak', 'To mount and adjust the Stillbreak')],
];

/* ---------- pieces ---------- */
const photo = (n, l, lazy) => `<img src="/img/${n}.jpg" width="1024" height="1024" alt="${alts[n][l]}"${lazy ? ' loading="lazy"' : ''}>`;
const thumbs = (list, l) => list.map((n, i) => `<button type="button" data-ph="${n}" aria-pressed="${i === 0}">${photo(n, l, true)}</button>`).join('');
const card = (id, l, home) => {
  const p = products[id], t = (es, en) => (l === 'es' ? es : en);
  return `<a class="card" href="${home ? url[l].catalog : url[l][id]}">
 <div class="ph">${photo(p.photos[0], l)}</div>
 <div class="body"><span class="tag">${home ? '' : p.gun + ' · '}${incl[l]}</span><h3>${home ? 'Stillbreak' : p.name}</h3><p class="mute" style="font-size:15px">${p.desc[l]}</p>
 ${home ? `<p style="font-size:14px;color:var(--ink)">${t('Disponible para CZ Shadow 2 y CZ P-07', 'Available for CZ Shadow 2 and CZ P-07')}</p>` : ''}<p style="font-size:14px;color:var(--ink)">${t('Puntos de impacto adicionales: +$390 MXN c/u', 'Additional impact points: +$390 MXN each')}</p>
 <div class="price"><b>$2,250 MXN<small class="eqc">${t('Precio equivalente a menos de 150 disparos con fuego real', 'Price equivalent to less than 150 live rounds')}</small></b><span>${t('Ver', 'View')} →</span></div></div></a>`;
};
const guideCards = l => guides.map(g => `<a class="gcard" href="${url[l][g.key]}"><h3>${g[l].title}</h3><p>${g[l].desc}</p></a>`).join('\n');

/* Keeps one language: removes every element whose class is exactly the other language's code. */
function only(html, l) {
  const open = new RegExp(`<(span|i|video) class="${l === 'es' ? 'en' : 'es'}"[^>]*>`);
  for (let m; (m = open.exec(html));) {
    const tag = new RegExp(`<(/?)${m[1]}\\b[^>]*>`, 'g');
    tag.lastIndex = m.index;
    let depth = 0, t;
    do { t = tag.exec(html); if (!t) throw new Error('unclosed ' + m[0]); depth += t[1] ? -1 : 1; } while (depth);
    html = html.slice(0, m.index) + html.slice(tag.lastIndex);
  }
  return html;
}

/* Repeats each table's column names on its cells, for the stacked layout on phones. */
const labelTables = html => html.replace(/<table>.*?<\/table>/gs, t => {
  const heads = [...t.matchAll(/<th>(.*?)<\/th>/g)].map(m => m[1]);
  return t.replace(/<tr>(<td>.*?)<\/tr>/gs, row => { let i = 0; return row.replace(/<td>/g, () => `<td data-label="${heads[i++]}">`); });
});

const open = [];
function fill(html, l, vars) {
  html = html.replace(/\{\{([\w-]+)\}\}/g, (m, k) => {
    const v = vars[k] ?? url[l][k];
    if (v === undefined) throw new Error('unknown ' + m);
    return v;
  });
  return html.replace(/\[\[(.+?)\]\]/g, (_, s) => {
    open.push(`${vars['alt-' + l]}: ${s}`);
    return `<mark class="tbc">${l === 'es' ? 'Por confirmar' : 'To confirm'}: ${s}</mark>`;
  });
}

/* ---------- page ---------- */
const pages = [];
function page(l, key, { title, desc, main, vars = {}, ld = [], image = 'metal-2', guide = false, nav = key }) {
  const path = url[l][key];
  const all = {
    'alt-es': url.es[key], 'alt-en': url.en[key],
    'alt-hero': alts['metal-2'][l], 'alt-metal-1': alts['metal-1'][l],
    terms: terms.map(([n, h, p]) => `<li><i>${n}</i><span><b>${h[l]}</b>${p[l]}</span></li>`).join(''),
    'guide-links': guides.map(g => `<a href="${url[l][g.key]}">${g[l].title}</a>`).join(''),
    ...vars,
  };
  const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const head = `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${attr(desc)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="alternate" hreflang="es" href="${SITE}${url.es[key]}">
<link rel="alternate" hreflang="en" href="${SITE}${url.en[key]}">
<link rel="alternate" hreflang="x-default" href="${SITE}${url.en[key]}">
<meta property="og:type" content="${guide ? 'article' : 'website'}">
<meta property="og:site_name" content="Stillbreak">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/img/${image}.jpg">
<meta property="og:locale" content="${l === 'es' ? 'es_MX' : 'en_US'}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css">
${ld.map(o => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...o })}</script>`).join('\n')}
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body${guide ? ' data-guide' : ''}>
`;
  let body = part.sprite + part.header + main + part.footer + part.dialog;
  body = fill(only(body, l), l, all)
    .replace(`data-nav="${nav}"`, `data-nav="${nav}" aria-current="page"`)
    .replace(`data-lang="${l}"`, `data-lang="${l}" aria-current="true"`);
  // Addresses from the one-page version of the site (#sh2 and so on) still work.
  const legacy = key === 'home' ? `<script>{const u={catalog:'${url[l].catalog}',sh2:'${url[l].sh2}','sh2-s':'${url[l].sh2}',p07:'${url[l].p07}'}[location.hash.slice(1)];if(u)location.replace(u)}</script>\n` : '';
  const out = join(ROOT, path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, head + legacy + body + '<script src="/assets/site.js"></script>\n</body>\n</html>\n');
  pages.push({ l, key });
}

const crumbs = (l, ...items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [[l === 'es' ? 'Inicio' : 'Home', 'home'], ...items].map(([name, key], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url[l][key] })),
});
const org = { '@type': 'Organization', name: 'Stillbreak', url: SITE + '/', sameAs: ['https://www.instagram.com/stillbreakdryfire/'] };

for (const l of ['es', 'en']) {
  const t = (es, en) => (l === 'es' ? es : en);

  page(l, 'home', {
    title: t('Stillbreak | Práctica en seco sin ciclar para CZ Shadow 2 y P-07', 'Stillbreak | Dry fire without racking for CZ Shadow 2 and P-07'),
    desc: t('Dispositivo de práctica en seco para CZ Shadow 2 y CZ P-07. Repite el jalón corto sin ciclar la corredera ni gastar munición. A la venta en México el 31 de enero de 2027.', 'Dry-fire trainer for the CZ Shadow 2 and CZ P-07. Repeat the short trigger press without racking the slide or using ammunition. On sale in Mexico January 31, 2027.'),
    main: part.home,
    vars: {
      'home-thumbs': thumbs(products.sh2.photos, l),
      why: why.map(([h, p], i) => `<li><i>0${i + 1}</i><h3>${h[l]}</h3><p>${p[l]}</p></li>`).join(''),
      'home-card': card('sh2', l, true),
      'guide-cards': guideCards(l),
    },
    ld: [org],
  });

  page(l, 'catalog', {
    title: t('Catálogo Stillbreak: CZ Shadow 2 y CZ P-07', 'Stillbreak catalogue: CZ Shadow 2 and CZ P-07'),
    desc: t('Modelos de Stillbreak para CZ Shadow 2 y CZ P-07. $2,250 MXN más envío, con punto de impacto metálico y de goma incluidos.', 'Stillbreak models for the CZ Shadow 2 and CZ P-07. $2,250 MXN plus shipping, with metal and rubber impact points included.'),
    main: part.catalog,
    vars: { cards: Object.keys(products).map(id => card(id, l)).join('') },
    ld: [crumbs(l, [t('Catálogo', 'Catalogue'), 'catalog'])],
  });

  for (const [id, p] of Object.entries(products)) {
    page(l, id, {
      nav: 'catalog',
      image: p.photos[0],
      title: t(`${p.name}: práctica en seco sin ciclar para ${p.gun}`, `${p.name}: dry fire without racking for the ${p.gun}`),
      desc: t(`Stillbreak para ${p.gun}. Repite el jalón corto sin ciclar la corredera. Incluye punto metálico, que tu timer detecta, y de goma, silencioso. $2,250 MXN más envío.`, `Stillbreak for the ${p.gun}. Repeat the short trigger press without racking the slide. Includes a metal impact point your timer detects and a silent rubber one. $2,250 MXN plus shipping.`),
      main: part.product,
      vars: {
        name: p.name, tag: `${p.gun} · ${incl[l]}`, desc: p.desc[l],
        photo: photo(p.photos[0], l), thumbs: thumbs(p.photos, l),
        guns: Object.entries(products).map(([k, o]) => `<label class="opt"><input type="radio" name="gun" value="${k}" data-href="${url[l][k]}"${k === id ? ' checked' : ''}><span>${o.gun}<small>${o.name}</small></span><em>$2,250</em></label>`).join(''),
        included: [[t('Punto de impacto metálico', 'Metal impact point'), t('Detectable por timer', 'Timer-detectable')], [t('Punto de impacto de goma', 'Rubber impact point'), t('Silencioso', 'Silent')]]
          .map(([a, b]) => `<div class="opt incl1"><span>${a}<small>${b}</small></span><em>✓</em></div>`).join(''),
        specs: specs(p.gun).map(([k, v]) => `<div><dt>${k[l]}</dt><dd>${v[l]}</dd></div>`).join(''),
        box: box.map(([b, s]) => `<div><b>${b[l]}</b><span>${s[l]}</span></div>`).join(''),
      },
      ld: [
        {
          '@type': 'Product', name: p.name, description: p.desc[l], brand: { '@type': 'Brand', name: 'Stillbreak' },
          image: p.photos.map(n => `${SITE}/img/${n}.jpg`), url: SITE + url[l][id],
          offers: { '@type': 'Offer', price: PRICE, priceCurrency: 'MXN', availabilityStarts: '2027-01-31', url: SITE + url[l][id] },
        },
        crumbs(l, [t('Catálogo', 'Catalogue'), 'catalog'], [p.name, id]),
      ],
    });
  }

  const home = `<a href="{{home}}">${t('Inicio', 'Home')}</a>`;
  page(l, 'guides', {
    guide: true,
    title: t('Guías de práctica en seco | Stillbreak', 'Dry-fire guides | Stillbreak'),
    desc: t('Respuestas sobre práctica en seco: cómo gastar menos munición, cómo repetir sin ciclar y qué tan realista es.', 'Answers about dry fire: how to spend less on ammunition, how to repeat without racking, and how realistic it is.'),
    main: `<main><section class="band"><div class="wrap">
<p class="crumbs">${home} / ${t('Guías', 'Guides')}</p>
<h1>${t('Guías', 'Guides')}</h1>
<div class="gcards">{{guide-cards}}</div>
</div></section></main>
`,
    vars: { 'guide-cards': guideCards(l) },
    ld: [crumbs(l, [t('Guías', 'Guides'), 'guides'])],
  });

  for (const g of guides) {
    page(l, g.key, {
      guide: true, nav: 'guides',
      title: `${g[l].title} | Stillbreak`, desc: g[l].desc,
      main: `<main><article class="band"><div class="art">
<p class="crumbs">${home} / <a href="{{guides}}">${t('Guías', 'Guides')}</a></p>
<h1>${g[l].title}</h1>
<p class="upd">${t('Por Stillbreak, fabricante del dispositivo que aparece en esta guía. Actualizado el 21 de diciembre de 2026.', 'By Stillbreak, maker of the device featured in this guide. Updated December 21, 2026.')}</p>
${labelTables(g[l].body)}
</div></article></main>
`,
      ld: [
        { '@type': 'Article', headline: g[l].title, description: g[l].desc, inLanguage: l, dateModified: UPDATED, author: org, publisher: org, mainEntityOfPage: SITE + url[l][g.key] },
        crumbs(l, [t('Guías', 'Guides'), 'guides'], [g[l].title, g.key]),
      ],
    });
  }
}

/* ---------- for crawlers ---------- */
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(({ l, key }) => `<url><loc>${SITE}${url[l][key]}</loc><lastmod>${UPDATED}</lastmod><xhtml:link rel="alternate" hreflang="es" href="${SITE}${url.es[key]}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}${url.en[key]}"/></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(ROOT, 'robots.txt'), `# Search engines and AI assistants are welcome to read and cite this site.
User-agent: *
Allow: /

User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Googlebot
User-agent: Bingbot
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);

console.log(`${pages.length} pages written.`);
if (open.length) console.log(`Still to confirm (highlighted on the page):\n- ${open.join('\n- ')}`);
