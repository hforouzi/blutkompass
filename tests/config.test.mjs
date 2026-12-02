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
