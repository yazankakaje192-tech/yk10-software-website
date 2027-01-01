// بيولّد ملفات الـSEO كلها من index.html و tools/services.mjs
//
//   node tools/seo.mjs            بعد أي تعديل على النصوص
//   node tools/seo.mjs yk10.sy    لما يتغير الدومين (بيبدّل الرابط بكل الملفات)
//
// لا تعدّل بإيدك: en/ ، صفحات الخدمات ، sitemap.xml ، robots.txt ، llms.txt ، _redirects

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { services } from './services.mjs';
import { searchBox, sections as domainSections } from './domain.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NETLIFY = 'https://yk10-software.netlify.app';
const PHONE = '963992481591';
const EMAIL = 'info@yk10.sy';
const read = f => readFileSync(join(ROOT, f), 'utf8');
const write = (f, s) => { mkdirSync(dirname(join(ROOT, f)), { recursive: true }); writeFileSync(join(ROOT, f), s); };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// اتجاه الدولار والدومين جوّا النص العربي
const ar = s => esc(s).replace(/\$(?=\d)/g, '\u200e$').replace(/(?<![\w.])\.(com\.sy|sy|com)\b/g, '\u2066.$1\u2069');
const must = (ok, msg) => { if (!ok) { console.error('خطأ: ' + msg); process.exit(1); } };

let index = read('index.html');

// ---------- رسائل واتساب ----------
const MSG = new Function('window', read('assets/whatsapp.js') + ';return window.YK_MSG')({});
const wa = (key, lang = 'ar') => { must(MSG[lang][key], 'ناقص رسالة واتساب: ' + key); return `https://wa.me/${PHONE}?text=${encodeURIComponent(MSG[lang][key])}`; };
const waLinks = (html, lang) => html.replace(/<a [^>]*data-wa="([a-z]+)"[^>]*>/g, (t, key) => t.replace(/ href="[^"]*"/, () => ` href="${wa(key, lang)}"`));

// ---------- الدومين ----------
let base = index.match(/<link rel="canonical" href="(https:\/\/[^/"]+)\/"/)?.[1];
must(base, 'ما لقيت رابط الموقع بـ index.html');
if (process.argv[2]) {
  const d = process.argv[2].toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  must(/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(d), 'اسم الدومين مو صحيح: ' + process.argv[2]);
  base = 'https://' + d;
}

// ---------- النصوص من index.html ----------
const src = index.match(/const translations = (\{[\s\S]*?\n        \});/)?.[1];
must(src, 'ما لقيت translations بـ index.html');
const tr = new Function('return ' + src)();
const strip = s => s.replace(/<[^>]+>/g, '').replace(/[\u200e\u2066-\u2069]/g, '');
const faqOf = d => Object.keys(d).filter(k => /^faq\d+_q$/.test(k)).sort((a, b) => parseInt(a.slice(3)) - parseInt(b.slice(3)))
  .map(k => [strip(d[k]), strip(d[k.replace('_q', '_a')])]);

// ---------- البيانات المنظمة ----------
const ld = graph => `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/</g, '\\u003c')}\n    </script>`;
const faqLd = faq => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const offerLd = o => ({
  '@type': 'Offer', name: o.label,
  ...(o.price && !o.month ? { price: o.price, priceCurrency: 'USD' } : {}),
  ...(o.month ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: o.price, priceCurrency: 'USD', unitCode: 'MON' } } : {}),
  ...(o.from ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: o.from, priceCurrency: 'USD' } } : {}),
});
const org = lang => ({
  '@type': 'Organization', '@id': base + '/#org', name: 'YK10 Software', alternateName: ['YK10', 'YK10 سوفتوير'],
  url: base + '/', logo: base + '/assets/yk10-logo.png', description: META[lang].desc,
  areaServed: [{ '@type': 'City', name: lang === 'ar' ? 'دمشق' : 'Damascus' }, { '@type': 'Country', name: lang === 'ar' ? 'سوريا' : 'Syria' }],
  brand: { '@type': 'Brand', name: lang === 'ar' ? 'خانك' : 'Khanak', url: 'https://khanaksy.com/' },
  sameAs: ['https://www.instagram.com/yk10_softwer/', 'https://www.facebook.com/profile.php?id=61588726841257'],
  contactPoint: { '@type': 'ContactPoint', telephone: '+' + PHONE, email: EMAIL, contactType: 'customer service', availableLanguage: ['ar', 'en'] },
});

// ---------- الرئيسية: عربي وإنكليزي ----------
const META = {
  ar: { path: '/', locale: 'ar_SY', desc: 'تصميم مواقع ومتاجر إلكترونية في دمشق وكل سوريا، مع بوتات تلغرام ومساعد ذكي على واتساب وبرامج كمبيوتر. صفحة تعريفية $90، ومتجر من $120.' },
  en: { path: '/en/', locale: 'en_US', desc: 'Websites, online stores, Telegram bots, WhatsApp assistants, and desktop software in Damascus and across Syria. Landing page $90, store from $120.' },
};
const social = (title, desc, url, locale) => `<meta property="og:type" content="website">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(desc)}">
    <meta property="og:site_name" content="YK10 Software">
    <meta property="og:locale" content="${locale}">
    <meta property="og:image" content="${base}/assets/og-image.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="YK10 Software">
    <meta name="twitter:card" content="summary_large_image">`;

const homeHead = lang => {
  const m = META[lang], title = tr[lang].page_title;
  return `<!-- SEO:START (بيتولّد من tools/seo.mjs) -->
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(m.desc)}">
    <link rel="canonical" href="${base}${m.path}">
    <link rel="alternate" hreflang="ar" href="${base}/">
    <link rel="alternate" hreflang="en" href="${base}/en/">
    <link rel="alternate" hreflang="x-default" href="${base}/">
    ${social(title, m.desc, base + m.path, m.locale)}
    ${ld([org(lang), { '@type': 'WebSite', '@id': base + '/#site', url: base + '/', name: 'YK10 Software', inLanguage: ['ar', 'en'], publisher: { '@id': base + '/#org' } }, faqLd(faqOf(tr[lang]))])}
    <!-- SEO:END -->`;
};
const BLOCK = /<!-- SEO:START[\s\S]*?<!-- SEO:END -->/;
must(BLOCK.test(index), 'علامات SEO:START / SEO:END ناقصة بـ index.html');
index = index.replace(BLOCK, () => homeHead('ar'));
// النص العربي المكتوب بالصفحة بينأخد من translations، لحتى ما يختلفوا
const TEXT = /<(\w+)([^>]*\sdata-i18n="([^"]+)"[^>]*)>[\s\S]*?<\/\1>/g;
const texts = (html, d) => html.replace(TEXT, (all, tag, attrs, key) => {
  must(d[key] !== undefined, 'ناقص ترجمة: ' + key);
  return `<${tag}${attrs}>${/data-i18n-html/.test(attrs) ? d[key] : esc(d[key])}</${tag}>`;
});
const js = index.lastIndexOf('<script>');
index = waLinks(texts(index.slice(0, js), tr.ar), 'ar').replace(/<[^>]*data-i18n-placeholder="([^"]+)"[^>]*>/g, (m, key) => m.replace(/\splaceholder="[^"]*"/, ` placeholder="${esc(tr.ar[key])}"`)) + index.slice(js);
write('index.html', index);

// النسخة الإنكليزية: نفس الصفحة، والنص الإنكليزي مكتوب فيها جاهز
const EN_ATTR = {
  'لوحة التحكم بتطبيق عيادات Denta Line': 'Denta Line clinic app dashboard', 'موقع زيد الخير الطيان': 'Zaid Al-Khair Altayan website',
  'موقع ثانوية الفرقان الشرعية': 'Al-Furqan school website', 'موقع محمد حمزة علاوي': 'Mohamed Hamza Allawi website',
  'موقع المهندس محمد برنجكجي': 'Eng. Mohamed Barnjakji website', 'لوحة التحكم بمنصة المدرّس': 'Teacher platform dashboard', 'شاشات متجر ضيافتي': 'Diyafati store screens',
};
let [head, ...rest] = index.replace(BLOCK, () => homeHead('en')).split('<body');
let body = '<body' + rest.join('<body');
const cut = body.lastIndexOf('<script>');
let script = body.slice(cut); body = body.slice(0, cut);
body = waLinks(texts(body.replace(/<h3><a href="[a-z-]+\/" (data-i18n="[^"]+")>([^<]*)<\/a><\/h3>/g, '<h3 $1>$2</h3>'), tr.en), 'en')
  .replace(/<[^>]*data-i18n-(placeholder|aria)="([^"]+)"[^>]*>/g, (t, kind, key) =>
    t.replace(kind === 'aria' ? /aria-label="[^"]*"/ : /\splaceholder="[^"]*"/, kind === 'aria' ? `aria-label="${esc(tr.en[key])}"` : ` placeholder="${esc(tr.en[key])}"`))
  .replace(/(alt)="([^"]*)"/g, (t, a, v) => EN_ATTR[v] ? `alt="${EN_ATTR[v]}"` : t)
  .replace(/aria-label="عرض [^"]*"/g, 'aria-label="Open project in a new tab"')
  .replace(/href="en\/" hreflang="en"/g, 'href="../" hreflang="ar"')
  .replace(/(<span class="lang-toggle-label">)[^<]*/g, '$1عربي')
  .replace(/fa-arrow-left/g, 'fa-arrow-right');
const en = (head.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">') + body)
  .replace(/ <a class="pr-w" href="[a-z-]+\/"[^>]*>[^<]*<\/a>/g, '') // الصفحات الفرعية عربي بس
  .replace(/(href|src|poster)="(assets\/|favicon\.ico)/g, '$1="../$2') + script;
write('en/index.html', en);

// ---------- صفحات الخدمات ----------
const money = o => o.price ? `$${o.price}` : o.from ? `من $${o.from}` : o.text || 'حسب الطلب';
const section = s => `
        <section${s.imgs ? ' class="work"' : ''}>
            <h2>${ar(s.h)}</h2>${s.imgs ? `
            <div class="gal${s.dir ? ' ' + s.dir : ''}">${s.imgs.map(([f, w, h, alt, cap]) => `<figure><img src="../assets/${s.dir || 'design'}/${f}.webp" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async"><figcaption>${ar(cap)}</figcaption></figure>`).join('')}</div>` : ''}${s.table ? `
            <div class="tb"><table>
                <thead><tr>${s.table[0].map(c => `<th scope="col">${ar(c)}</th>`).join('')}</tr></thead>
                <tbody>${s.table.slice(1).map(r => `<tr><th scope="row">${ar(r[0])}</th>${r.slice(1).map(c => `<td>${c === '—' ? '<span aria-label="مو موجود">—</span>' : ar(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table></div>` : ''}${s.p ? `
            <p>${ar(s.p)}</p>` : ''}${s.ul ? `
            <ul>${s.ul.map(x => `<li>${ar(x)}</li>`).join('')}</ul>` : ''}${s.links ? `
            <ul class="ln">${s.links.map(([t, u]) => `<li><a href="${u}"${/^http/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${ar(t)}</a></li>`).join('')}</ul>` : ''}
        </section>`;

const page = s => {
  const url = `${base}/${s.slug}/`, title = s.title.includes('YK10') ? s.title : s.title + ' | YK10';
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <!-- بتتولّد من tools/services.mjs، لا تعدّلها بإيدك -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#080808">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(s.desc)}">
    <link rel="canonical" href="${url}">
    ${social(title, s.desc, url, 'ar_SY')}
    ${ld([
      { '@type': 'Service', '@id': url + '#service', name: s.h1, serviceType: s.name, description: s.desc, url, areaServed: { '@type': 'Country', name: 'سوريا' }, provider: { '@type': 'Organization', '@id': base + '/#org', name: 'YK10 Software', url: base + '/' }, ...(s.offers.some(o => o.price || o.from) ? { offers: s.offers.map(offerLd) } : {}) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'الرئيسية', item: base + '/' }, { '@type': 'ListItem', position: 2, name: s.name, item: url }] },
      faqLd(s.faq),
    ])}
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-79MPZ9WE44"></script>
    <script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-79MPZ9WE44');</script>
    <link rel="shortcut icon" href="../favicon.ico">
    <link rel="icon" type="image/png" sizes="96x96" href="../assets/favicon-96.png">
    <link rel="apple-touch-icon" sizes="180x180" href="../assets/apple-touch-icon.png">
    <script src="../assets/theme.js"></script>
    <link rel="preload" href="../assets/fonts/alexandria-arabic-800.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="../assets/service.css">
    <link rel="stylesheet" href="../assets/theme.css">${s.domain ? '\n    <link rel="stylesheet" href="../assets/domain.css">\n    <script src="../assets/domain.js" defer></script>' : ''}
    <link rel="stylesheet" href="../assets/assistant.css">
    <script src="../assets/assistant.js" defer></script>
</head>
<body class="sv">
    <header class="top">
        <a class="logo" href="../" aria-label="YK10 Software، الصفحة الرئيسية"><b>YK10</b> Software</a>
        <span><a href="../#services">كل الخدمات</a><button type="button" class="th-b" data-theme-toggle aria-label="الوضع الفاتح" aria-pressed="false"><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5"/></svg><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2z"/></svg></button></span>
    </header>
    <main>
        <div class="hero">
            <div>
                <nav aria-label="مسار الصفحة"><a href="../">الرئيسية</a> / <span>${ar(s.name)}</span></nav>
                <h1>${ar(s.h1)}</h1>
                <p class="lead">${ar(s.lead)}</p>
                ${s.domain ? searchBox : `<a class="btn" href="${wa(s.wa)}" target="_blank" rel="noopener">اطلبها عالواتساب</a>`}${s.wyko ? '\n                <button type="button" class="try" data-wyko hidden>جرّب وايكو، مساعد موقعنا</button>' : ''}
            </div>
            <div class="price${s.offers.length > 3 ? ' many' : ''}">
                ${s.offers.map(o => `<div class="of"><span>${ar(o.label)}</span><b>${o.was ? `<s>${ar('$' + o.was)}</s> ` : ''}${ar(money(o))}</b>${o.extra ? `<small>${ar(o.extra)}</small>` : ''}</div>`).join('\n                ')}
                <ul>${s.includes.map(x => `<li>${ar(x)}</li>`).join('')}</ul>
            </div>
        </div>
${s.domain ? domainSections(ar) : ''}${s.sections.map(section).join('\n')}

        <section class="faq">
            <h2>أسئلة بتنسأل كتير</h2>
            ${s.faq.map(([q, a]) => `<h3>${ar(q)}</h3>\n            <p>${ar(a)}</p>`).join('\n            ')}
        </section>

        <section class="end">
            <h2>شو قصتك إنت؟</h2>
            <p>احكيلنا المشكلة، والباقي علينا.</p>
            <a class="btn" href="${wa(s.wa)}" target="_blank" rel="noopener">احكيلنا عالواتساب</a>
        </section>
    </main>
    <footer>
        <nav aria-label="باقي الخدمات">${services.filter(x => x !== s).map(x => `<a href="../${x.slug}/">${ar(x.name)}</a>`).join('')}</nav>
        <p>YK10 Software · <a href="tel:+${PHONE}" dir="ltr">+${PHONE}</a> · <a href="mailto:${EMAIL}">${EMAIL}</a></p>
    </footer>
</body>
</html>
`;
};
services.forEach(s => write(`${s.slug}/index.html`, page(s)));

// ---------- sitemap / robots / llms / redirects ----------
const today = new Date().toISOString().slice(0, 10);
const alt = `
        <xhtml:link rel="alternate" hreflang="ar" href="${base}/"/>
        <xhtml:link rel="alternate" hreflang="en" href="${base}/en/"/>
        <xhtml:link rel="alternate" hreflang="x-default" href="${base}/"/>`;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[['/', alt], ['/en/', alt], ...services.map(s => [`/${s.slug}/`, ''])].map(([p, x]) => `    <url>
        <loc>${base}${p}</loc>
        <lastmod>${today}</lastmod>${x}
    </url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
write('llms.txt', `# YK10 Software

> ${META.ar.desc}

${META.en.desc}

## الخدمات والأسعار

${services.map(s => `- [${s.name}](${base}/${s.slug}/): ${s.offers.map(o => `${o.label}: ${money(o)}${o.extra ? ' ' + o.extra : ''}`).join('، ')}. ${s.lead}`).join('\n')}
- فيديو إعلاني بالذكاء الاصطناعي: حسب الطلب. ${tr.ar.pr10_d} نماذج: ${base}/#videos

المواقع والبوتات والبرامج فيها جولتين تعديل، ودعم فني مجاني 30 يوم بعد التسليم. الدومين مو محسوب بسعرها. المتاجر الخاصة إلها متابعة بـ $50 بالسنة، بتبلّش بعد أول سنة، وفيها دومين .sy أو .com والصيانة.

## منصة خانك

- [خانك](https://khanaksy.com/): منصة متاجر إلكترونية من YK10 Software، من $8 بالشهر.

## أسئلة شائعة

${faqOf(tr.ar).map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}

## التواصل

- واتساب: https://wa.me/${PHONE}
- إيميل: ${EMAIL}
`);
write('_redirects', `${base !== NETLIFY ? `# الرابط القديم بيحوّل عالدومين الجديد
${NETLIFY}/* ${base}/:splat 301!
` : ''}# ملفات الشغل ما بتنفتح للزوار
/tools/* /404.html 404!
/netlify/* /404.html 404!
`);
console.log(`تمام: ${base} · ${services.length + 2} صفحات`);
