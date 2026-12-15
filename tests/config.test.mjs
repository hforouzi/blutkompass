import{test}from'node:test';import{strict as assert}from'node:assert';import{readFileSync,existsSync}from'node:fs';
test('BlutKompass source routes and brand',()=>{
const cfg=readFileSync('astro.config.mjs','utf8');
assert.match(cfg,/https:\/\/blutkompass\.com/);
assert.match(cfg,/locales:\s*\['de','en','es'\]/);
const home=readFileSync('src/components/Home.astro','utf8');
assert.match(home,/warnki\.webp/);
assert.doesNotMatch(home,/fairvitalgo|lovable\.app/i);
});
test('legal release guard is false by default',()=>{
const approvals=readFileSync('docs/APPROVALS.md','utf8');assert.match(approvals,/LEGAL_APPROVED: NO/);
});
test('media resources are local',()=>{
assert.ok(existsSync('public/images/warnki.webp'));assert.ok(existsSync('public/images/favicon.webp'));
});

test('store badges render local branded icons and are not fake store links',()=>{const store=readFileSync('src/components/StoreLinks.astro','utf8');assert.match(store,/store-badge/);assert.match(store,/aria-disabled/);assert.ok(existsSync('public/images/stores/app-store.svg'));assert.ok(existsSync('public/images/stores/google-play.svg'));});
test('hero is yellow and fills viewport width',()=>{const css=readFileSync('src/styles/global.css','utf8');assert.match(css,/\.hero::before/);assert.match(css,/#ffce00/);});

test('three requested German feature titles and matching photo, stethoscope, bottle icons',()=>{
const i18n=readFileSync('src/i18n/index.ts','utf8');
for(const title of ['Blutwerte hochladen oder abfotografieren','Erläuterung erhalten','Sinnvolle Supplementierungs-Tipps erhalten']) assert.ok(i18n.includes(title));
const home=readFileSync('src/components/Home.astro','utf8');
assert.match(home,/const icons=\[Camera,Stethoscope,PillBottle\]/);
const routes=readFileSync('src/pages/[...route].astro','utf8');
assert.match(routes,/featureIcons=\[Camera,Stethoscope,PillBottle\]/);
});

test('German hero copy keeps numbered steps and linebreaks without unverified claims',()=>{
const s=readFileSync('src/i18n/index.ts','utf8');
assert.ok(s.includes('BlutKompass – Deine Gesundheits-App für verständliche Laborwerte'));
assert.ok(s.includes('Individuelle Supplementierungstipps bekommen.'));
assert.ok(s.includes('Medizinische Entscheidungen bitte mit einer Ärztin oder einem Arzt besprechen.'));
const css=readFileSync('src/styles/global.css','utf8');assert.match(css,/\.hero-intro\s*\{\s*white-space:\s*pre-line/);
});

test('hero introduction supports strong tags and markdown bold safely',()=>{
 const home=readFileSync('src/components/Home.astro','utf8');
 assert.match(home,/introParts=t\.intro\.split/);
 assert.match(home,/<strong>\{boldContent\(part\)\}<\/strong>/);
 assert.doesNotMatch(home,/set:html|innerHTML/);
});

test('privacy policy explicitly discloses reported AI vendors and unknown retention rather than promising zero storage',()=>{
const legal=readFileSync('src/content/legal.ts','utf8');
for(const name of ['Lovable','OpenAI','Microsoft Azure AI Foundry','180 Tagen','30 Tage','Zustimmen','Ablehnen']) assert.ok(legal.includes(name),name);
assert.ok(legal.includes('noch nicht rechtsverbindlich freigegeben'));
});
test('German marketing must not claim verified GDPR compliance or zero storage',()=>{
const copy=readFileSync('src/i18n/index.ts','utf8');
const de=copy.slice(copy.indexOf('const de={'),copy.indexOf('const en:Translations='));
assert.doesNotMatch(de,/DSGVO-konform|ganz ohne Datenspeicher|Alles Made in Germany/);
});

test('operator information is present across all legal locales without claiming AI subcontractors verified',()=>{
const s=readFileSync('src/content/legal.ts','utf8');
for(const v of ['Warnke Vitalstoffe GmbH','Rheinische Allee 4','50858','info@warnke.de','HRB 7076','DE307440820','Jutta Warnke','Lovable AI'])assert.ok(s.includes(v),v);
assert.ok(s.includes('Welche Rechtseinheit und technische Region'));
});

test('legal pages have accessible structured cards without changing legal section text',()=>{
 const route=readFileSync('src/pages/[...route].astro','utf8');
 const css=readFileSync('src/styles/global.css','utf8');
 assert.match(route,/class="container legal-page legal-document"/);
 assert.match(route,/class="legal-sections"/);
 assert.match(route,/class="legal-section"/);
 assert.match(route,/aria-hidden="true"/);
 assert.match(route,/\{title\}/);
 assert.match(route,/\{text\}/);
 assert.match(css,/\.legal-document \.legal-section/);
 assert.match(css,/@media \(max-width: 760px\)/);
});

test('expanded DE EN ES Datenschutz discloses actual gateway, controller, consent, no zero storage and contractual blocker',()=>{
const s=readFileSync('src/content/legal.ts','utf8');
for(const v of ['Warnke Vitalstoffe GmbH','Rheinische Allee 4','info@warnke.de','ai.gateway.lovable.dev','openai/gpt-6-astra','180 Tagen','Art. 9 Abs. 2 lit. a DSGVO','Zustimmen','Ablehnen','ldi.nrw.de']) assert.ok(s.includes(v),v);
const approvals=readFileSync('docs/APPROVALS.md','utf8');
assert.match(approvals,/No Sensitive Data/);
assert.match(approvals,/LEGAL_APPROVED: NO/);
});
