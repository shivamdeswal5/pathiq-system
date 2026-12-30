# Phone and computer: same job, different component

_Researched 2026-12-23. **Approved by the founder the same day.** Built on 2026-12-24, except New sample in short steps: on a phone it is one page with the total and Register fixed at the bottom. Not tried on a real phone._

**The rule:** a phone keeps every task, but not every component. For each part we ask "what does this person need first, standing up, with one thumb?"
and pick the component for that. We do not shrink the computer version. Nothing a decision depends on (critical, abnormal, unpaid, late, amount) may be
hidden or pushed sideways off the screen.

## What the research showed

| Finding | Source | How we know |
|---|---|---|
| Each table column gets a job on a phone: small text above, title, right-hand value, tag, or labelled line | [Shopify](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/table) | Read, and run with made-up bills at 390 and 1440 px |
| A table that gets squashed should stack below 768 px; tables may not suit phones at all | [NHS](https://service-manual.nhs.uk/design-system/components/table) | Read, and seen at both widths |
| Wordy tables fit about 2 columns on a phone. Sideways scrolling is a last resort, with the first column locked | [Nielsen Norman Group](https://www.nngroup.com/articles/mobile-tables/) | Read |
| Keep the same functions at every size; change how much shows at once. Decide by space, not by device | [Apple, layout](https://developer.apple.com/design/human-interface-guidelines/layout) | Read |
| Long or many-step work should be a full screen, not a sheet | [Apple, sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) | Read |
| iPhone text: 17 normal, 11 smallest. Touch targets at least 44 | [Apple, type](https://developer.apple.com/design/human-interface-guidelines/typography), [tips](https://developer.apple.com/design/tips) | Read; the 44 from a search summary |
| Side menu on a computer becomes a bar at the bottom on a phone | [Android](https://developer.android.com/develop/adaptive-apps/guides/build-adaptive-navigation) | Search summary |
| **What not to copy:** Mercury keeps its 1,459 px wide table on a phone, so the amount is off the screen | [Mercury demo](https://demo.mercury.com/transactions) | Measured at 390 px |
| Oxide also scrolls sideways, but locks the name and the menu button | [Oxide demo](https://console-preview.oxide.computer/projects/mock-project/instances) | Measured at 390 px |

**Sizes measured, phone against computer.** NHS: page title 32 against 48, reading text 16 against 19, side space 16. Mercury: title 28 on both, text 14 to 15 on
both, side space 16. So titles and empty space shrink; reading text barely does; things you tap get bigger.

## What each component becomes

| Computer | Phone | Where |
|---|---|---|
| Table | A list. Title and most important value on the first line, one quiet line below, a tag only when something needs attention. The whole row opens the record | All lists |
| Several buttons in a row | One action or none; the rest inside the opened record | Samples, bills, home visits |
| Menu across the top | Bar at the bottom: Today, Patients, New sample, Bills, More. Hidden while entering results or registering, where the bottom holds the main button | Every screen |
| Small pop-up (yes or no, up to 4 fields) | Panel that slides up from the bottom | Collect payment, invite staff, cancel visit |
| Big pop-up (7 or more fields: home visit, test, sent-out test, doctor, bill) | Full screen, with Back and one main button | 5 pop-ups |
| Long form with the bill beside it | Short steps: patient, tests, payment | New sample |
| Dropdown with many choices | Full-height list with a search box | Doctor, tests |
| Row of filters | Search, plus one Filter button that opens a panel | All lists |
| Side column | Behind a "Details" button | Result entry, report |
| A4 page | Readable report first; the A4 page only under Print | Report, patient's link |
| Hint on mouse over | Text wraps to two lines, or shows in full when opened | Long names |
| Keyboard and Enter | Number keypad and Next | Result entry |

**Stays a table on a phone:** nothing on screen. Printed A4 pages (report, bill, doctor's statement) stay tables on paper.

## Every table in the app

13 components hold a table. By reading the code: 6 already switch to a phone version, 7 have no phone version. The patient's shared report uses one of the 7.

| Table | Phone: first line | Phone: second line | Tag | Only inside | Today |
|---|---|---|---|---|---|
| Samples | Patient, time left | Tests, how many entered | Critical, abnormal | Doctor, registered, sample code | Has one |
| Patients | Name, age and sex | Phone number | | Registered | **None** |
| Bills | Patient, total | Bill number, date | Unpaid | Tests, paid by | Has one |
| Expenses | Spent on, amount | Date, category | | Paid to, paid by | Has one |
| Home visits | Time, patient | Address (opens the map) | Status | Tests, who goes | Has one |
| Sent-out tests | Test, patient | Sent to | Status | Cost | Has one |
| Messages | To, date | Report | Not delivered | Sent by | Has one |
| Doctors | Doctor, unpaid | Clinic | | Commission | **None** |
| Doctor's statement | Details, amount | Date | Unpaid | | **None** |
| Team | Name, role | Council registration | No access | | **None** |
| Payments for our plan | Number, total | Date, for | | GST | **None** |
| Report results | Test, result | Normal range and unit | Low, high, critical | | **None** |
| Bill receipt | Test, amount | Quantity and rate, if more than one | | | **None** |

## What was wrong with our first phone designs (fixed in the new ones)

- **Today:** the first patient starts about 470 px down an 844 px screen and each takes about 175 px, so fewer than two show. Target: at least five.
- **New sample:** the computer form in one long column. Needs steps.
- **Report:** the A4 page squeezed narrow, with the lab's address before the results.
- **Menu:** at the top right, the hardest place for a thumb.
- **Result entry, new look:** closest to right. Still needs the number keypad checked on a real phone.

**Result:** Today now shows four to five patients on a 390 by 844 screen, against fewer than two.

## Not checked

No real phone was used, only a browser at phone width. No hospital or lab app was seen from the inside; those need an account.
Shopify's own admin was not seen either, only its public components.
