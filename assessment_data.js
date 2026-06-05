// Auto-generated from PIA/DPIA/LIA/TIA Excel templates
// Each assessment has sections → questions → answers (text + L + I + mitigation)

const ASSESSMENT_DATA = {
  "PIA": {
    "key": "PIA",
    "name": "Privacy Impact Assessment",
    "subtitle": "Globally compliant intake — auto-scored across 12 sections",
    "sections": [
      {
        "title": "B. Data Categories",
        "questions": [
          {
            "qid": "B1",
            "question": "Does the processing involve standard identifiers (name, email, phone, address, employee ID)?",
            "answers": [
              {
                "text": "Yes - large scale",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 6 / DPDP s.5 / CCPA → Document lawful basis and recipients in ROPA. Apply enhanced access controls and encryption proportionate to volume. Confirm AECOM Privacy Notice covers this data. Annual review."
              },
              {
                "text": "Yes - limited scope",
                "L": 2,
                "I": 2,
                "mitigation": "GDPR Art 6 / DPDP s.5 / CCPA → Document in ROPA. Apply baseline access controls. Confirm Privacy Notice coverage. Review every 2 years or on material change."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Investigate data flows within 30 days. Document findings and update ROPA."
              }
            ]
          },
          {
            "qid": "B2",
            "question": "Does the processing involve financial data (bank details, salary, tax IDs, payment info)?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6 / DPDP s.6-7 / CCPA Sensitive PI / LGPD Art 7 / PCI-DSS where applicable → Large-scale financial processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 6 / DPDP s.6-7 / CCPA Sensitive PI / LGPD Art 7 / PCI-DSS where applicable → Limited financial processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 6 / DPDP s.6-7 / CCPA Sensitive PI / LGPD Art 7 / PCI-DSS where applicable → Incidental financial capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of financial. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B3",
            "question": "Does the processing involve health or medical data?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 9(1) / UK GDPR / DPDP s.9 / CCPA Sensitive PI / HIPAA where applicable / India IT Rules 2011 → Large-scale health processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / UK GDPR / DPDP s.9 / CCPA Sensitive PI / HIPAA where applicable / India IT Rules 2011 → Limited health processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / UK GDPR / DPDP s.9 / CCPA Sensitive PI / HIPAA where applicable / India IT Rules 2011 → Incidental health capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of health. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B4",
            "question": "Does the processing involve biometric data (fingerprints, facial recognition, voice)?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / BIPA where applicable / India IT Rules 2011 → Large-scale biometric processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / BIPA where applicable / India IT Rules 2011 → Limited biometric processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / BIPA where applicable / India IT Rules 2011 → Incidental biometric capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of biometric. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B5",
            "question": "Does the processing involve genetic data?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / GINA where applicable → Large-scale genetic processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / GINA where applicable → Limited genetic processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / GINA where applicable → Incidental genetic capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of genetic. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B6",
            "question": "Does the processing involve data revealing racial or ethnic origin?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / Equality Act 2010 UK → Large-scale racial/ethnic processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / Equality Act 2010 UK → Limited racial/ethnic processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / Equality Act 2010 UK → Incidental racial/ethnic capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of racial/ethnic. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B7",
            "question": "Does the processing involve data revealing religious or philosophical beliefs?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI → Large-scale religious/philosophical processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI → Limited religious/philosophical processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI → Incidental religious/philosophical capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of religious/philosophical. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B8",
            "question": "Does the processing involve data revealing political opinions?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / Constitutional protections → Large-scale political opinion processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / Constitutional protections → Limited political opinion processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / Constitutional protections → Incidental political opinion capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of political opinion. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B9",
            "question": "Does the processing involve trade union membership data?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / National labor laws → Large-scale trade union processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / National labor laws → Limited trade union processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / National labor laws → Incidental trade union capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of trade union. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B10",
            "question": "Does the processing involve data on sex life or sexual orientation?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / Anti-discrimination laws → Large-scale sex life/orientation processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / Anti-discrimination laws → Limited sex life/orientation processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 9(1) / DPDP s.9 / CCPA Sensitive PI / Anti-discrimination laws → Incidental sex life/orientation capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of sex life/orientation. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B11",
            "question": "Does the processing involve criminal convictions or offences data?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 10 / DPDP s.9 / CCPA Sensitive PI / India IT Rules 2011 → Large-scale criminal record processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 10 / DPDP s.9 / CCPA Sensitive PI / India IT Rules 2011 → Limited criminal record processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 10 / DPDP s.9 / CCPA Sensitive PI / India IT Rules 2011 → Incidental criminal record capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of criminal record. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B12",
            "question": "Does the processing involve children's data (under 18)?",
            "answers": [
              {
                "text": "Yes - children under 18",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 8 / DPDP s.9 / COPPA US / Quebec Law 25 → Children's data: Parental/guardian consent required (age threshold varies — 16 EU/UK default, 13 US COPPA, 18 India DPDP s.9). Heightened security. Restricted secondary uses. DPIA mandatory. No marketing or profiling without specific safeguards. Engage Privacy Office and Legal Counsel."
              },
              {
                "text": "Yes - other vulnerable groups",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 8 / DPDP s.9 / COPPA US / Quebec Law 25 → Vulnerable groups (disabled, elderly, refugees, patients): Enhanced safeguards. Plain-language notices. Restricted access. Accessible exercise of rights. DPIA recommended."
              },
              {
                "text": "Power imbalance present (e.g., employees)",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 8 / DPDP s.9 / COPPA US / Quebec Law 25 → Power imbalance reduces validity of consent. Prefer non-consent lawful basis (legitimate interest with LIA, contract, legal obligation). Provide clear notice and easy opt-out where feasible. Document basis in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain awareness — reassess if process scope changes to include these groups."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data subject demographics within 30 days. Document findings and update ROPA."
              }
            ]
          },
          {
            "qid": "B13",
            "question": "Does the processing involve precise geolocation data?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR / CCPA Sensitive PI / CPPA ADMT rules → Large-scale precise geolocation processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR / CCPA Sensitive PI / CPPA ADMT rules → Limited precise geolocation processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR / CCPA Sensitive PI / CPPA ADMT rules → Incidental precise geolocation capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of precise geolocation. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B14",
            "question": "Does the processing involve profiling or inferences about individuals?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 22 / CCPA Sensitive PI / CPPA ADMT rules / LGPD Art 20 → Large-scale profiling/inferences processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 22 / CCPA Sensitive PI / CPPA ADMT rules / LGPD Art 20 → Limited profiling/inferences processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 22 / CCPA Sensitive PI / CPPA ADMT rules / LGPD Art 20 → Incidental profiling/inferences capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of profiling/inferences. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "B15",
            "question": "What is the approximate volume of data subjects?",
            "answers": [
              {
                "text": "< 100 individuals",
                "L": 1,
                "I": 2,
                "mitigation": "Low-volume processing. Maintain baseline controls. Document in ROPA. Annual review."
              },
              {
                "text": "100 - 1,000 individuals",
                "L": 2,
                "I": 2,
                "mitigation": "Moderate volume. Apply standard controls per AECOM Privacy Standards. Document in ROPA."
              },
              {
                "text": "1,000 - 10,000 individuals",
                "L": 3,
                "I": 3,
                "mitigation": "Multiple regimes (volume drives Significant Data Fiduciary status, DPIA triggers, audit requirements) → Higher-volume processing. Apply enhanced access controls and monitoring. Confirm DPA coverage for any processors. DPIA recommended if any other DPIA trigger present."
              },
              {
                "text": "10,000 - 100,000 individuals",
                "L": 4,
                "I": 4,
                "mitigation": "Multiple regimes (volume drives Significant Data Fiduciary status, DPIA triggers, audit requirements) → Large-scale processing. Apply enhanced controls: encryption, access logs, retention automation. DPIA mandatory if any sensitive data or special category involved. Annual independent review."
              },
              {
                "text": "> 100,000 individuals",
                "L": 5,
                "I": 5,
                "mitigation": "Multiple regimes (volume drives Significant Data Fiduciary status, DPIA triggers, audit requirements) → Very-large-scale processing. DPIA mandatory regardless of data sensitivity. Annual independent audit. Engage Privacy Office. May trigger Significant Data Fiduciary status under DPDP. Consider CPPA Cybersecurity Audit requirements (CCPA/CPRA 2026)."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Determine volume within 30 days. Document in ROPA. Update assessment."
              }
            ]
          }
        ]
      },
      {
        "title": "C. Data Subjects",
        "questions": [
          {
            "qid": "C1",
            "question": "Are data subjects employees of your organization?",
            "answers": [
              {
                "text": "Yes - primary group",
                "L": 3,
                "I": 3,
                "mitigation": "Employees represent power-imbalance group — consent unreliable as basis. Prefer legitimate interest with LIA, contract, or legal obligation. Provide clear notice. Update Employee Privacy Notice (AECOM L1-007-PL5)."
              },
              {
                "text": "Yes - secondary group",
                "L": 2,
                "I": 2,
                "mitigation": "Employees represent power-imbalance group. Document basis. Notice in Employee Privacy Notice."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Not applicable to this process."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Confirm data subject categorization within 30 days."
              }
            ]
          },
          {
            "qid": "C2",
            "question": "Are data subjects customers or end-users?",
            "answers": [
              {
                "text": "Yes - primary group",
                "L": 3,
                "I": 3,
                "mitigation": "Customer data: clear privacy notice required at point of collection. Document consent or alternative basis. Honor data subject rights via published mechanism."
              },
              {
                "text": "Yes - secondary group",
                "L": 2,
                "I": 2,
                "mitigation": "Customer data: confirm Privacy Notice coverage. Document basis."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Not applicable to this process."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Confirm within 30 days."
              }
            ]
          },
          {
            "qid": "C3",
            "question": "Are data subjects job applicants or candidates?",
            "answers": [
              {
                "text": "Yes - primary group",
                "L": 3,
                "I": 3,
                "mitigation": "Applicant data: Recruitment Privacy Notice required. Define retention for unsuccessful candidates (typically 12 months). Restrict access to recruitment team."
              },
              {
                "text": "Yes - secondary group",
                "L": 2,
                "I": 2,
                "mitigation": "Applicant data: confirm Recruitment Privacy Notice coverage."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Not applicable."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Confirm within 30 days."
              }
            ]
          },
          {
            "qid": "C4",
            "question": "Are data subjects third-party individuals (vendors, contractors, sole traders)?",
            "answers": [
              {
                "text": "Yes - primary group",
                "L": 3,
                "I": 3,
                "mitigation": "Third-party individual data: confirm lawful basis (typically contract or legitimate interest). Define retention. Document in ROPA."
              },
              {
                "text": "Yes - secondary group",
                "L": 2,
                "I": 2,
                "mitigation": "Document basis and notice approach."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Not applicable."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Confirm vendor data scope within 30 days."
              }
            ]
          },
          {
            "qid": "C5",
            "question": "Are data subjects in a position of power imbalance with the organization?",
            "answers": [
              {
                "text": "Yes - children under 18",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 7 (consent freely given) / DPDP s.6 → Children's data: Parental/guardian consent required (age threshold varies — 16 EU/UK default, 13 US COPPA, 18 India DPDP s.9). Heightened security. Restricted secondary uses. DPIA mandatory. No marketing or profiling without specific safeguards. Engage Privacy Office and Legal Counsel."
              },
              {
                "text": "Yes - other vulnerable groups",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 7 (consent freely given) / DPDP s.6 → Vulnerable groups (disabled, elderly, refugees, patients): Enhanced safeguards. Plain-language notices. Restricted access. Accessible exercise of rights. DPIA recommended."
              },
              {
                "text": "Power imbalance present (e.g., employees)",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 7 (consent freely given) / DPDP s.6 → Power imbalance reduces validity of consent. Prefer non-consent lawful basis (legitimate interest with LIA, contract, legal obligation). Provide clear notice and easy opt-out where feasible. Document basis in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain awareness — reassess if process scope changes to include these groups."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data subject demographics within 30 days. Document findings and update ROPA."
              }
            ]
          },
          {
            "qid": "C6",
            "question": "Are any data subjects vulnerable groups (children, elderly, disabled, refugees)?",
            "answers": [
              {
                "text": "Yes - children under 18",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR / DPDP / sector-specific protections → Children's data: Parental/guardian consent required (age threshold varies — 16 EU/UK default, 13 US COPPA, 18 India DPDP s.9). Heightened security. Restricted secondary uses. DPIA mandatory. No marketing or profiling without specific safeguards. Engage Privacy Office and Legal Counsel."
              },
              {
                "text": "Yes - other vulnerable groups",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR / DPDP / sector-specific protections → Vulnerable groups (disabled, elderly, refugees, patients): Enhanced safeguards. Plain-language notices. Restricted access. Accessible exercise of rights. DPIA recommended."
              },
              {
                "text": "Power imbalance present (e.g., employees)",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR / DPDP / sector-specific protections → Power imbalance reduces validity of consent. Prefer non-consent lawful basis (legitimate interest with LIA, contract, legal obligation). Provide clear notice and easy opt-out where feasible. Document basis in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain awareness — reassess if process scope changes to include these groups."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data subject demographics within 30 days. Document findings and update ROPA."
              }
            ]
          },
          {
            "qid": "C7",
            "question": "Are data subjects located in the EU/UK (engaging GDPR/UK GDPR)?",
            "answers": [
              {
                "text": "Yes - primary group",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR / UK GDPR engaged. Confirm all obligations covered (notice, lawful basis, rights, retention, transfers). Reference Regulatory Mapping sheet. Document in ROPA."
              },
              {
                "text": "Yes - secondary group",
                "L": 2,
                "I": 2,
                "mitigation": "GDPR / UK GDPR engaged. Confirm obligations applied proportionately. Document in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "GDPR / UK GDPR not engaged for this process. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Determine data subject locations within 30 days. If GDPR / UK GDPR jurisdiction confirmed, return to this assessment."
              }
            ]
          },
          {
            "qid": "C8",
            "question": "Are data subjects located in India (engaging DPDP Act)?",
            "answers": [
              {
                "text": "Yes - primary group",
                "L": 3,
                "I": 3,
                "mitigation": "DPDP Act 2023 engaged. Confirm all obligations covered (notice, lawful basis, rights, retention, transfers). Reference Regulatory Mapping sheet. Document in ROPA."
              },
              {
                "text": "Yes - secondary group",
                "L": 2,
                "I": 2,
                "mitigation": "DPDP Act 2023 engaged. Confirm obligations applied proportionately. Document in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPDP Act 2023 not engaged for this process. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Determine data subject locations within 30 days. If DPDP Act 2023 jurisdiction confirmed, return to this assessment."
              }
            ]
          },
          {
            "qid": "C9",
            "question": "Are data subjects California residents (engaging CCPA/CPRA)?",
            "answers": [
              {
                "text": "Yes - primary group",
                "L": 3,
                "I": 3,
                "mitigation": "CCPA/CPRA + CPPA 2026 rules (ADMT, Risk Assessment, Cybersecurity Audit) engaged. Confirm all obligations covered (notice, lawful basis, rights, retention, transfers). Reference Regulatory Mapping sheet. Document in ROPA."
              },
              {
                "text": "Yes - secondary group",
                "L": 2,
                "I": 2,
                "mitigation": "CCPA/CPRA + CPPA 2026 rules (ADMT, Risk Assessment, Cybersecurity Audit) engaged. Confirm obligations applied proportionately. Document in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "CCPA/CPRA + CPPA 2026 rules (ADMT, Risk Assessment, Cybersecurity Audit) not engaged for this process. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Determine data subject locations within 30 days. If CCPA/CPRA + CPPA 2026 rules (ADMT, Risk Assessment, Cybersecurity Audit) jurisdiction confirmed, return to this assessment."
              }
            ]
          },
          {
            "qid": "C10",
            "question": "Are data subjects located in Brazil (engaging LGPD)?",
            "answers": [
              {
                "text": "Yes - primary group",
                "L": 3,
                "I": 3,
                "mitigation": "LGPD engaged. Confirm all obligations covered (notice, lawful basis, rights, retention, transfers). Reference Regulatory Mapping sheet. Document in ROPA."
              },
              {
                "text": "Yes - secondary group",
                "L": 2,
                "I": 2,
                "mitigation": "LGPD engaged. Confirm obligations applied proportionately. Document in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "LGPD not engaged for this process. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Determine data subject locations within 30 days. If LGPD jurisdiction confirmed, return to this assessment."
              }
            ]
          },
          {
            "qid": "C11",
            "question": "Are data subjects located in China (engaging PIPL)?",
            "answers": [
              {
                "text": "Yes - primary group",
                "L": 3,
                "I": 3,
                "mitigation": "PIPL (note: cross-border requires CAC security assessment, certification, or standard contract) engaged. Confirm all obligations covered (notice, lawful basis, rights, retention, transfers). Reference Regulatory Mapping sheet. Document in ROPA."
              },
              {
                "text": "Yes - secondary group",
                "L": 2,
                "I": 2,
                "mitigation": "PIPL (note: cross-border requires CAC security assessment, certification, or standard contract) engaged. Confirm obligations applied proportionately. Document in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "PIPL (note: cross-border requires CAC security assessment, certification, or standard contract) not engaged for this process. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Determine data subject locations within 30 days. If PIPL (note: cross-border requires CAC security assessment, certification, or standard contract) jurisdiction confirmed, return to this assessment."
              }
            ]
          },
          {
            "qid": "C12",
            "question": "Are data subjects located in Canada (engaging PIPEDA / Quebec Law 25)?",
            "answers": [
              {
                "text": "Yes - primary group",
                "L": 3,
                "I": 3,
                "mitigation": "PIPEDA + Quebec Law 25 (Confidentiality Assessment for high-risk processing) engaged. Confirm all obligations covered (notice, lawful basis, rights, retention, transfers). Reference Regulatory Mapping sheet. Document in ROPA."
              },
              {
                "text": "Yes - secondary group",
                "L": 2,
                "I": 2,
                "mitigation": "PIPEDA + Quebec Law 25 (Confidentiality Assessment for high-risk processing) engaged. Confirm obligations applied proportionately. Document in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "PIPEDA + Quebec Law 25 (Confidentiality Assessment for high-risk processing) not engaged for this process. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Determine data subject locations within 30 days. If PIPEDA + Quebec Law 25 (Confidentiality Assessment for high-risk processing) jurisdiction confirmed, return to this assessment."
              }
            ]
          },
          {
            "qid": "C13",
            "question": "Are data subjects located in the UAE (engaging UAE PDPL)?",
            "answers": [
              {
                "text": "Yes - primary group",
                "L": 3,
                "I": 3,
                "mitigation": "UAE PDPL (Federal Decree-Law 45/2021) engaged. Confirm all obligations covered (notice, lawful basis, rights, retention, transfers). Reference Regulatory Mapping sheet. Document in ROPA."
              },
              {
                "text": "Yes - secondary group",
                "L": 2,
                "I": 2,
                "mitigation": "UAE PDPL (Federal Decree-Law 45/2021) engaged. Confirm obligations applied proportionately. Document in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "UAE PDPL (Federal Decree-Law 45/2021) not engaged for this process. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 3,
                "I": 3,
                "mitigation": "Determine data subject locations within 30 days. If UAE PDPL (Federal Decree-Law 45/2021) jurisdiction confirmed, return to this assessment."
              }
            ]
          }
        ]
      },
      {
        "title": "D. Lawful Basis",
        "questions": [
          {
            "qid": "D1",
            "question": "Is there a documented lawful basis for processing for each jurisdiction engaged?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain lawful basis documentation. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document lawful basis documentation formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 6 / DPDP s.4-7 / LGPD Art 7 / PIPL Art 13 / UAE PDPL Art 4 / Quebec Law 25 → Complete lawful basis documentation: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6 / DPDP s.4-7 / LGPD Art 7 / PIPL Art 13 / UAE PDPL Art 4 / Quebec Law 25 → IMMEDIATE: Document lawful basis per jurisdiction. Halt or document immediately — cannot lawfully process without documented basis. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of lawful basis documentation within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D2",
            "question": "If relying on consent, is it freely given, specific, informed, and unambiguous?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain consent quality. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document consent quality formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 7 / DPDP s.6 / LGPD Art 8 / PIPL Art 14 → Complete consent quality: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 7 / DPDP s.6 / LGPD Art 8 / PIPL Art 14 → IMMEDIATE: Redesign consent mechanism to meet freely-given/specific/informed/unambiguous standard. Consent in power-imbalance contexts (employment) is generally not valid — switch to alternate basis. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of consent quality within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D3",
            "question": "If relying on consent, is there a documented mechanism to withdraw consent?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain consent withdrawal mechanism. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document consent withdrawal mechanism formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 7(3) / DPDP s.6(4) → Complete consent withdrawal mechanism: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 7(3) / DPDP s.6(4) → IMMEDIATE: Implement consent withdrawal mechanism (as easy as giving consent). Document procedure. Update Privacy Notice. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of consent withdrawal mechanism within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D4",
            "question": "Are consent records maintained and auditable?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain consent records. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document consent records formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 7(1) / DPDP s.6(2) → Complete consent records: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 7(1) / DPDP s.6(2) → IMMEDIATE: Implement consent record-keeping (timestamp, scope, withdrawal trail). Centralize in compliance system. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of consent records within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D5",
            "question": "If relying on legitimate interest, has a Legitimate Interest Assessment been conducted?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain LIA. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document LIA formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 6(1)(f) / LGPD Art 7(IX) / DPDP s.7 (specific legitimate uses) → Complete LIA: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) / LGPD Art 7(IX) / DPDP s.7 (specific legitimate uses) → IMMEDIATE: Conduct LIA using AECOM LIA template before relying on legitimate interest as basis. Document three-part test (purpose, necessity, balancing). Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of LIA within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D6",
            "question": "If processing children's data, is parental/guardian consent obtained where required?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain parental consent. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document parental consent formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 8 / DPDP s.9 / COPPA / Quebec Law 25 → Complete parental consent: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 8 / DPDP s.9 / COPPA / Quebec Law 25 → IMMEDIATE: Implement age verification and parental consent flow. Age thresholds: GDPR 16 (or lower per Member State), DPDP 18, COPPA 13, Quebec Law 25 14. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of parental consent within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D7",
            "question": "Is sensitive data processing supported by an additional special-category basis (Art 9 GDPR equivalent)?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain special-category basis. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document special-category basis formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 9(2) / UK GDPR / DPDP s.9 / CCPA Sensitive PI rules → Complete special-category basis: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 9(2) / UK GDPR / DPDP s.9 / CCPA Sensitive PI rules → IMMEDIATE: Document Art 9(2) condition (or equivalent). Without it, sensitive data processing is unlawful. Engage Legal Counsel. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of special-category basis within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D8",
            "question": "For DPDP Act 'specific legitimate uses', does the processing fall within Section 7 scope?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain DPDP s.7 mapping. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document DPDP s.7 mapping formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "DPDP Act 2023 s.7 → Complete DPDP s.7 mapping: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "DPDP Act 2023 s.7 → IMMEDIATE: If processing does not fit s.7 categories (employment, legal proceedings, public interest, etc.), consent under s.6 is required. Map processing to s.7 or obtain consent. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of DPDP s.7 mapping within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      },
      {
        "title": "E. Data Flows",
        "questions": [
          {
            "qid": "E1",
            "question": "Are all data sources documented (where data comes from)?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain data source inventory. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document data source inventory formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 30 / DPDP s.8(2) → Complete data source inventory: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 30 / DPDP s.8(2) → IMMEDIATE: Build complete data source inventory. Document each source in ROPA. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of data source inventory within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "E2",
            "question": "Are all internal recipients documented (who sees the data within the organization)?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain internal recipient inventory. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document internal recipient inventory formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 30 / DPDP s.8 / data minimization → Complete internal recipient inventory: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 30 / DPDP s.8 / data minimization → IMMEDIATE: Map internal recipients. Document in ROPA. Apply role-based access control. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of internal recipient inventory within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "E3",
            "question": "Are all external recipients documented (processors / joint controllers / disclosees)?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain external recipient inventory. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document external recipient inventory formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 28 / Art 30 / DPDP s.8(6) → Complete external recipient inventory: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 28 / Art 30 / DPDP s.8(6) → IMMEDIATE: Map all external recipients. Confirm DPA in place per AECOM Data Protection Rider. Document in ROPA. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of external recipient inventory within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "E4",
            "question": "Is data encrypted in transit between systems?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain encryption in transit. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of encryption in transit. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) / India IT Rules 2011 Reasonable Security / NIST 800-53 → Formalize encryption in transit: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) / India IT Rules 2011 Reasonable Security / NIST 800-53 → IMMEDIATE ACTION: Enable TLS 1.2+ for all data transmission paths. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of encryption in transit within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "E5",
            "question": "Is data encrypted at rest in primary storage?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain encryption at rest. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of encryption at rest. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) / India IT Rules 2011 → Formalize encryption at rest: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) / India IT Rules 2011 → IMMEDIATE ACTION: Enable platform-native encryption (AES-256) on all primary storage holding personal data. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of encryption at rest within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "E6",
            "question": "Is data encrypted at rest in backups?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain backup encryption. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of backup encryption. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → Formalize backup encryption: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → IMMEDIATE ACTION: Enable encryption on backup volumes. Verify recovery process maintains encryption.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of backup encryption within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "E7",
            "question": "Are data flow diagrams maintained and updated?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain data flow diagrams. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document data flow diagrams formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 30 / Privacy by Design principles → Complete data flow diagrams: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 30 / Privacy by Design principles → IMMEDIATE: Create data flow diagrams for the process. Update on material change. File with Privacy Office. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of data flow diagrams within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      },
      {
        "title": "F. Cross-Border Transfers",
        "questions": [
          {
            "qid": "F1",
            "question": "Does the processing involve any transfer of personal data outside the source country?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V / DPDP s.16 / PIPL Ch III / LGPD Art 33 → Transfer engages cross-border obligations. Complete TIA (use AECOM TIA template). Confirm mechanism (Q F3). Document supplementary measures."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "Determine within 30 days whether transfer occurs. Complete TIA if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "No cross-border transfer in scope. Reassess if vendor or system geography changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Map system hosting and processor locations within 30 days. Update assessment."
              }
            ]
          },
          {
            "qid": "F2",
            "question": "What is the risk profile of the destination country (or highest-risk destination)?",
            "answers": [
              {
                "text": "Adequacy country (EU/UK/Swiss/etc adequacy list)",
                "L": 1,
                "I": 1,
                "mitigation": "Adequacy in place — confirm decision still valid. Monitor for status changes. Document in ROPA."
              },
              {
                "text": "Country with strong privacy law (GDPR-equivalent)",
                "L": 2,
                "I": 2,
                "mitigation": "Document equivalence assessment. Verify SCCs or equivalent mechanism in place. Annual review."
              },
              {
                "text": "Country with developing privacy framework",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Chapter V / Schrems II / DPDP s.16 / PIPL Chapter III → Conduct TIA. Apply supplementary technical and organizational measures (encryption, pseudonymization). Document in ROPA."
              },
              {
                "text": "Country with weak/no privacy law",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Chapter V / Schrems II / DPDP s.16 / PIPL Chapter III → Robust TIA required. Apply strong technical safeguards (encryption with key held in source country where feasible). Restricted access. Confirm SCCs or BCRs. Engage Privacy Office and Legal."
              },
              {
                "text": "Country flagged for government surveillance concerns",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V / Schrems II / DPDP s.16 / PIPL Chapter III → Highest scrutiny. Conduct full TIA per Schrems II framework. Apply maximum supplementary measures. Consider whether transfer can be avoided. Engage Privacy Office, Legal Counsel, and outside counsel."
              },
              {
                "text": "Country on restricted list (e.g., DPDP restricted)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V / Schrems II / DPDP s.16 / PIPL Chapter III → Restricted-country transfer may be prohibited or require specific authorization. Confirm latest restricted-country list. Halt transfer pending authorization. Engage Legal Counsel."
              }
            ]
          },
          {
            "qid": "F3",
            "question": "What transfer mechanism is in place?",
            "answers": [
              {
                "text": "Adequacy decision in place",
                "L": 1,
                "I": 1,
                "mitigation": "Confirm adequacy decision still valid (regularly reviewed). Document in ROPA and TIA."
              },
              {
                "text": "Standard Contractual Clauses with supplementary measures",
                "L": 2,
                "I": 2,
                "mitigation": "Maintain SCC + supplementary measures evidence. Annual TIA refresh. Reference AECOM Data Protection Rider."
              },
              {
                "text": "Standard Contractual Clauses (basic)",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Chapter V / UK GDPR / DPDP s.16 / PIPL Chapter III / LGPD Art 33 → Post-Schrems II, basic SCCs may be insufficient. Conduct TIA. Add supplementary technical/organizational/contractual measures. Document in TIA."
              },
              {
                "text": "Binding Corporate Rules",
                "L": 2,
                "I": 2,
                "mitigation": "BCRs in place — confirm scope covers this transfer. Maintain BCR documentation per AECOM Privacy Office records."
              },
              {
                "text": "Approved certification / code of conduct",
                "L": 2,
                "I": 2,
                "mitigation": "Certification active — maintain compliance with certifying body requirements. Document in ROPA."
              },
              {
                "text": "Derogation (consent / contract necessity)",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Chapter V / UK GDPR / DPDP s.16 / PIPL Chapter III / LGPD Art 33 → Derogations are exceptional — not for systematic or bulk transfers. Document specific justification. Engage Privacy Office and Legal Counsel."
              },
              {
                "text": "No mechanism in place",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V / UK GDPR / DPDP s.16 / PIPL Chapter III / LGPD Art 33 → IMMEDIATE: Unlawful transfer. Halt transfer OR implement valid mechanism within 7 days. Engage Privacy Office and outside counsel. Escalate."
              },
              {
                "text": "Unknown",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V / UK GDPR / DPDP s.16 / PIPL Chapter III / LGPD Art 33 → Determine transfer mechanism within 7 days. If none, treat as 'No mechanism in place'. Escalate to Privacy Office."
              }
            ]
          },
          {
            "qid": "F4",
            "question": "Has a Transfer Impact Assessment (TIA) been completed where required?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain TIA. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document TIA formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "Schrems II / EDPB Recommendations 01/2020 / UK GDPR / DPDP s.16 → Complete TIA: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "Schrems II / EDPB Recommendations 01/2020 / UK GDPR / DPDP s.16 → IMMEDIATE: Complete TIA using AECOM TIA template. Document destination country assessment, mechanism, supplementary measures, and final disposition. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of TIA within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "F5",
            "question": "Are supplementary technical/organizational measures in place to address destination-country risk?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain supplementary measures. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of supplementary measures. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "Schrems II / EDPB Recommendations 01/2020 → Formalize supplementary measures: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "Schrems II / EDPB Recommendations 01/2020 → IMMEDIATE ACTION: Implement supplementary measures (encryption with key in source country, pseudonymization, restricted access, government-access challenge clauses). Document in TIA.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of supplementary measures within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      },
      {
        "title": "G. Vendor / Processor",
        "questions": [
          {
            "qid": "G1",
            "question": "Are all processors covered by a Data Processing Agreement (DPA)?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain processor DPAs. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document processor DPAs formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 28 / DPDP s.8(6) / LGPD Art 39 / UAE PDPL Art 26 → Complete processor DPAs: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 28 / DPDP s.8(6) / LGPD Art 39 / UAE PDPL Art 26 → IMMEDIATE: Execute DPA with each processor using AECOM Data Protection Rider as template. Cover Art 28-equivalent terms. File in vendor register. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of processor DPAs within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "G2",
            "question": "Do DPAs cover Art 28 GDPR (or equivalent) obligations: instructions, confidentiality, security, sub-processors, audit, deletion?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain DPA scope. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document DPA scope formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 28(3) → Complete DPA scope: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 28(3) → IMMEDIATE: Amend DPAs to include Art 28 obligations: documented instructions, confidentiality, security (Art 32), sub-processor controls, assistance with rights, audit rights, deletion on termination. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of DPA scope within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "G3",
            "question": "Are sub-processors disclosed and subject to written authorization?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain sub-processor control. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document sub-processor control formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 28(2) → Complete sub-processor control: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 28(2) → IMMEDIATE: Require processor to maintain sub-processor list and provide notification of changes (typically 30 days). Document in DPA. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of sub-processor control within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "G4",
            "question": "Are vendor security practices reviewed at onboarding and annually?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain vendor security review. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of vendor security review. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / DPDP s.8(6) / SOC 2 expectations → Formalize vendor security review: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(6) / SOC 2 expectations → IMMEDIATE ACTION: Implement vendor security review process. Use SIG questionnaire or equivalent. Review at onboarding and annually for high-risk vendors.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of vendor security review within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "G5",
            "question": "Are processor breach notification obligations specified (e.g., 24-72 hours)?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain processor breach notification. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document processor breach notification formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 33(2) / DPDP s.8(6) → Complete processor breach notification: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 33(2) / DPDP s.8(6) → IMMEDIATE: Specify processor breach notification SLA in DPA (typically 24-72 hours). Document escalation contact. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of processor breach notification within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      },
      {
        "title": "H. Retention & Deletion",
        "questions": [
          {
            "qid": "H1",
            "question": "Is a retention period defined for each category of personal data?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain retention period. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document retention period formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 5(1)(e) / DPDP s.8(7) / Purpose limitation principle → Complete retention period: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 5(1)(e) / DPDP s.8(7) / Purpose limitation principle → IMMEDIATE: Define retention period per data category aligned with statutory minimums. Document in ROPA. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of retention period within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "H2",
            "question": "Is the retention period proportionate to the original processing purpose?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain retention proportionality. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document retention proportionality formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 5(1)(e) / DPDP s.8(7) → Complete retention proportionality: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 5(1)(e) / DPDP s.8(7) → IMMEDIATE: Justify retention against purpose. Reduce or strengthen justification. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of retention proportionality within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "H3",
            "question": "Is automated deletion configured at the technical level (not just policy)?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain automated deletion. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of automated deletion. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 5(1)(e) / DPDP s.8(7) / Storage limitation principle → Formalize automated deletion: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 5(1)(e) / DPDP s.8(7) / Storage limitation principle → IMMEDIATE ACTION: Configure automated deletion in source systems. Document in ROPA and verify operationally.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of automated deletion within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "H4",
            "question": "Are backups and archives subject to the same retention controls?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain backup retention. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of backup retention. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 5(1)(e) / DPDP s.8(7) → Formalize backup retention: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 5(1)(e) / DPDP s.8(7) → IMMEDIATE ACTION: Align backup retention with primary system retention. Implement purge-on-restore to prevent deleted data from re-entering the active system.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of backup retention within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      },
      {
        "title": "I. Security",
        "questions": [
          {
            "qid": "I1",
            "question": "Are access controls implemented on a least-privilege / role-based basis?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain least-privilege RBAC. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of least-privilege RBAC. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) / ISO 27001 A.9 → Formalize least-privilege RBAC: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) / ISO 27001 A.9 → IMMEDIATE ACTION: Implement RBAC with least privilege. Document access matrix. Quarterly access review.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of least-privilege RBAC within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "I2",
            "question": "Is multi-factor authentication required for system access?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain MFA. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of MFA. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / NIST 800-63B / CCPA Cybersecurity Audit (CPPA 2026) → Formalize MFA: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / NIST 800-63B / CCPA Cybersecurity Audit (CPPA 2026) → IMMEDIATE ACTION: Enable MFA on all systems holding personal data. Mandatory for privileged access.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of MFA within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "I3",
            "question": "Are access logs maintained and reviewed?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain access logging. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of access logging. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) / ISO 27001 A.12.4 → Formalize access logging: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) / ISO 27001 A.12.4 → IMMEDIATE ACTION: Enable access logging. Implement automated anomaly detection. Quarterly review.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of access logging within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "I4",
            "question": "Is there a vulnerability management program (patching, scans)?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain vulnerability management. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of vulnerability management. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / NIST CSF / CCPA Cybersecurity Audit (CPPA 2026) → Formalize vulnerability management: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / NIST CSF / CCPA Cybersecurity Audit (CPPA 2026) → IMMEDIATE ACTION: Implement vulnerability management: regular scans, patch SLAs (Critical 7 days, High 30 days), pen testing for high-risk systems.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of vulnerability management within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "I5",
            "question": "Is there a documented incident response plan?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain incident response plan. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of incident response plan. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 33-34 / DPDP s.8(6) / NIST 800-61 → Formalize incident response plan: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 33-34 / DPDP s.8(6) / NIST 800-61 → IMMEDIATE ACTION: Draft Incident Response Plan covering: detection, classification, escalation, breach notification (GDPR 72hr, DPDP without delay), forensics, lessons learned. Tabletop annually.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of incident response plan within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "I6",
            "question": "Are personnel handling personal data trained on privacy and security?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain privacy training. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of privacy training. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 39 / DPDP s.8(4) / ISO 27001 A.7.2 → Formalize privacy training: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 39 / DPDP s.8(4) / ISO 27001 A.7.2 → IMMEDIATE ACTION: Implement annual privacy and security training. Role-based training for high-risk roles. Track completion.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of privacy training within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "I7",
            "question": "Are pseudonymization or anonymization techniques applied where appropriate?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain pseudonymization/anonymization. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of pseudonymization/anonymization. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → Formalize pseudonymization/anonymization: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → IMMEDIATE ACTION: Identify opportunities to pseudonymize or anonymize. Implement at scale where feasible (analytics, testing, reporting).. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of pseudonymization/anonymization within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "I8",
            "question": "Are physical security controls in place for any physical handling of personal data?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain physical security. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of physical security. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → Formalize physical security: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → IMMEDIATE ACTION: Implement physical safeguards: locked storage, badge-controlled access, clean-desk policy, secure destruction.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of physical security within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      },
      {
        "title": "J. Data Subject Rights",
        "questions": [
          {
            "qid": "J1",
            "question": "Is there a documented process to handle access requests?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain access request process. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document access request process formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 15 / DPDP s.11 / CCPA / LGPD / PIPEDA → Complete access request process: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 15 / DPDP s.11 / CCPA / LGPD / PIPEDA → IMMEDIATE: Document DSAR access process. Train staff. Implement intake (form/email). Define SLAs (30 days GDPR, 30 days DPDP, 45 days CCPA). Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of access request process within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "J2",
            "question": "Is there a documented process to handle correction/rectification requests?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain rectification process. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document rectification process formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 16 / DPDP s.12 / LGPD → Complete rectification process: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 16 / DPDP s.12 / LGPD → IMMEDIATE: Document rectification process and timeline. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of rectification process within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "J3",
            "question": "Is there a documented process to handle deletion / erasure requests?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain erasure process. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document erasure process formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 17 / DPDP s.12 / CCPA / LGPD → Complete erasure process: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 17 / DPDP s.12 / CCPA / LGPD → IMMEDIATE: Document erasure process. Address backups, third-party copies. Document exemptions (legal hold, regulatory retention). Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of erasure process within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "J4",
            "question": "Is there a documented process to handle data portability requests?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain portability process. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document portability process formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 20 / CCPA / LGPD / Quebec Law 25 → Complete portability process: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 20 / CCPA / LGPD / Quebec Law 25 → IMMEDIATE: Document portability process. Define data export format (typically JSON, CSV). Train staff. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of portability process within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "J5",
            "question": "Is there a documented process to handle objection / opt-out requests?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain objection/opt-out process. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document objection/opt-out process formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 21 / CCPA opt-out / LGPD → Complete objection/opt-out process: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 21 / CCPA opt-out / LGPD → IMMEDIATE: Document objection and opt-out process. For CCPA, implement 'Do Not Sell / Share' link. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of objection/opt-out process within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "J6",
            "question": "Are response SLAs defined and met (typically 30 days under GDPR / DPDP)?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain DSR SLAs. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document DSR SLAs formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 12(3) / DPDP / CCPA 45-day → Complete DSR SLAs: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 12(3) / DPDP / CCPA 45-day → IMMEDIATE: Define and track SLA for DSR responses. Monitor compliance monthly. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of DSR SLAs within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "J7",
            "question": "Is there a grievance officer designated (required under DPDP Act and other regimes)?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain grievance officer. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document grievance officer formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "DPDP s.8(9) / GDPR Art 37 DPO where required / Quebec Law 25 Privacy Officer → Complete grievance officer: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "DPDP s.8(9) / GDPR Art 37 DPO where required / Quebec Law 25 Privacy Officer → IMMEDIATE: Designate grievance officer (DPDP requirement). Publish contact in Privacy Notice. Set up dedicated intake. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of grievance officer within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "J8",
            "question": "Are data subjects informed of their right to lodge a complaint with the supervisory authority?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain complaint right notification. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document complaint right notification formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 13(2)(d) / DPDP s.11 / CCPA → Complete complaint right notification: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 13(2)(d) / DPDP s.11 / CCPA → IMMEDIATE: Add supervisory authority complaint information to Privacy Notice. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of complaint right notification within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      },
      {
        "title": "K. Transparency & Notice",
        "questions": [
          {
            "qid": "K1",
            "question": "Is a privacy notice provided at or before data collection?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain privacy notice timing. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document privacy notice timing formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 13-14 / DPDP s.5 / CCPA at-collection notice → Complete privacy notice timing: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 13-14 / DPDP s.5 / CCPA at-collection notice → IMMEDIATE: Deploy privacy notice at collection point (intake form, point-of-sale, application screen). Reference AECOM Privacy Notice L1-007-PL5. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of privacy notice timing within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "K2",
            "question": "Does the notice cover all processing purposes, recipients, and retention periods?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain notice content scope. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document notice content scope formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 13 / DPDP s.5 / CCPA / LGPD Art 9 → Complete notice content scope: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 13 / DPDP s.5 / CCPA / LGPD Art 9 → IMMEDIATE: Update notice to cover all processing purposes, categories of recipients, retention periods, lawful basis, and rights. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of notice content scope within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "K3",
            "question": "Does the notice cover cross-border transfers and the mechanisms used?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain transfer disclosure. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document transfer disclosure formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 13(1)(f) / DPDP s.5 → Complete transfer disclosure: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 13(1)(f) / DPDP s.5 → IMMEDIATE: Update notice to disclose cross-border transfers, destination countries, and mechanisms used. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of transfer disclosure within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "K4",
            "question": "Does the notice cover data subject rights and how to exercise them?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain rights disclosure. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document rights disclosure formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 13(2)(b) / DPDP s.11 / CCPA → Complete rights disclosure: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 13(2)(b) / DPDP s.11 / CCPA → IMMEDIATE: Update notice to enumerate data subject rights and provide clear exercise instructions and contact details. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of rights disclosure within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "K5",
            "question": "Is the notice available in the local language(s) of data subjects?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain multilingual notice. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of multilingual notice. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR / DPDP s.5(3) (notice must be in language understood by data principal) → Formalize multilingual notice: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR / DPDP s.5(3) (notice must be in language understood by data principal) → IMMEDIATE ACTION: Translate Privacy Notice into all primary languages of data subject populations. Maintain version control.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of multilingual notice within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      },
      {
        "title": "L. Automated Decision-Making",
        "questions": [
          {
            "qid": "L1",
            "question": "Does processing involve automated decision-making (including profiling)?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 22 / CCPA / LGPD Art 20 / CPPA ADMT rules (2026) → DPIA REQUIRED. Automated decision-making with significant effects engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 22 / CCPA / LGPD Art 20 / CPPA ADMT rules (2026) → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "L2",
            "question": "Do automated decisions produce legal or similarly significant effects on individuals?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 22 / CPPA ADMT → DPIA REQUIRED. Decisions with legal/significant effects engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 22 / CPPA ADMT → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "L3",
            "question": "Is meaningful human review available for automated decisions?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain human review of automated decisions. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of human review of automated decisions. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 22(3) / CPPA ADMT → Formalize human review of automated decisions: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 22(3) / CPPA ADMT → IMMEDIATE ACTION: Implement meaningful human review mechanism. Document review process. Train reviewers on bias and override authority.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of human review of automated decisions within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "L4",
            "question": "Are individuals informed of automated decision-making and given the logic involved?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain ADM transparency. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document ADM transparency formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 13(2)(f) / 22 / CPPA ADMT pre-use notice → Complete ADM transparency: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 13(2)(f) / 22 / CPPA ADMT pre-use notice → IMMEDIATE: Disclose use of automated decision-making in Privacy Notice. Provide meaningful information about the logic involved (without trade secret disclosure). Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of ADM transparency within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "L5",
            "question": "For CCPA/CPRA: does the processing fall under Automated Decision-Making Technology (ADMT) rules?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "CCPA/CPRA + CPPA ADMT Regulations → DPIA REQUIRED. CPPA ADMT regulation (2026 effective) engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "CCPA/CPRA + CPPA ADMT Regulations → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          }
        ]
      },
      {
        "title": "M. DPIA Trigger Assessment",
        "questions": [
          {
            "qid": "M1",
            "question": "Does the processing involve systematic monitoring of individuals on a large scale?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35(3)(c) / DPDP / CPPA Risk Assessment → DPIA REQUIRED. Large-scale systematic monitoring engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35(3)(c) / DPDP / CPPA Risk Assessment → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "M2",
            "question": "Does the processing involve large-scale processing of special category data?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35(3)(b) / DPDP s.9 / CPPA Risk Assessment → DPIA REQUIRED. Large-scale special category data processing engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35(3)(b) / DPDP s.9 / CPPA Risk Assessment → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "M3",
            "question": "Does the processing involve new technology or innovative use of existing technology?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35(1) / DPDP / CPPA Risk Assessment → DPIA REQUIRED. New/innovative technology engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35(1) / DPDP / CPPA Risk Assessment → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "M4",
            "question": "Could the processing prevent individuals from exercising a right or accessing a service?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35(3)(a) → DPIA REQUIRED. Rights/service denial impact engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35(3)(a) → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "M5",
            "question": "Does the processing involve children's data on a large scale?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR / DPDP s.9 / COPPA / Quebec Law 25 → DPIA REQUIRED. Children's data at scale engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR / DPDP s.9 / COPPA / Quebec Law 25 → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "M6",
            "question": "Does the processing involve large-scale cross-border transfers?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "Schrems II / DPDP s.16 / PIPL → DPIA REQUIRED. Large-scale cross-border transfers engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "Schrems II / DPDP s.16 / PIPL → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "M7",
            "question": "Could a breach of this data cause material physical, financial, or reputational harm?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35 / CPPA Risk Assessment → DPIA REQUIRED. Breach harm potential engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35 / CPPA Risk Assessment → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          }
        ]
      }
    ]
  },
  "DPIA": {
    "key": "DPIA",
    "name": "Data Protection Impact Assessment",
    "subtitle": "Threshold + risk identification + mitigation",
    "sections": [
      {
        "title": "A. DPIA Threshold (any YES = DPIA REQUIRED)",
        "questions": [
          {
            "qid": "A1",
            "question": "Does the processing involve systematic and extensive automated profiling with legal/significant effects?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35(3)(a) / CPPA ADMT → DPIA REQUIRED. Systematic automated profiling with significant effects engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35(3)(a) / CPPA ADMT → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "A2",
            "question": "Does the processing involve large-scale processing of special category or criminal data?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35(3)(b) / Art 10 / DPDP s.9 → DPIA REQUIRED. Large-scale special category processing engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35(3)(b) / Art 10 / DPDP s.9 → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "A3",
            "question": "Does the processing involve systematic monitoring of a publicly accessible area on a large scale?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35(3)(c) / DPDP / India IT Rules → DPIA REQUIRED. Public-area systematic monitoring engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35(3)(c) / DPDP / India IT Rules → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "A4",
            "question": "Does the processing use new technology (e.g., AI, IoT, biometrics, facial recognition)?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35(1) / Multiple regimes → DPIA REQUIRED. New technology — AI/IoT/biometric engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35(1) / Multiple regimes → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "A5",
            "question": "Does the processing prevent data subjects from exercising a right or accessing a service?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35(3)(a) → DPIA REQUIRED. Rights/service denial engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35(3)(a) → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "A6",
            "question": "Does the processing involve children's data, employee monitoring, or vulnerable groups?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR / DPDP / COPPA / Quebec Law 25 → DPIA REQUIRED. Vulnerable group processing engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR / DPDP / COPPA / Quebec Law 25 → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "A7",
            "question": "Does the processing combine, compare, or match data from different sources?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35 / ICO criteria → DPIA REQUIRED. Data combination/matching engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35 / ICO criteria → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "A8",
            "question": "Does the processing involve cross-border transfers to non-adequate jurisdictions on a large scale?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "Schrems II / GDPR Chapter V / DPDP s.16 → DPIA REQUIRED. Large-scale non-adequate transfers engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "Schrems II / GDPR Chapter V / DPDP s.16 → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "A9",
            "question": "Could a data breach cause severe physical, material, or non-material damage?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35 / CPPA Risk Assessment → DPIA REQUIRED. Severe breach potential engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 35 / CPPA Risk Assessment → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "A10",
            "question": "Is the controller designated (or likely to be designated) a Significant Data Fiduciary under DPDP Act?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "DPDP Act s.10 — SDF designation criteria → DPIA REQUIRED. SDF designation under DPDP engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "DPDP Act s.10 — SDF designation criteria → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "A11",
            "question": "Does the processing fall under CPPA Risk Assessment criteria (CCPA/CPRA 2026 rules)?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "CCPA/CPRA + CPPA Risk Assessment regulations (2026) → DPIA REQUIRED. CPPA Risk Assessment criteria engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "CCPA/CPRA + CPPA Risk Assessment regulations (2026) → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "A12",
            "question": "Does the processing fall under Quebec Law 25 Confidentiality Assessment requirements?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "Quebec Law 25 → DPIA REQUIRED. Quebec Law 25 Confidentiality Assessment engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "Quebec Law 25 → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          }
        ]
      },
      {
        "title": "B. Necessity & Proportionality",
        "questions": [
          {
            "qid": "B1",
            "question": "Is the purpose of processing clearly defined and documented?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain processing purpose. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document processing purpose formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 5(1)(b) / DPDP s.4 / Purpose limitation → Complete processing purpose: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 5(1)(b) / DPDP s.4 / Purpose limitation → IMMEDIATE: Define specific, explicit, legitimate purpose. Cannot process without defined purpose. Document in ROPA. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of processing purpose within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "B2",
            "question": "Could the purpose be achieved using less personal data?",
            "answers": [
              {
                "text": "Yes - data could be reduced",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 5(1)(c) data minimization → Reduce data collection to minimum necessary. Document the reduction and rationale."
              },
              {
                "text": "Partial - some reduction possible",
                "L": 3,
                "I": 3,
                "mitigation": "Identify and implement specific reduction opportunities within 60 days."
              },
              {
                "text": "No - all data necessary",
                "L": 1,
                "I": 1,
                "mitigation": "Document the necessity of each data element. Review annually."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Analyze data necessity within 30 days. Document findings."
              }
            ]
          },
          {
            "qid": "B3",
            "question": "Could the purpose be achieved using anonymized or pseudonymized data?",
            "answers": [
              {
                "text": "Yes - fully feasible",
                "L": 5,
                "I": 4,
                "mitigation": "GDPR Art 32 / Art 89 → Implement anonymization or pseudonymization. Significant risk reduction available — proceed within 60 days."
              },
              {
                "text": "Partial - some processing could be anonymized",
                "L": 3,
                "I": 3,
                "mitigation": "Implement pseudonymization for the parts where feasible (e.g., analytics, testing, reporting). Document."
              },
              {
                "text": "No - identifiable data required",
                "L": 1,
                "I": 1,
                "mitigation": "Document why identifiable data is essential."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 3,
                "mitigation": "Assess anonymization feasibility within 30 days."
              }
            ]
          },
          {
            "qid": "B4",
            "question": "Is the processing proportionate to the purpose?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain proportionality justification. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document proportionality justification formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 5(1)(c) / proportionality principle → Complete proportionality justification: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 5(1)(c) / proportionality principle → IMMEDIATE: Justify proportionality. If processing exceeds what's necessary, reduce scope. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of proportionality justification within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "B5",
            "question": "Has data minimization been applied (collecting only what's needed)?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain data minimization. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of data minimization. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 5(1)(c) / DPDP s.4 → Formalize data minimization: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 5(1)(c) / DPDP s.4 → IMMEDIATE ACTION: Apply data minimization: collect only what's needed for the stated purpose. Review collection forms and system fields.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of data minimization within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      },
      {
        "title": "C. Risk Identification",
        "questions": [
          {
            "qid": "C1",
            "question": "Risk of unauthorized access to personal data",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → DPIA REQUIRED. Unauthorized access risk engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "C2",
            "question": "Risk of accidental or unlawful loss of personal data",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → DPIA REQUIRED. Data loss risk engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "C3",
            "question": "Risk of unauthorized alteration of personal data",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → DPIA REQUIRED. Integrity risk engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "C4",
            "question": "Risk of unlawful processing (beyond stated purpose)",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 5(1)(b) / DPDP s.4 → DPIA REQUIRED. Purpose creep risk engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 5(1)(b) / DPDP s.4 → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "C5",
            "question": "Risk of discrimination or unfair treatment from processing outputs",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Recital 75 / Anti-discrimination laws / CPPA ADMT bias rules → DPIA REQUIRED. Discrimination risk engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Recital 75 / Anti-discrimination laws / CPPA ADMT bias rules → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "C6",
            "question": "Risk of financial loss to data subjects (fraud, identity theft)",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Recital 75 / Multiple regimes → DPIA REQUIRED. Financial harm risk engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Recital 75 / Multiple regimes → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "C7",
            "question": "Risk of reputational harm to data subjects",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Recital 75 → DPIA REQUIRED. Reputational harm risk engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Recital 75 → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          },
          {
            "qid": "C8",
            "question": "Risk of physical harm to data subjects",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Recital 75 / Multiple regimes → DPIA REQUIRED. Physical harm risk engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Recital 75 / Multiple regimes → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          }
        ]
      },
      {
        "title": "D. Mitigation & Residual Risk",
        "questions": [
          {
            "qid": "D1",
            "question": "Are technical safeguards adequate to address identified risks?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain technical safeguards. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of technical safeguards. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → Formalize technical safeguards: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(5) → IMMEDIATE ACTION: Strengthen technical safeguards: encryption, access controls, monitoring, segmentation. Map controls to risks in DPIA. Reference AECOM Information Security Standards.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of technical safeguards within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D2",
            "question": "Are organizational safeguards adequate (policies, training, governance)?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain organizational safeguards. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of organizational safeguards. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 32 / DPDP s.8(4) → Formalize organizational safeguards: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 32 / DPDP s.8(4) → IMMEDIATE ACTION: Strengthen organizational safeguards: policies, training, governance structures, incident response. Document in Privacy Office records.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of organizational safeguards within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D3",
            "question": "Are contractual safeguards adequate (DPAs, NDAs, sub-processor controls)?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain contractual safeguards. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of contractual safeguards. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 28 / Art 32 → Formalize contractual safeguards: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 28 / Art 32 → IMMEDIATE ACTION: Strengthen contractual safeguards: DPAs with Art 28 terms, sub-processor controls, audit rights, breach notification SLAs. Reference AECOM Data Protection Rider.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of contractual safeguards within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D4",
            "question": "Has the residual risk (after mitigations) been assessed as acceptable?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain residual risk acceptance. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document residual risk acceptance formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 35(7)(c) / Art 36 prior consultation → Complete residual risk acceptance: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35(7)(c) / Art 36 prior consultation → IMMEDIATE: Document residual risk assessment. If unacceptable, escalate to Privacy Office and Legal Counsel. Consider whether processing can proceed. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of residual risk acceptance within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D5",
            "question": "Have data subjects (or their representatives) been consulted where appropriate?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain data subject consultation. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of data subject consultation. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 35(9) → Formalize data subject consultation: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 35(9) → IMMEDIATE ACTION: Conduct data subject consultation (employee surveys, customer feedback, advocacy groups). Document outcomes.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of data subject consultation within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "LIA": {
    "key": "LIA",
    "name": "Legitimate Interest Assessment",
    "subtitle": "Three-part test: Purpose · Necessity · Balancing",
    "sections": [
      {
        "title": "1. Purpose Test — Is the interest legitimate?",
        "questions": [
          {
            "qid": "P1",
            "question": "Is the legitimate interest clearly and specifically articulated (not vague)?",
            "answers": [
              {
                "text": "Strong - well documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain documentation of the legitimate interest. Annual review."
              },
              {
                "text": "Moderate - some documentation",
                "L": 3,
                "I": 3,
                "mitigation": "Strengthen documentation of the legitimate interest: capture gaps within 60 days, file in Privacy Office evidence repository."
              },
              {
                "text": "Weak - limited documentation",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 6(1)(f) / LGPD Art 7(IX) / DPDP s.7 → Build documentation of the legitimate interest from scratch within 30 days. Reference AECOM Privacy Standards. Validate with stakeholders."
              },
              {
                "text": "None / cannot demonstrate",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) / LGPD Art 7(IX) / DPDP s.7 → IMMEDIATE: Cannot defend processing without documentation of the legitimate interest. Halt or document urgently. Engage Privacy Office and Legal Counsel."
              }
            ]
          },
          {
            "qid": "P2",
            "question": "Is the interest pursued by your organization, a third party, or the wider public?",
            "answers": [
              {
                "text": "Your organization with clear business benefit",
                "L": 1,
                "I": 1,
                "mitigation": "Document business benefit. Maintain LIA evidence."
              },
              {
                "text": "Third party with clear lawful purpose",
                "L": 2,
                "I": 2,
                "mitigation": "Document third party's lawful purpose. Confirm contractual basis."
              },
              {
                "text": "Wider public interest",
                "L": 1,
                "I": 1,
                "mitigation": "Document public interest. Consider whether public task basis is more appropriate."
              },
              {
                "text": "Unclear / mixed",
                "L": 4,
                "I": 3,
                "mitigation": "GDPR Art 6(1)(f) → Clarify the interest before relying on it. Engage Privacy Office and Legal Counsel."
              },
              {
                "text": "None of the above",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) → IMMEDIATE: Cannot rely on legitimate interest without identifiable interest. Halt processing or identify alternative basis. Engage Legal Counsel."
              }
            ]
          },
          {
            "qid": "P3",
            "question": "Is the interest lawful (not contrary to law)?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain lawfulness of interest. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document lawfulness of interest formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 6(1)(f) — interest must be lawful → Complete lawfulness of interest: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) — interest must be lawful → IMMEDIATE: Cannot pursue an unlawful interest. Identify alternative basis or stop the processing. Engage Legal Counsel. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of lawfulness of interest within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "P4",
            "question": "Is the interest ethical (would a reasonable person consider it legitimate)?",
            "answers": [
              {
                "text": "Strong - well documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain documentation of the ethical basis of the interest. Annual review."
              },
              {
                "text": "Moderate - some documentation",
                "L": 3,
                "I": 3,
                "mitigation": "Strengthen documentation of the ethical basis of the interest: capture gaps within 60 days, file in Privacy Office evidence repository."
              },
              {
                "text": "Weak - limited documentation",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 6(1)(f) reasonable expectations test → Build documentation of the ethical basis of the interest from scratch within 30 days. Reference AECOM Privacy Standards. Validate with stakeholders."
              },
              {
                "text": "None / cannot demonstrate",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) reasonable expectations test → IMMEDIATE: Cannot defend processing without documentation of the ethical basis of the interest. Halt or document urgently. Engage Privacy Office and Legal Counsel."
              }
            ]
          },
          {
            "qid": "P5",
            "question": "Is the benefit material (not trivial or theoretical)?",
            "answers": [
              {
                "text": "Strong - well documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain documentation of the materiality of the benefit. Annual review."
              },
              {
                "text": "Moderate - some documentation",
                "L": 3,
                "I": 3,
                "mitigation": "Strengthen documentation of the materiality of the benefit: capture gaps within 60 days, file in Privacy Office evidence repository."
              },
              {
                "text": "Weak - limited documentation",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 6(1)(f) — interest must be real and present → Build documentation of the materiality of the benefit from scratch within 30 days. Reference AECOM Privacy Standards. Validate with stakeholders."
              },
              {
                "text": "None / cannot demonstrate",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) — interest must be real and present → IMMEDIATE: Cannot defend processing without documentation of the materiality of the benefit. Halt or document urgently. Engage Privacy Office and Legal Counsel."
              }
            ]
          }
        ]
      },
      {
        "title": "2. Necessity Test — Is processing necessary for the interest?",
        "questions": [
          {
            "qid": "N1",
            "question": "Could the purpose be achieved without processing personal data at all?",
            "answers": [
              {
                "text": "No - personal data essential",
                "L": 1,
                "I": 1,
                "mitigation": "Document why personal data is essential. Annual review."
              },
              {
                "text": "Partial - some data could be avoided",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 5(1)(c) → Reduce data collection to what's essential. Implement within 60 days."
              },
              {
                "text": "Yes - alternative approaches available",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) necessity test → Legitimate interest fails. Switch to alternative approach OR justify why alternative is unworkable. Engage Legal Counsel."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate alternatives within 30 days. Document analysis."
              }
            ]
          },
          {
            "qid": "N2",
            "question": "Could the purpose be achieved with less intrusive processing (less data, anonymized, aggregated)?",
            "answers": [
              {
                "text": "No - current approach is minimum necessary",
                "L": 1,
                "I": 1,
                "mitigation": "Document why current approach is minimum necessary."
              },
              {
                "text": "Partial - some reduction possible",
                "L": 3,
                "I": 3,
                "mitigation": "Implement reductions within 60 days. Document improvements."
              },
              {
                "text": "Yes - less intrusive alternatives exist",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 5(1)(c) → Implement less intrusive approach. Legitimate interest weak when alternatives exist."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate alternatives within 30 days."
              }
            ]
          },
          {
            "qid": "N3",
            "question": "Have you applied data minimization (only what's needed for the purpose)?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain data minimization. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of data minimization. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 5(1)(c) / DPDP s.4 → Formalize data minimization: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 5(1)(c) / DPDP s.4 → IMMEDIATE ACTION: Apply data minimization. Review collection scope.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of data minimization within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "N4",
            "question": "Is the processing proportionate to the achieved benefit?",
            "answers": [
              {
                "text": "Strong - well documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain documentation of proportionality justification. Annual review."
              },
              {
                "text": "Moderate - some documentation",
                "L": 3,
                "I": 3,
                "mitigation": "Strengthen documentation of proportionality justification: capture gaps within 60 days, file in Privacy Office evidence repository."
              },
              {
                "text": "Weak - limited documentation",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 6(1)(f) proportionality test → Build documentation of proportionality justification from scratch within 30 days. Reference AECOM Privacy Standards. Validate with stakeholders."
              },
              {
                "text": "None / cannot demonstrate",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) proportionality test → IMMEDIATE: Cannot defend processing without documentation of proportionality justification. Halt or document urgently. Engage Privacy Office and Legal Counsel."
              }
            ]
          },
          {
            "qid": "N5",
            "question": "Have less intrusive alternatives been considered and documented?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain alternative analysis. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document alternative analysis formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 6(1)(f) necessity requirement → Complete alternative analysis: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) necessity requirement → IMMEDIATE: Document alternative analysis. Without it, the necessity test is incomplete. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of alternative analysis within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      },
      {
        "title": "3. Balancing Test — Does the interest override data subject rights?",
        "questions": [
          {
            "qid": "B1",
            "question": "What is the nature of the personal data (sensitive vs non-sensitive)?",
            "answers": [
              {
                "text": "Non-sensitive only",
                "L": 1,
                "I": 1,
                "mitigation": "Standard balancing test applies. Document outcome."
              },
              {
                "text": "Sensitive incidental",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 9 → Sensitive data requires Art 9(2) basis IN ADDITION TO Art 6. Confirm Art 9 condition. Apply enhanced safeguards."
              },
              {
                "text": "Sensitive central to processing",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 9 → Sensitive data central to processing requires explicit consent OR specific Art 9(2) condition. Legitimate interest alone is insufficient. Reconsider lawful basis."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Confirm data nature within 30 days."
              }
            ]
          },
          {
            "qid": "B2",
            "question": "Would data subjects reasonably expect this processing?",
            "answers": [
              {
                "text": "Yes - clearly expected",
                "L": 1,
                "I": 1,
                "mitigation": "Document the reasonable expectation."
              },
              {
                "text": "Probably yes - typical for context",
                "L": 2,
                "I": 2,
                "mitigation": "Provide clear notice to reinforce expectation."
              },
              {
                "text": "Possibly - some would expect, others not",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 6(1)(f) reasonable expectations → Improve transparency. Provide clearer notice."
              },
              {
                "text": "Unlikely",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) → Where individuals wouldn't reasonably expect processing, legitimate interest is weakened. Increase transparency or change approach."
              },
              {
                "text": "Definitely not expected",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) → Legitimate interest test fails. Cannot proceed without changing basis or providing significant safeguards."
              }
            ]
          },
          {
            "qid": "B3",
            "question": "What is the relationship between the controller and the data subject?",
            "answers": [
              {
                "text": "Existing customer / employee with clear relationship",
                "L": 1,
                "I": 2,
                "mitigation": "Established relationship supports legitimate interest. Document context."
              },
              {
                "text": "Past customer or limited interaction",
                "L": 3,
                "I": 3,
                "mitigation": "Time-limited interest. Reassess as relationship attenuates."
              },
              {
                "text": "Marketing prospect with no prior relationship",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 6(1)(f) Recital 47 → Marketing to prospects has limited legitimate interest basis. PECR/ePrivacy may apply. Consent often preferable."
              },
              {
                "text": "Third party with no relationship",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) → No prior relationship significantly weakens balancing test. Strong safeguards required or change basis."
              }
            ]
          },
          {
            "qid": "B4",
            "question": "What is the potential impact on the data subject if processing goes wrong?",
            "answers": [
              {
                "text": "Negligible - no real impact",
                "L": 1,
                "I": 1,
                "mitigation": "Low impact. Standard controls suffice."
              },
              {
                "text": "Minor - inconvenience",
                "L": 2,
                "I": 2,
                "mitigation": "Apply standard controls."
              },
              {
                "text": "Moderate - some hardship or distress",
                "L": 3,
                "I": 3,
                "mitigation": "Apply enhanced safeguards to mitigate impact. Document."
              },
              {
                "text": "Major - significant harm possible",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 6(1)(f) impact test → Significant harm potential weakens legitimate interest. Apply strong safeguards or reconsider basis."
              },
              {
                "text": "Severe - serious or irreversible harm",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) → Severe harm potential generally precludes reliance on legitimate interest. Reconsider basis. Engage Privacy Office."
              }
            ]
          },
          {
            "qid": "B5",
            "question": "Are there safeguards in place that reduce impact on data subjects?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain data subject safeguards. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of data subject safeguards. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 6(1)(f) — safeguards strengthen the balancing test → Formalize data subject safeguards: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 6(1)(f) — safeguards strengthen the balancing test → IMMEDIATE ACTION: Implement safeguards: encryption, restricted access, retention limits, easy opt-out, transparent notice.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of data subject safeguards within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "B6",
            "question": "Is the data subject able to easily exercise an opt-out / object to the processing?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain opt-out mechanism. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of opt-out mechanism. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 21 / Art 6(1)(f) Recital 70 → Formalize opt-out mechanism: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 21 / Art 6(1)(f) Recital 70 → IMMEDIATE ACTION: Implement easy-to-find, easy-to-use opt-out mechanism. Document and publicize.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of opt-out mechanism within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "B7",
            "question": "Does the processing involve children or vulnerable groups?",
            "answers": [
              {
                "text": "Yes - children under 18",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Recital 38 / DPDP s.9 / Vulnerable group protections → Children's data: Parental/guardian consent required (age threshold varies — 16 EU/UK default, 13 US COPPA, 18 India DPDP s.9). Heightened security. Restricted secondary uses. DPIA mandatory. No marketing or profiling without specific safeguards. Engage Privacy Office and Legal Counsel."
              },
              {
                "text": "Yes - other vulnerable groups",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Recital 38 / DPDP s.9 / Vulnerable group protections → Vulnerable groups (disabled, elderly, refugees, patients): Enhanced safeguards. Plain-language notices. Restricted access. Accessible exercise of rights. DPIA recommended."
              },
              {
                "text": "Power imbalance present (e.g., employees)",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Recital 38 / DPDP s.9 / Vulnerable group protections → Power imbalance reduces validity of consent. Prefer non-consent lawful basis (legitimate interest with LIA, contract, legal obligation). Provide clear notice and easy opt-out where feasible. Document basis in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain awareness — reassess if process scope changes to include these groups."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data subject demographics within 30 days. Document findings and update ROPA."
              }
            ]
          }
        ]
      }
    ]
  },
  "TIA": {
    "key": "TIA",
    "name": "Transfer Impact Assessment",
    "subtitle": "Schrems II / SCC framework",
    "sections": [
      {
        "title": "A. Transfer Description & Scope",
        "questions": [
          {
            "qid": "A1",
            "question": "What is the volume of personal data transferred?",
            "answers": [
              {
                "text": "< 100 individuals",
                "L": 1,
                "I": 2,
                "mitigation": "Low-volume processing. Maintain baseline controls. Document in ROPA. Annual review."
              },
              {
                "text": "100 - 1,000 individuals",
                "L": 2,
                "I": 2,
                "mitigation": "Moderate volume. Apply standard controls per AECOM Privacy Standards. Document in ROPA."
              },
              {
                "text": "1,000 - 10,000 individuals",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Chapter V / Schrems II / DPDP s.16 — volume drives TIA depth → Higher-volume processing. Apply enhanced access controls and monitoring. Confirm DPA coverage for any processors. DPIA recommended if any other DPIA trigger present."
              },
              {
                "text": "10,000 - 100,000 individuals",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Chapter V / Schrems II / DPDP s.16 — volume drives TIA depth → Large-scale processing. Apply enhanced controls: encryption, access logs, retention automation. DPIA mandatory if any sensitive data or special category involved. Annual independent review."
              },
              {
                "text": "> 100,000 individuals",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V / Schrems II / DPDP s.16 — volume drives TIA depth → Very-large-scale processing. DPIA mandatory regardless of data sensitivity. Annual independent audit. Engage Privacy Office. May trigger Significant Data Fiduciary status under DPDP. Consider CPPA Cybersecurity Audit requirements (CCPA/CPRA 2026)."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Determine volume within 30 days. Document in ROPA. Update assessment."
              }
            ]
          },
          {
            "qid": "A2",
            "question": "Does the transfer include sensitive / special category data?",
            "answers": [
              {
                "text": "Yes - large scale (>1000 records)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 9 + Chapter V / DPDP s.9 + s.16 / PIPL sensitive PI → Large-scale sensitive data via cross-border transfer processing: Explicit consent OR special-category lawful basis required. Restricted access (need-to-know). Defined retention with automated deletion. DPIA mandatory (use DPIA template). Executed vendor DPA per AECOM Data Protection Rider. Engage Privacy Office and Legal Counsel before continuing or expanding."
              },
              {
                "text": "Yes - limited scope (<1000 records)",
                "L": 3,
                "I": 4,
                "mitigation": "GDPR Art 9 + Chapter V / DPDP s.9 + s.16 / PIPL sensitive PI → Limited sensitive data via cross-border transfer processing: Document lawful basis. Apply data minimization. Restricted access. Annual review. Update AECOM Privacy Notice (L1-007-PL5) if not covered. DPIA recommended."
              },
              {
                "text": "Incidental / not intentional",
                "L": 2,
                "I": 4,
                "mitigation": "GDPR Art 9 + Chapter V / DPDP s.9 + s.16 / PIPL sensitive PI → Incidental sensitive data via cross-border transfer capture: Implement filtering or screening at intake. Train personnel. Document remediation."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain non-collection posture. Review during annual ROPA refresh or if process scope expands."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data flows within 30 days to confirm presence/absence of sensitive data via cross-border transfer. Document findings and update ROPA. Escalate to Privacy Office if uncertain."
              }
            ]
          },
          {
            "qid": "A3",
            "question": "Does the transfer include children's data?",
            "answers": [
              {
                "text": "Yes - children under 18",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Art 8 + Chapter V / DPDP s.9 + s.16 — children's data via transfer → Children's data: Parental/guardian consent required (age threshold varies — 16 EU/UK default, 13 US COPPA, 18 India DPDP s.9). Heightened security. Restricted secondary uses. DPIA mandatory. No marketing or profiling without specific safeguards. Engage Privacy Office and Legal Counsel."
              },
              {
                "text": "Yes - other vulnerable groups",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Art 8 + Chapter V / DPDP s.9 + s.16 — children's data via transfer → Vulnerable groups (disabled, elderly, refugees, patients): Enhanced safeguards. Plain-language notices. Restricted access. Accessible exercise of rights. DPIA recommended."
              },
              {
                "text": "Power imbalance present (e.g., employees)",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Art 8 + Chapter V / DPDP s.9 + s.16 — children's data via transfer → Power imbalance reduces validity of consent. Prefer non-consent lawful basis (legitimate interest with LIA, contract, legal obligation). Provide clear notice and easy opt-out where feasible. Document basis in ROPA."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain awareness — reassess if process scope changes to include these groups."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate data subject demographics within 30 days. Document findings and update ROPA."
              }
            ]
          },
          {
            "qid": "A4",
            "question": "Is the transfer one-off or systematic / ongoing?",
            "answers": [
              {
                "text": "One-off / occasional",
                "L": 2,
                "I": 2,
                "mitigation": "Document the specific basis (derogation Art 49 may apply if narrow scope). Maintain TIA evidence."
              },
              {
                "text": "Periodic (e.g., monthly batch)",
                "L": 3,
                "I": 3,
                "mitigation": "Standard TIA required. Document periodicity and confirm continued necessity."
              },
              {
                "text": "Systematic / continuous (live data flow)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V → Systematic transfers require robust SCCs/BCRs/adequacy + supplementary measures. Annual TIA refresh. Strong governance."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Determine transfer pattern within 30 days."
              }
            ]
          },
          {
            "qid": "A5",
            "question": "Are there onward transfers from the importer to additional jurisdictions?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V / SCCs onward transfer clauses → DPIA REQUIRED. Onward transfers from importer engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Chapter V / SCCs onward transfer clauses → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          }
        ]
      },
      {
        "title": "B. Destination Country Assessment",
        "questions": [
          {
            "qid": "B1",
            "question": "What is the privacy law regime of the destination country?",
            "answers": [
              {
                "text": "Adequacy country (EU/UK/Swiss/etc adequacy list)",
                "L": 1,
                "I": 1,
                "mitigation": "Adequacy in place — confirm decision still valid. Monitor for status changes. Document in ROPA."
              },
              {
                "text": "Country with strong privacy law (GDPR-equivalent)",
                "L": 2,
                "I": 2,
                "mitigation": "Document equivalence assessment. Verify SCCs or equivalent mechanism in place. Annual review."
              },
              {
                "text": "Country with developing privacy framework",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Chapter V / Schrems II / DPDP s.16 / PIPL Chapter III → Conduct TIA. Apply supplementary technical and organizational measures (encryption, pseudonymization). Document in ROPA."
              },
              {
                "text": "Country with weak/no privacy law",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Chapter V / Schrems II / DPDP s.16 / PIPL Chapter III → Robust TIA required. Apply strong technical safeguards (encryption with key held in source country where feasible). Restricted access. Confirm SCCs or BCRs. Engage Privacy Office and Legal."
              },
              {
                "text": "Country flagged for government surveillance concerns",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V / Schrems II / DPDP s.16 / PIPL Chapter III → Highest scrutiny. Conduct full TIA per Schrems II framework. Apply maximum supplementary measures. Consider whether transfer can be avoided. Engage Privacy Office, Legal Counsel, and outside counsel."
              },
              {
                "text": "Country on restricted list (e.g., DPDP restricted)",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V / Schrems II / DPDP s.16 / PIPL Chapter III → Restricted-country transfer may be prohibited or require specific authorization. Confirm latest restricted-country list. Halt transfer pending authorization. Engage Legal Counsel."
              }
            ]
          },
          {
            "qid": "B2",
            "question": "Does the destination country have a published adequacy decision (e.g., EU/UK adequacy list)?",
            "answers": [
              {
                "text": "Yes - current adequacy decision",
                "L": 1,
                "I": 1,
                "mitigation": "Confirm adequacy currency. Monitor for status changes. Document in ROPA."
              },
              {
                "text": "Partial - adequacy for specific sectors only",
                "L": 2,
                "I": 2,
                "mitigation": "Confirm adequacy covers your specific data category and use case. May need SCCs for out-of-scope items."
              },
              {
                "text": "No - adequacy decision pending",
                "L": 3,
                "I": 3,
                "mitigation": "Use SCCs or BCRs until adequacy granted. Monitor decision."
              },
              {
                "text": "No - no adequacy mechanism",
                "L": 5,
                "I": 5,
                "mitigation": "Schrems II → No adequacy. Implement SCCs + supplementary measures. Complete robust TIA."
              }
            ]
          },
          {
            "qid": "B3",
            "question": "Do the destination country's government surveillance / national security laws permit bulk access to personal data?",
            "answers": [
              {
                "text": "No - judicial oversight and proportionality required",
                "L": 1,
                "I": 1,
                "mitigation": "Surveillance regime aligned with EU essential equivalence. Document in TIA."
              },
              {
                "text": "Limited - narrow circumstances with oversight",
                "L": 2,
                "I": 2,
                "mitigation": "Document specific circumstances. Apply standard supplementary measures."
              },
              {
                "text": "Yes - broad access permitted",
                "L": 5,
                "I": 5,
                "mitigation": "Schrems II → Bulk government access fundamentally undermines transfer. Strong supplementary measures (encryption with key in source country) required, or transfer should not proceed. Engage Privacy Office, Legal, Outside Counsel."
              },
              {
                "text": "Unknown",
                "L": 5,
                "I": 5,
                "mitigation": "Determine surveillance regime within 30 days. Engage Outside Counsel for jurisdiction-specific analysis."
              }
            ]
          },
          {
            "qid": "B4",
            "question": "Is judicial redress available to non-resident data subjects in the destination country?",
            "answers": [
              {
                "text": "Yes - effective judicial remedy available",
                "L": 1,
                "I": 1,
                "mitigation": "Document available remedy. Reference in TIA."
              },
              {
                "text": "Partial - limited remedies",
                "L": 3,
                "I": 3,
                "mitigation": "Document limitations. Apply contractual remedies to supplement."
              },
              {
                "text": "No - no effective remedy for non-residents",
                "L": 5,
                "I": 5,
                "mitigation": "Schrems II → Lack of judicial redress is a fundamental issue. Apply strong supplementary measures or do not proceed."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Determine available remedies within 30 days."
              }
            ]
          },
          {
            "qid": "B5",
            "question": "Is the destination country on a restricted list (e.g., DPDP restricted countries, PIPL outbound restrictions)?",
            "answers": [
              {
                "text": "Yes",
                "L": 5,
                "I": 5,
                "mitigation": "DPDP s.16 / PIPL Ch III restricted-country list → DPIA REQUIRED. Restricted destination country engages mandatory DPIA obligations. Complete the AECOM DPIA template before proceeding (or document why deferred). Engage Privacy Office. Consult outside counsel if cross-border."
              },
              {
                "text": "Likely / Probable",
                "L": 4,
                "I": 4,
                "mitigation": "DPDP s.16 / PIPL Ch III restricted-country list → DPIA likely required. Conduct preliminary risk screening with Privacy Office within 30 days. Begin DPIA template if confirmed."
              },
              {
                "text": "No",
                "L": 1,
                "I": 1,
                "mitigation": "DPIA not triggered for this criterion. Reassess if process scope changes."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate within 30 days to confirm whether this DPIA trigger applies. Engage Privacy Office for joint review."
              }
            ]
          }
        ]
      },
      {
        "title": "C. Transfer Mechanism",
        "questions": [
          {
            "qid": "C1",
            "question": "What transfer mechanism is in place?",
            "answers": [
              {
                "text": "Adequacy decision in place",
                "L": 1,
                "I": 1,
                "mitigation": "Confirm adequacy decision still valid (regularly reviewed). Document in ROPA and TIA."
              },
              {
                "text": "Standard Contractual Clauses with supplementary measures",
                "L": 2,
                "I": 2,
                "mitigation": "Maintain SCC + supplementary measures evidence. Annual TIA refresh. Reference AECOM Data Protection Rider."
              },
              {
                "text": "Standard Contractual Clauses (basic)",
                "L": 3,
                "I": 3,
                "mitigation": "GDPR Chapter V / UK GDPR / DPDP s.16 / PIPL Chapter III / LGPD Art 33 → Post-Schrems II, basic SCCs may be insufficient. Conduct TIA. Add supplementary technical/organizational/contractual measures. Document in TIA."
              },
              {
                "text": "Binding Corporate Rules",
                "L": 2,
                "I": 2,
                "mitigation": "BCRs in place — confirm scope covers this transfer. Maintain BCR documentation per AECOM Privacy Office records."
              },
              {
                "text": "Approved certification / code of conduct",
                "L": 2,
                "I": 2,
                "mitigation": "Certification active — maintain compliance with certifying body requirements. Document in ROPA."
              },
              {
                "text": "Derogation (consent / contract necessity)",
                "L": 4,
                "I": 4,
                "mitigation": "GDPR Chapter V / UK GDPR / DPDP s.16 / PIPL Chapter III / LGPD Art 33 → Derogations are exceptional — not for systematic or bulk transfers. Document specific justification. Engage Privacy Office and Legal Counsel."
              },
              {
                "text": "No mechanism in place",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V / UK GDPR / DPDP s.16 / PIPL Chapter III / LGPD Art 33 → IMMEDIATE: Unlawful transfer. Halt transfer OR implement valid mechanism within 7 days. Engage Privacy Office and outside counsel. Escalate."
              },
              {
                "text": "Unknown",
                "L": 5,
                "I": 5,
                "mitigation": "GDPR Chapter V / UK GDPR / DPDP s.16 / PIPL Chapter III / LGPD Art 33 → Determine transfer mechanism within 7 days. If none, treat as 'No mechanism in place'. Escalate to Privacy Office."
              }
            ]
          },
          {
            "qid": "C2",
            "question": "If using SCCs, are they the latest version (e.g., EU 2021 SCCs, UK IDTA)?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain SCC version currency. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document SCC version currency formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "Commission Implementing Decision (EU) 2021/914 / UK IDTA 2022 → Complete SCC version currency: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "Commission Implementing Decision (EU) 2021/914 / UK IDTA 2022 → IMMEDIATE: Migrate to current SCCs (EU 2021, UK IDTA/Addendum). Old SCCs are no longer valid for new transfers. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of SCC version currency within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "C3",
            "question": "If using SCCs, is the appropriate module selected (controller-to-controller / controller-to-processor / etc.)?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain SCC module selection. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document SCC module selection formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "EU 2021 SCCs Decision (EU) 2021/914 → Complete SCC module selection: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "EU 2021 SCCs Decision (EU) 2021/914 → IMMEDIATE: Select appropriate module (1 C-C, 2 C-P, 3 P-P, 4 P-C). Update if processing changes role. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of SCC module selection within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "C4",
            "question": "For China PIPL: is the CAC security assessment, standard contract, or certification in place?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain PIPL cross-border mechanism. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document PIPL cross-border mechanism formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "PIPL Chapter III / CAC Provisions → Complete PIPL cross-border mechanism: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "PIPL Chapter III / CAC Provisions → IMMEDIATE: Implement PIPL-compliant mechanism: CAC security assessment (for SDF/large-volume), CAC standard contract (smaller scale), or certification. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of PIPL cross-border mechanism within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          }
        ]
      },
      {
        "title": "D. Supplementary Measures",
        "questions": [
          {
            "qid": "D1",
            "question": "Are technical measures in place to address destination-country risk (encryption, pseudonymization, split processing)?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain technical supplementary measures. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of technical supplementary measures. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "Schrems II / EDPB Recommendations 01/2020 → Formalize technical supplementary measures: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "Schrems II / EDPB Recommendations 01/2020 → IMMEDIATE ACTION: Implement technical supplementary measures: encryption with key in source country, pseudonymization, split processing, secure enclaves.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of technical supplementary measures within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D2",
            "question": "Are organizational measures in place (transparency, restricted access, internal policies)?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain organizational supplementary measures. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of organizational supplementary measures. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "EDPB Recommendations 01/2020 → Formalize organizational supplementary measures: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "EDPB Recommendations 01/2020 → IMMEDIATE ACTION: Implement organizational measures: transparency policies, restricted access lists, internal procedures, training.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of organizational supplementary measures within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D3",
            "question": "Are contractual measures in place (additional warranties, audit rights, disclosure transparency)?",
            "answers": [
              {
                "text": "Yes - documented and tested",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain contractual supplementary measures. Annual review and testing per AECOM Privacy Office cadence."
              },
              {
                "text": "Yes - documented",
                "L": 2,
                "I": 2,
                "mitigation": "Schedule periodic testing of contractual supplementary measures. Document outcomes in evidence repository."
              },
              {
                "text": "Partial / informal",
                "L": 3,
                "I": 3,
                "mitigation": "Schrems II / EDPB Recommendations 01/2020 → Formalize contractual supplementary measures: document the procedure, assign accountability, set review cadence per AECOM Privacy Standards. Engage Privacy Office for review."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "Schrems II / EDPB Recommendations 01/2020 → IMMEDIATE ACTION: Implement contractual supplementary measures via DPA: government access transparency, challenge obligations, additional audit rights.. Escalate to AECOM Privacy Office. Document in ROPA and risk register. Track remediation to closure."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of contractual supplementary measures within 30 days. Document findings, update ROPA, and confirm with system/process owner."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D4",
            "question": "Is the importer required to notify the exporter of any government access requests?",
            "answers": [
              {
                "text": "Yes - documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain government access notification. Annual review."
              },
              {
                "text": "Yes - undocumented",
                "L": 3,
                "I": 3,
                "mitigation": "Document government access notification formally within 30 days. Reference applicable AECOM policy or create new procedure. File evidence with Privacy Office."
              },
              {
                "text": "Partial",
                "L": 3,
                "I": 4,
                "mitigation": "Schrems II / EDPB Recommendations 01/2020 / EU 2021 SCCs Module Clauses → Complete government access notification: address gaps within 60 days. Document scope, owners, and review cadence."
              },
              {
                "text": "No",
                "L": 5,
                "I": 5,
                "mitigation": "Schrems II / EDPB Recommendations 01/2020 / EU 2021 SCCs Module Clauses → IMMEDIATE: Require importer to notify exporter of government access requests (where lawfully permitted). Document in DPA. Escalate to Privacy Office. Track remediation to closure with documented evidence."
              },
              {
                "text": "Unknown",
                "L": 4,
                "I": 4,
                "mitigation": "Investigate current state of government access notification within 30 days. Document findings and escalate if material gap identified."
              },
              {
                "text": "Not applicable",
                "L": 0,
                "I": 0,
                "mitigation": ""
              }
            ]
          },
          {
            "qid": "D5",
            "question": "Does the importer have demonstrated experience challenging unlawful government requests?",
            "answers": [
              {
                "text": "Strong - well documented",
                "L": 1,
                "I": 1,
                "mitigation": "Maintain documentation of importer's challenge experience. Annual review."
              },
              {
                "text": "Moderate - some documentation",
                "L": 3,
                "I": 3,
                "mitigation": "Strengthen documentation of importer's challenge experience: capture gaps within 60 days, file in Privacy Office evidence repository."
              },
              {
                "text": "Weak - limited documentation",
                "L": 4,
                "I": 4,
                "mitigation": "Schrems II / EDPB — importer track record on government access challenges → Build documentation of importer's challenge experience from scratch within 30 days. Reference AECOM Privacy Standards. Validate with stakeholders."
              },
              {
                "text": "None / cannot demonstrate",
                "L": 5,
                "I": 5,
                "mitigation": "Schrems II / EDPB — importer track record on government access challenges → IMMEDIATE: Cannot defend processing without documentation of importer's challenge experience. Halt or document urgently. Engage Privacy Office and Legal Counsel."
              }
            ]
          }
        ]
      },
      {
        "title": "E. Final Disposition",
        "questions": [
          {
            "qid": "E1",
            "question": "After supplementary measures, is the transfer assessed as compliant with applicable transfer rules?",
            "answers": [
              {
                "text": "Yes - fully compliant",
                "L": 1,
                "I": 1,
                "mitigation": "Document compliance assessment. Annual TIA refresh. Maintain evidence."
              },
              {
                "text": "Conditional - compliant with stated measures",
                "L": 3,
                "I": 3,
                "mitigation": "Document conditions and measures required. Verify implementation within 30 days. Track ongoing."
              },
              {
                "text": "No - additional measures required",
                "L": 4,
                "I": 4,
                "mitigation": "Identify additional measures within 30 days. Re-run TIA. Engage Privacy Office."
              },
              {
                "text": "No - transfer should not proceed",
                "L": 5,
                "I": 5,
                "mitigation": "IMMEDIATE: Halt transfer. Identify alternative (data residency in source country, anonymization, alternative vendor). Engage Privacy Office, Legal Counsel, Outside Counsel."
              }
            ]
          }
        ]
      }
    ]
  }
};
