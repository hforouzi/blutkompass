import{readFileSync}from'node:fs';
const text=readFileSync('docs/APPROVALS.md','utf8');
if(!text.includes('LEGAL_APPROVED: YES')||!text.includes('PRIVACY_TECHNICAL_AUDIT: YES')||!text.includes('PRODUCTION_APPROVED: YES')){
 console.error('Public deployment blocked: legal/privacy/production approvals incomplete');process.exit(1)
}
