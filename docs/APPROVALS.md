# Publication approvals

LEGAL_APPROVED: NO
PRIVACY_TECHNICAL_AUDIT: NO
PRODUCTION_APPROVED: NO

These flags may only change after source-grounded review of operator details and real app data flows, consent, AI providers, YouTube, retention, DSGVO and medical claims.

## Apple App Review Build 4 / PR #6 — facts requiring verification

- Operator supplied company details: Warnke Vitalstoffe GmbH, Rheinische Allee 4, 50858 Köln; Jutta Warnke; info@warnke.de; HRB 7076 Amtsgericht Wetzlar, VAT DE307440820. Verify register entry, telephone obligation, DPO applicability and whether this entity is actual controller before legal sign-off.
- Operator states the app uses Lovable AI. Verify real downstream model providers (do not assume OpenAI/Azure access), processors/subprocessors, regions, cross-border transfers, contracts, retention and training policy. Reconcile iOS consent text currently naming additional AI vendors.
- Check Lovable workspace AI/request logging: report indicates possible retention up to 180 days, configuration not verified.
- Confirm OpenAI contractual retention (report says up to 30 days), Azure retention and subprocessors; avoid presenting estimates as guaranteed.
- Check database historical records, backups and deletion process.
- Verify all iOS/web API transmission routes and withdrawal work as described, including Lovable website consent UI.
- Correct all unverified zero-retention, GDPR certification and Made in Germany marketing claims across public surfaces and store metadata.
- Verify Apache access/error logs and retention.
- Legal review of actual Art. 6/9 grounds and rights contact.
- Update App Store Connect Privacy Policy URL and privacy nutrition labels only after approved public deployment.
- Do not flip any approval flags before evidence and legal sign-off.

## 2026-12-15 material contract blocker — sensitive health data

- Current general Lovable Terms section 'No Sensitive Data' forbids submitting sensitive data unless a plan or separate written agreement expressly permits it (https://lovable.dev/terms). App sends full lab reports / health data through Lovable AI Gateway. **Do not approve launch or resubmit App Review without confirming written permission that covers this actual use, DPA scope, and subprocessors.**
- Verified iOS source requests model openai/gpt-6-astra through ai.gateway.lovable.dev. Do not describe OpenAI as merely hypothetical. Exact real provider/region and Microsoft Azure involvement still require Lovable production confirmation.
- Confirm AI context logging, retention, server logs, and legacy storage contents/deletion before providing firm deletion periods.
- Owner-supplied legal controller and contact are populated in all locale drafts. DPO appointment/contact applicability and independent legal signoff remain pending.
- Keep LEGAL_APPROVED, PRIVACY_TECHNICAL_AUDIT, PRODUCTION_APPROVED as NO until verified.
