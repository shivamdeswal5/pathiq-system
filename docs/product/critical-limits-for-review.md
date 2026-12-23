# Critical limits and children's ranges: for a pathologist to review

Part 1: critical limits for adults. Part 2: normal ranges and critical limits for children.

# Part 1: critical limits for adults

**Not approved. Nothing in this list has been put into LabOS.** Prepared by an AI from published documents on 2026-12-23. A pathologist must
fill in the last column before a real lab relies on critical alerts.

A result at or beyond a critical limit sends a pop-up to the lab's owner, pathologists and technicians. Limits are for **adults** and are
used from 18 years. A child's result is not checked and sends no alert until limits for children are confirmed.

## Sources

- **RCPath:** Royal College of Pathologists (UK), G158 version 2, May 2026,
  <https://www.rcpath.org/asset/BB86B370-1545-4C5A-B5826A2C431934F5/>. Its limits are for rapid communication, and it asks labs to agree local ones.
- **Houston:** Houston Methodist (US), <https://www.houstonmethodist.org/critical-values/>, read 2026-12-23.
- **Iowa:** University of Iowa (US), <https://www.healthcare.uiowa.edu/path_handbook/Appendix/Common/UN_CRIT_LAB_VAL.html>, read 2026-12-23.

No Indian list with numbers was found. RCPath values marked * were converted from mmol/L, µmol/L or g/L. "–" means not listed.

## Tests without any limit today

| Test (unit in LabOS) | RCPath | Houston | Iowa | Suggested low / high | Pathologist's decision |
|---|---|---|---|---|---|
| Potassium (mmol/L) | 2.5 / 6.5 | 3.0 / 6.0 | 2.8 / 6.2 | 2.5 / 6.5 | |
| Sodium (mmol/L) | 120 / 160 | 120 / 160 | 120 / 160 | 120 / 160 | |
| Total calcium (mg/dL) | 6.0 / 14.0* (adjusted) | 6.5 / 13.0 | 6.0 / 13.0 | 6.0 / 13.0 | |
| Phosphorus (mg/dL) | 0.9* / – | 0.9 / 9.0 | 1.0 / – (significant, not critical) | 0.9 / none | |
| Chloride (mmol/L) | – | 75 / 121 | – | none | |
| Blood urea (mg/dL) | – / 180* | – | – | none / 180 | |
| BUN (mg/dL) | – / 84* | – | – | none / 84 | |

Potassium: a haemolysed or old sample reads falsely high, so the sample should be checked first.

## Tests that already have a limit

| Test (unit in LabOS) | In LabOS now | RCPath | Houston | Iowa | Question | Pathologist's decision |
|---|---|---|---|---|---|---|
| Haemoglobin (g/dL) | 7 / 20 | 5* or 7* by type of anaemia / 19* | 7 / – | 6 (outpatients 7) / 22 | Looks in line | |
| White cells (/cumm) | 2,000 / 30,000 | gives neutrophils and lymphocytes only | 1,000 / 40,000 | 1,000 / 50,000 | Alerts earlier than the others: intended? | |
| Platelets (lakh/cumm) | 0.5 / 10 | 0.3 / 10 | 0.2 / 8 | 0.1 / 10 | The low limit alerts much earlier. Dengue may be a reason to keep it | |
| INR | – / 4.5 | – / 5.0 (on warfarin) | – / 5.0 | – / 4.0 | Between the sources | |
| Creatinine (mg/dL) | – / 4.0 | – / 4.0* | – | – | In line | |
| Fasting glucose (mg/dL) | 50 / 400 | 45 / 450* | 50 / 400 | 50 / 450 | In line | |
| Post-meal glucose (mg/dL) | – / 400 | 45 / 450* | 50 / 400 | 50 / 450 | **No low limit.** Add 50? | |
| HbA1c (%) | – / 12 | – | – | – | In none of the three. Remove? | |
| TSH (µIU/mL) | 0.05 / 20 | – | – | – | In none of the three. Remove? | |
| Vitamin D (ng/mL) | 10 / – | – | – | – | In none of the three. Remove? | |

Too many alerts teach staff to ignore them, so a limit that needs no action the same day should be removed.

## Also to decide

1. Limits for children and newborns: part 2.
2. Amylase and lipase: RCPath uses 5 times the upper end of the normal range.
3. Who must phone the doctor after an alert, how fast, and where that is written down.

Approved by (name, registration number, date): ______________________

---

# Part 2: children (under 18 years)

**Not approved. Nothing in this part has been put into LabOS.** Until it is, number results of children show "Not checked" and send no alert.
Every number was copied from the documents below on 2026-12-23; unit conversions were calculated by a script. An empty decision means "do not use".

## Read this first

- **These are ranges of one British hospital group, not of Indian children.** No Indian study with all these tests by age was found. ICMR has said
  that the ranges used in India do not come from the Indian population, least of all from children, and is funding a study (sources below).
- **They depend on the machine and method,** above all ALP, AST, lipase, TSH and creatinine. The leaflet of the lab's own reagent kit comes first when it has
  children's ranges. If a lab uses another method, its range must be changed in the test editor.
- Newborns: a printed age such as "2 weeks" is one point in time. The pathologist decides where one range ends and the next begins.
- LabOS counts age in days, months or years: enter 2 weeks as 14 days and 4 weeks as 28 days.
- In LabOS "to" is not included: a printed "1 – 9 years" is entered as from 1 to 10 years.
- The source counts 16 or 17 years as adult for some tests. Its adult values are shown up to 18 years here, because LabOS's adult ranges start at 18.

## Sources for children

- **North Bristol blood counts:** North Bristol NHS Trust (UK), HA/WE/003 version 4, "Children's Reference Ranges for FBC",
  <https://www.nbt.nhs.uk/sites/default/files/Childrens%20FBC%20Reference%20Ranges.pdf> (file dated June 2020).
- **North Bristol biochemistry:** same trust, BS/CB/DCB/GEN/7 version 14, "Age-related reference ranges",
  <https://www.nbt.nhs.uk/sites/default/files/document/Age%20Related%20Reference%20Ranges_4.pdf> (file dated May 2026). An older version 3 is also online and
  differs for AST, TSH and triglycerides: do not use it.
- **Nationwide:** Nationwide Children's Hospital (US), "Critical Values",
  <https://www.nationwidechildrens.org/-/media/nch/specialties/laboratory-services/live-sitecore-lab-services-documents/critical-laboratory-values.pdf> (file dated November 2026).
- **Houston** and **Iowa:** as in part 1.
- **ICMR** call for the Indian study (seen only as a search summary, not read in full):
  <https://www.icmr.gov.in/icmrobject/uploads/Call/1761797370_expressionofinteresteoiicmrstaskforceonestablishmentofreferenceintervalsinindianpopulationteriipphaseii.pdf>

## Blood count: normal ranges (North Bristol)

| Group, as printed | Haemoglobin (g/dL) | RBC (million/cumm) | PCV (%) | White cells (/cumm) | Platelets (lakh/cumm) | Pathologist's decision |
|---|---|---|---|---|---|---|
| Both, birth | 14.0 – 24.0 | 3.7 – 6.5 | 47 – 75 | 10,000 – 26,000 | 1.5 – 4.0 | |
| Both, 2 weeks | 13.4 – 19.8 | 3.9 – 5.9 | 41 – 65 | 6,000 – 21,000 | 1.5 – 4.0 | |
| Both, 4 weeks | 13.4 – 19.8 | 3.2 – 5.9 | 41 – 65 | 6,000 – 21,000 | 1.5 – 4.0 | |
| Both, 2–6 months | 9.4 – 13.0 | 3.1 – 4.3 | 28 – 42 | 5,000 – 15,000 | 1.5 – 4.0 | |
| Both, 6 months – 1 year | 11.1 – 14.1 | 4.1 – 5.3 | 33 – 41 | 6,000 – 17,500 | 1.5 – 4.0 | |
| Both, 1–6 years | 11.5 – 14.0 | 3.9 – 5.3 | 34 – 40 | 5,000 – 17,000 | 1.5 – 4.0 | |
| Both, 6–12 years | 11.5 – 15.5 | 4.0 – 5.2 | 35 – 40 | 4,500 – 14,500 | 1.5 – 4.0 | |
| Female, 12–18 years | 12.0 – 16.0 | 4.1 – 5.1 | 36 – 46 | 4,500 – 13,000 | 1.5 – 4.0 | |
| Male, 12–18 years | 13.0 – 17.0 | 4.5 – 5.3 | 37 – 49 | 4,500 – 13,000 | 1.5 – 4.0 | |

| Age (years) | MCV (fL) | MCH (pg) | MCHC (g/dL) | Pathologist's decision |
|---|---|---|---|---|
| 1 | 72 – 84 | 25 – 29 | 32.0 – 36.0 | |
| 2 | 71 – 83 | 23.1 – 28.2 | 32.0 – 35.9 | |
| 3 | 74 – 87 | 24.8 – 28.9 | 31.3 – 35.2 | |
| 4 | 71 – 85 | 23.4 – 29.1 | 31.9 – 35.6 | |
| 5 | 73 – 87 | 24 – 30 | 32.0 – 34.8 | |
| 6 | 74 – 91 | 24.5 – 29.6 | 32.3 – 36.0 | |
| 7 | 73 – 87 | 23.6 – 31 | 31.9 – 36.9 | |
| 8 | 78 – 97 | 26 – 29.4 | 32.7 – 35.8 | |
| 9 | 73 – 89 | 25.3 – 29.8 | 32.3 – 36.1 | |
| 10 | 76 – 88 | 24.9 – 30.2 | 31.7 – 35.5 | |
| 11 | 77 – 95 | 25 – 33 | 31.0 – 37.0 | |

The indices are printed only for 1 to 11 years. White cell types are printed as absolute counts, but LabOS reports percentages, so they are not listed here.

## Biochemistry: normal ranges (North Bristol)

**Creatinine (mg/dL; printed in µmol/L)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 2 weeks | 27 – 77 | 0.31 – 0.87 | |
| Both | 2 weeks | 1 year | 14 – 34 | 0.16 – 0.38 | |
| Both | 1 year | 3 years | 15 – 31 | 0.17 – 0.35 | |
| Both | 3 years | 5 years | 23 – 37 | 0.26 – 0.42 | |
| Both | 5 years | 7 years | 25 – 42 | 0.28 – 0.48 | |
| Both | 7 years | 9 years | 30 – 47 | 0.34 – 0.53 | |
| Both | 9 years | 11 years | 29 – 56 | 0.33 – 0.63 | |
| Both | 11 years | 12 years | 36 – 64 | 0.41 – 0.72 | |
| Both | 12 years | 13 years | 36 – 67 | 0.41 – 0.76 | |
| Male | 13 years | 14 years | 38 – 76 | 0.43 – 0.86 | |
| Male | 14 years | 15 years | 40 – 83 | 0.45 – 0.94 | |
| Male | 15 years | 16 years | 47 – 98 | 0.53 – 1.11 | |
| Male | 16 years | 17 years | 54 – 99 | 0.61 – 1.12 | |
| Male | 17 years | 18 years | 59 – 104 | 0.67 – 1.18 | |
| Female | 13 years | 14 years | 38 – 74 | 0.43 – 0.84 | |
| Female | 14 years | 15 years | 43 – 75 | 0.49 – 0.85 | |
| Female | 15 years | 16 years | 44 – 79 | 0.50 – 0.89 | |
| Female | 16 years | 17 years | 48 – 81 | 0.54 – 0.92 | |
| Female | 17 years | 18 years | 45 – 84 | 0.51 – 0.95 | |

**Potassium (mmol/L)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 4 weeks | 3.4 – 6.0 | 3.4 – 6.0 | |
| Both | 4 weeks | 1 year | 3.5 – 5.7 | 3.5 – 5.7 | |
| Both | 1 year | 18 years | 3.5 – 5.3 | 3.5 – 5.3 | |

**Blood urea (mg/dL; printed in mmol/L)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 28 days | 0.8 – 5.5 | 5 – 33 | |
| Both | 28 days | 1 year | 1.0 – 5.5 | 6 – 33 | |
| Both | 1 year | 16 years | 2.5 – 6.5 | 15 – 39 | |
| Both | 16 years | 18 years | 2.5 – 7.8 | 15 – 47 | |

**BUN (mg/dL; the same urea values)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 28 days | 0.8 – 5.5 | 2 – 15 | |
| Both | 28 days | 1 year | 1.0 – 5.5 | 3 – 15 | |
| Both | 1 year | 16 years | 2.5 – 6.5 | 7 – 18 | |
| Both | 16 years | 18 years | 2.5 – 7.8 | 7 – 22 | |

**Uric acid (mg/dL; printed in µmol/L)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 8 years | 60 – 240 | 1.0 – 4.0 | |
| Male | 8 years | 11 years | 70 – 350 | 1.2 – 5.9 | |
| Male | 11 years | 16 years | 120 – 460 | 2.0 – 7.7 | |
| Male | 16 years | 18 years | 200 – 430 | 3.4 – 7.2 | |
| Female | 8 years | 11 years | 130 – 370 | 2.2 – 6.2 | |
| Female | 11 years | 16 years | 150 – 390 | 2.5 – 6.6 | |
| Female | 16 years | 18 years | 190 – 360 | 3.2 – 6.1 | |

**Alkaline phosphatase (U/L)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 14 days | 90 – 273 | 90 – 273 | |
| Both | 14 days | 1 year | 134 – 518 | 134 – 518 | |
| Both | 1 year | 10 years | 156 – 369 | 156 – 369 | |
| Both | 10 years | 13 years | 141 – 460 | 141 – 460 | |
| Male | 13 years | 15 years | 127 – 517 | 127 – 517 | |
| Male | 15 years | 17 years | 89 – 365 | 89 – 365 | |
| Male | 17 years | 18 years | 59 – 164 | 59 – 164 | |
| Female | 13 years | 15 years | 62 – 280 | 62 – 280 | |
| Female | 15 years | 17 years | 54 – 130 | 54 – 130 | |
| Female | 17 years | 18 years | 48 – 130 | 48 – 130 | |

**AST (U/L)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 15 days | 0 – 150 | 0 – 150 | |
| Both | 15 days | 1 year | 0 – 60 | 0 – 60 | |
| Both | 1 year | 8 years | 0 – 40 | 0 – 40 | |

The source gives nothing between 8 years and adult.

**Total calcium (mg/dL; printed in mmol/L as **adjusted** calcium)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 4 weeks | 2.0 – 2.7 | 8.0 – 10.8 | |
| Both | 4 weeks | 16 years | 2.2 – 2.7 | 8.8 – 10.8 | |
| Both | 16 years | 18 years | 2.2 – 2.6 | 8.8 – 10.4 | |

**Phosphorus (mg/dL; printed in mmol/L)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 1 month | 1.3 – 2.6 | 4.0 – 8.1 | |
| Both | 1 month | 1 year | 1.3 – 2.4 | 4.0 – 7.4 | |
| Both | 1 year | 16 years | 0.9 – 1.8 | 2.8 – 5.6 | |
| Both | 16 years | 18 years | 0.8 – 1.5 | 2.5 – 4.6 | |

**Triglycerides (mg/dL; printed in mmol/L)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 15 days | 1 – 3.1 | 89 – 275 | |
| Both | 15 days | 1 year | 0.6 – 3.1 | 53 – 275 | |
| Both | 1 year | 14 years | 0.5 – 2.4 | 44 – 213 | |
| Both | 14 years | 18 years | 0.5 – 1.7 | 44 – 151 | |

**Lipase (U/L)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 10 years | 0 – 30 | 0 – 30 | |
| Both | 10 years | 18 years | 0 – 40 | 0 – 40 | |

**TSH (µIU/mL)**

| Sex | From | To (not included) | As printed | In LabOS's unit | Pathologist's decision |
|---|---|---|---|---|---|
| Both | birth | 15 days | 0.79 – 5.9 | 0.79 – 5.90 | |
| Both | 15 days | 18 years | 0.38 – 5.33 | 0.38 – 5.33 | |

## Critical limits for children

| Test (unit in LabOS) | Nationwide Children's | Iowa | Houston | Pathologist's decision |
|---|---|---|---|---|
| Glucose (mg/dL) | 0–2 days: < 40 / > 300; from 3 days: < 50 / > 350 | to 1 month: 50 / 300; older: 50 / 450 | newborn: ≤ 30 / ≥ 250 | |
| Potassium (mmol/L) | under 1 year: < 3.0 / > 7.0; older: < 3.0 / > 6.0 | 0–15 years: 3.0 / 6.5 | no age given: ≤ 3.0 / ≥ 6.0 | |
| Sodium (mmol/L) | < 124 / > 154 | no age given: 120 / 160; newborn special care: 130 / 155 | no age given: ≤ 120 / ≥ 160 | |
| Total bilirubin (mg/dL) | 0–5 days: ≥ 15; 6–13 days: ≥ 12; from 14 days: ≥ 5 | first 24 hours: 10; 1–30 days: 13 | newborn: ≥ 12 | |
| Haemoglobin (g/dL) | ≤ 7 / > 22.5 | newborn special care: 8 / 22 | no age given: ≤ 7 | |
| White cells (/cumm), outpatients | to 1 month: ≤ 2,000 / ≥ 40,000; older: ≤ 2,000 / ≥ 20,000 | no age given: 1,000 / 50,000 | no age given: ≤ 1,000 / ≥ 40,000 | |
| Platelets (lakh/cumm), outpatients | ≤ 0.5 / ≥ 8 (printed as "50 / 800 cells/µL", surely thousands) | no age given: 0.1 / 10 | no age given: ≤ 0.2 / ≥ 8 | |
| INR | > 3.0 | not clear in the document | no age given: ≥ 5.0 | |

**Newborn jaundice cannot be judged by one limit.** Treatment depends on the age in hours and on how early the baby was born, and LabOS records neither.
A limit here can only be a reason to phone, never a reason to feel safe.

## Tests without a children's range in these sources

They stay "Not checked" for children until the pathologist gives a range with its source:

- Blood count: RDW, ESR, white cell types in percent; MCV, MCH and MCHC under 1 year and from 12 years.
- Kidney and minerals: sodium, chloride.
- Liver: bilirubin (total, direct, indirect), ALT, AST from 8 years, total protein, albumin, globulin, A/G ratio.
- Sugar and fats: glucose, HbA1c, average glucose, cholesterol, HDL, LDL, VLDL, cholesterol/HDL ratio.
- Others: amylase, T3, T4, vitamin D, vitamin B12, CRP, rheumatoid factor, PT, INR, urine pH and specific gravity.
- Semen analysis: adults only.

## Which to decide first

1. **Critical limits** for glucose, potassium, haemoglobin and newborn bilirubin: a missed alert does the most harm.
2. **Blood count, creatinine and ALP:** ordered often, and a child's normal differs most from an adult's.
3. CRP, glucose, sodium and ALT: ordered often, but still without a source.
4. The rest.

Approved by (name, registration number, date): ______________________
