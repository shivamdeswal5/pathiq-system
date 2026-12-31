# What the website promises, and what the code does

Checked on 2026-12-31. "Tried" means done against the running local backend or in a browser; "read" means seen in the code only.
When a sentence on the website changes, or a feature it names changes, update this file in the same task.

| The website says | State | How we know |
|---|---|---|
| 14 days free, everything open, no card | Full | Tried: a new Starter lab got 14 days and could use home visits and spending |
| After that 3 more days, then no new samples; old reports still open, finish and print | Full | Tried on a locked lab: new sample refused (403); open, enter, sign and PDF worked. The 3 days: read |
| 23 common tests filled in for adults | Full, **not approved by a pathologist** | Tried: 23 offered and added. Ranges start at 18 years; none for children |
| Own tests, ranges by age and sex | Full | Read |
| Tubes to take, stickers 50 × 25 mm | Full | Seen in the browser; never printed on a label printer |
| List of samples by urgency, search by name, phone, number | Full | Seen in the browser |
| A USB scanner works in the search box | Partly | It types into the box like a keyboard. No real scanner was tried |
| Results compared with the normal range | Full | Unit tests and browser |
| Dangerous results ask who told the doctor | Partly | Only where a critical limit is set: 10 of the 100 built-in results, in 7 of the 23 tests |
| Only allowed people sign; a registration number is needed | Full | Tried: refused without a number (403). **We do not check that the number is real**, and the site says so |
| After signing nobody types over a result | Full | Tried: refused (403) |
| Own letterhead, space in millimetres, logo, signature | Full | Seen as a PDF; never on real letterhead |
| Patient's page by link or QR, 90 days, English and Hindi | Full | Seen in the browser. The Hindi was not read by a Hindi speaker |
| WhatsApp with a click, not by itself | Full | Read: automatic sending is off unless `NOTIFICATION_PROVIDER` is set. **If it is ever set, change the website** |
| Bills, part payments, cash/UPI/card apart, cash count, spending | Full | Seen in the browser |
| An unpaid bill never blocks a report | Full | Tried: a report with an unpaid bill was signed and downloaded |
| Home visits, from booking to sample | Full | Seen in the browser |
| Tests sent to other labs; doctors and reports on time | Full | Read; saving a send-out was not tried |
| One lab cannot see another's records | Full | Tried: report, patient and PDF of another lab gave 404. There is still no automatic test (B-004) |
| Limits of each plan (people, samples, which features) | **Not enforced** | Tried: a Starter lab (limit 2) added 3 more people. Labs get more than they pay for (B-056) |
| Money back within 7 days | **Not confirmed** | A promise by us, not code. The founder must decide |

## Not on the website on purpose

Correcting a signed report (backend only, no screen), analyzers, offline, branches, automatic messages, other currencies: listed under "What it does not do yet".
"We answer you first" for the Scale plan was removed: it is a mark in the database, and nothing happens because of it.
Never claim: NABL, ISO, any legal compliance, AI.
