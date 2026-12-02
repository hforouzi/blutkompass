import{test}from'node:test';import{strict as assert}from'node:assert';import{existsSync,readFileSync}from'node:fs';
const routes=['index.html','en/index.html','es/index.html','features/index.html','en/privacy/index.html','es/impressum/index.html','support/index.html','privacy/index.html','impressum/index.html','download/index.html','404.html'];
for(const p of routes){assert.ok(existsSync('dist/'+p),'missing '+p)}
const html=readFileSync('dist/index.html','utf8');assert.match(html,/BlutKompass/);assert.match(html,/warnki.webp/);assert.doesNotMatch(html,/fairvitalgo|lovable\.app/i);
console.log('Verified',routes.length,'generated pages');
