# AECOM Privacy Operations Intake

Standardized intake portal for privacy assessments — Privacy Impact Assessment (PIA), Data Protection Impact Assessment (DPIA), Legitimate Interest Assessment (LIA), and Transfer Impact Assessment (TIA).

**Live URL:** https://tbunn813.github.io/aecom-privacy-ops/

## What it does

- Four assessment templates with **157 total questions** across **24 sections**, globally compliant (GDPR · UK GDPR · DPDP · CCPA/CPRA · LGPD · PIPL · PIPEDA · UAE PDPL · Quebec Law 25 · multi-state US).
- Each answer is auto-scored against a **5×5 Likelihood × Impact rubric** with risk levels (Critical / High / Medium / Low) computed client-side as the submitter answers.
- Each answer also surfaces an **auto-generated mitigation / remediation action** citing applicable law and AECOM policies (Privacy Notice L1-007-PL5, Data Protection Rider, ROPA, Privacy Office escalation).
- On submission, the payload POSTs to a configurable **Power Automate flow** that generates a Word report, saves it to the Privacy Office SharePoint site, and emails `privacyquestions@aecom.com` with the subject line `new [TYPE] waiting for review and approval - [Submission ID]`.

## Project structure

```
index.html            - the single-page intake interface (HTML + CSS + JS)
assessment_data.js    - question banks, answer options, L/I scores, and mitigations
```

The HTML loads the data file via a relative reference. Both files are static, no build step.

## How to update the question banks

The four assessment Excel templates are the source of truth. They live in the AECOM Privacy Office SharePoint site. To regenerate `assessment_data.js` from those Excel files, see the build scripts maintained by the Privacy Office.

After updating `assessment_data.js`, commit and push to `main`. GitHub Pages rebuilds automatically within ~60 seconds.

## How to wire up the backend

See the **Privacy Ops Flow Setup Guide** Word document (maintained by the Privacy Office). It walks through building the Power Automate flow that receives submissions, populates a Word template, saves to SharePoint, and emails the Privacy Office.

Once the flow is built, configure the flow URL via the gear icon (top right) on the intake site. The URL is stored in your browser's localStorage.

## Maintained by

AECOM Global Privacy Office - privacyquestions@aecom.com
