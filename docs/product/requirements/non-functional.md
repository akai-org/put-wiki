# Non-Functional Requirements

> [!NOTE]
> Terms written with capital letters (Course, Teaching Assignment, Opinion, …) are defined in the [glossary](../GLOSSARY.md).

Non-functional requirements (NFR) state how well PutWiki must do what the [use cases](./functional.md) describe. They are grouped by the quality characteristics of [ISO/IEC 25010:2023](https://iso25000.com/index.php/en/iso-25000-standards/iso-25010), followed by legal compliance.

Conventions:

- Requirements are numbered `NFR-01`, `NFR-02`, … in one sequence. A number never changes and is never reused, even if the requirement is dropped.
- Each requirement is specific and measurable, and says how it is verified and how important it is.
- Priority follows [MoSCoW](https://en.wikipedia.org/wiki/MoSCoW_method): **Must** blocks the public launch, **Should** is expected for the launch but can slip, **Could** is welcome.
- The keywords MUST, MUST NOT, SHOULD and MAY are used as defined in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119).

## Assumptions

The figures below are based on these assumptions. If an assumption stops holding, the requirements that rely on it are reviewed.

- **A1 Users:** up to 500 potential users in the MVP (Informatyka, first-cycle, both Study Modes). Any PUT student can sign in, but only these Study Programmes have data in the MVP, so few others are expected.
- **A2 Peak load:** up to 100 Students signed in at the same time, during the exam session.
- **A3 Hosting:** production runs on a single Raspberry Pi behind Cloudflare. See [deployment](../../architecture/deployment.md).
- **A4 Study Programmes:** the MVP has 2 Study Programmes in scope (`S1Inf1` and `N1Inf1`). NFR-35 is reviewed whenever Study Programmes are added.

---

## Functional suitability

### NFR-01 Teaching Assignments are ready for the Term

The Teaching Assignments of the current Term MUST be in PutWiki at the latest 7 days after the Term starts.

- **Verification:** the Data Import summary on the 7th day of the Term.
- **Priority:** Must.

### NFR-02 Official data is fresh

PutWiki MUST run a Data Import at least once a day, and Course Profiles and Lecturer Profiles MUST show the date of the last Data Import that checked their official data, whether or not it changed.

- **Verification:** the date shown on a Course Profile and a Lecturer Profile is never older than 24 hours while the daily Data Import succeeds.
- **Priority:** Must.

## Performance efficiency

### NFR-03 Response time of reads

95% of requests that read data MUST complete within 500 ms at 100 signed-in Students using PutWiki at the same time (A2).

- **Verification:** a load test against a production-like environment.
- **Priority:** Should.

### NFR-04 Response time of search

95% of searches in the Course Catalogue and the Lecturer Catalogue MUST complete within 300 ms under the load from NFR-03.

- **Verification:** the same load test as NFR-03.
- **Priority:** Should.

### NFR-05 Page load

The largest element of each page MUST be displayed within 2.5 seconds (Largest Contentful Paint) on a mid-range phone on a 4G connection.

- **Verification:** a Lighthouse mobile audit of the Welcome Page, Home Page, Course Profile and Lecturer Profile.
- **Priority:** Should.

### NFR-06 Sign-in time

The part of signing in that PutWiki performs, not counting the time spent at USOS, MUST take at most 2 seconds.

- **Verification:** server-side timing of the sign-in callback.
- **Priority:** Should.

### NFR-35 Data Import duration

The scheduled Data Import of all Study Programmes in scope (A4) MUST start no earlier than 01:00 and finish by 05:00. Every Data Import, including one an Administrator starts on request, MUST NOT exceed the limits of the USOS API.

- **Verification:** the start and end times in the summaries of scheduled Data Imports, and the absence of USOS API limit errors in the summaries of all Data Imports.
- **Priority:** Should.

## Compatibility

### NFR-07 Supported browsers

PutWiki MUST work in the two latest versions of Chrome, Firefox, Safari and Edge on desktop, and of Safari on iOS and Chrome on Android.

- **Verification:** manual test of the main scenarios of [UC-01](./functional.md#uc-01-sign-in-with-usos), [UC-05](./functional.md#uc-05-view-course-profile) and [UC-09](./functional.md#uc-09-publish-opinion) in each browser before the public launch.
- **Priority:** Must.

## Interaction capability

### NFR-08 Screen sizes

PutWiki MUST be fully usable on screens from 375 px wide upwards, without horizontal scrolling.

- **Verification:** manual test at 375 px, 768 px and 1440 px width.
- **Priority:** Must.

### NFR-09 Accessibility

Every page MUST score at least 90 in the Lighthouse accessibility audit, MUST be fully operable with a keyboard, and every image that carries information MUST have a text alternative.

- **Verification:** a Lighthouse audit of each page, and a keyboard-only walk through [UC-01](./functional.md#uc-01-sign-in-with-usos), [UC-04](./functional.md#uc-04-find-course), [UC-05](./functional.md#uc-05-view-course-profile) and [UC-09](./functional.md#uc-09-publish-opinion).
- **Priority:** Must.

### NFR-10 Dark mode

PutWiki MUST offer a light and a dark colour scheme, following the device setting by default and letting the Student switch.

- **Verification:** manual test of each page in both schemes.
- **Priority:** Should.

### NFR-11 Confirming destructive actions

PutWiki MUST ask a Student for confirmation before every action they cannot undo, such as deleting an Opinion or their Account, and MUST let them cancel it. Withdrawing a Vote or a Rating needs no confirmation. Administrator actions need no confirmation in the MVP, because Administrators work only through the API and know the consequences.

- **Verification:** review of [UC-10](./functional.md#uc-10-delete-own-opinion) and [UC-16](./functional.md#uc-16-delete-account) in the running application.
- **Priority:** Must.

### NFR-12 Ease of first use

At least 4 of 5 Students who have never used PutWiki MUST Publish their first Opinion within 3 minutes of signing in, without instructions.

- **Verification:** a usability test with 5 Informatyka students before the public launch.
- **Priority:** Should.

### NFR-13 Readable and stable addresses

The address of a Course Profile, Lecturer Profile or Public Profile MUST consist of a readable part and a stable code, e.g. `/courses/analiza-matematyczna-s1inf1-anam`, `/lecturers/jan-kowalski-12345`, `/profiles/kotek-k3x9`. An address with an outdated readable part, e.g. after a Nickname change, MUST lead to the current address.

- **Verification:** automated tests of address resolution and redirects.
- **Priority:** Must.

### NFR-14 Interface language

In the MVP the interface MUST be in Polish. All interface texts MUST be kept in translation files, so that another language can be added without changing code. PutWiki MUST store both the Polish and the English names of Courses that USOS provides, and show the Polish ones.

- **Verification:** code review: no interface text outside translation files.
- **Priority:** Must.

## Reliability

### NFR-15 Availability

PutWiki MUST be available at least 95% of each month, i.e. at most about 36 hours of unavailability per month.

- **Verification:** an external uptime monitor checking the Welcome Page every 5 minutes.
- **Priority:** Should.

### NFR-16 Deployments

A deployment MUST make PutWiki unavailable for at most 5 minutes and show the maintenance page meanwhile. It MUST NOT end Students' sessions. Deployments SHOULD take place between 22:00 and 07:00 and outside the exam session.

- **Verification:** observation of each production deployment.
- **Priority:** Must.

### NFR-17 USOS unavailable

While USOS is unavailable, signing in MUST be impossible and the Welcome Page MUST say so. Signed-in Students MUST still be able to read all data PutWiki stores and to Publish Opinions, Ratings and Votes, because Participation is checked against the data collected at sign-in ([BR-14](./business-rules.md#br-14-participation-check)).

- **Verification:** an automated test with USOS replaced by a failing stub.
- **Priority:** Must.

### NFR-18 No technical errors shown

PutWiki MUST NOT show users technical error details such as exception messages or stack traces. It MUST show an understandable message instead.

- **Verification:** automated tests of error responses, and code review.
- **Priority:** Must.

### NFR-19 Backups

PutWiki MUST back up its database every day and keep each backup for 14 days, with a copy stored outside the Raspberry Pi. At most the data of the last 24 hours MAY be lost (RPO), and PutWiki MUST be restored within 24 hours of a failure (RTO).

- **Verification:** a restore of the latest backup to a separate environment, at least once before the public launch and then every Term.
- **Priority:** Must.

## Security

### NFR-20 No identifying data

PutWiki MUST NOT store a Student's name, surname, student number, email address or USOS identifier. Application logs MUST NOT contain any data that links an Account to a person.

- **Verification:** review of the database schema and of log output during sign-in.
- **Priority:** Must.

### NFR-21 Protecting the Pseudoanonymous Identity

PutWiki MUST NOT reveal data that links an Account to a person through any of its interfaces, including those for Administrators. The secret key used to derive Pseudoanonymous Identities from USOS identifiers MUST be stored only in the production secrets and MUST be known to at most 2 members of the project team.

- **Verification:** code review of Administrator endpoints, and a list of key holders kept by the team.
- **Priority:** Must.

### NFR-22 Known vulnerabilities

PutWiki MUST protect against the risks listed in [OWASP Top 10:2025](https://owasp.org/Top10/2025/). A deployed version MUST NOT include dependencies with known critical vulnerabilities (CVE).

- **Verification:** CodeQL and Dependabot checks in CI, and a review against the OWASP list before the public launch.
- **Priority:** Must.

### NFR-23 Transport and sessions

PutWiki MUST be reachable only over HTTPS. Session tokens MUST be kept only in HttpOnly, Secure cookies.

- **Verification:** automated tests of cookie attributes, and an HTTP request that must be redirected to HTTPS.
- **Priority:** Must.

### NFR-24 Request limits

PutWiki MUST limit how often one Account can Publish or Report and how often one IP address can start signing in, so that a single client cannot flood it:

- one Account: at most 100 Votes per hour, 30 Ratings given or changed per hour and 20 Reports per 24 hours,
- one IP address: at most 10 sign-ins started per minute.

The limit on Opinions is in [BR-26](./business-rules.md#br-26-daily-limit). Reports that stay within these limits but are unfounded are accepted in the MVP: Administrators dismiss them ([UC-18](./functional.md#uc-18-review-report)). The limits MAY be adjusted after the load test of NFR-03.

- **Verification:** automated tests that exceed each limit.
- **Priority:** Must.

### NFR-25 Audit log of Administrator actions

PutWiki MUST record every decision on a Report, Removal, restored Opinion, Nickname Reset, Posting Restriction imposed or lifted, Data Import started on request and Lecturer data hidden or shown again, with its date, the Administrator's Account and the subject of the action. PutWiki MUST let Administrators read the audit log.

- **Verification:** automated tests of each Administrator use case ([UC-18](./functional.md#uc-18-review-report) to [UC-22](./functional.md#uc-22-import-data), [UC-24](./functional.md#uc-24-hide-lecturer-data), [UC-25](./functional.md#uc-25-restore-opinion), [UC-26](./functional.md#uc-26-reset-nickname)).
- **Priority:** Must.

## Maintainability

### NFR-26 Tested business rules

Every business rule MUST be covered by at least one automated test that refers to its number, e.g. `BR-16`, in its name or in a comment.

- **Verification:** a search of the test code for each rule number.
- **Priority:** Should.

### NFR-27 Traceable issues

Every implementation issue MUST refer to the use cases or non-functional requirements it implements.

- **Verification:** review during planning.
- **Priority:** Must.

### NFR-28 Workflow and CI

All changes MUST follow the [code style](../../workflow/code-style.md) and [git workflow](../../workflow/git.md), and MUST pass the automated checks for formatting, linting, build and unit tests before they are merged.

- **Verification:** required CI checks on the `main` branch.
- **Priority:** Must.

## Flexibility

### NFR-29 New Study Programmes without code changes

Adding a Study Programme, including one of another Field of Study or faculty, MUST NOT require changes to the code, only adding its USOS programme code and the name of its Field of Study to the configuration. PutWiki MUST take a Study Programme's Study Level and Study Mode from USOS, not from its programme code. The Field of Study comes from the configuration, because USOS reports it only as part of the Study Programme's name.

- **Verification:** adding a second Study Programme in a test environment.
- **Priority:** Must.
- **Status:** open: the spike on how the Data Import finds the Courses of a Study Programme ([UC-22](./functional.md#uc-22-import-data)) may require more configuration than the programme code and the name of the Field of Study.

### NFR-30 New Login Methods

Adding a Login Method other than USOS MUST NOT require changing existing Accounts or their content.

- **Verification:** design review of the Account model.
- **Priority:** Should.

## Compliance

### NFR-31 Privacy information

Before a Visitor signs in for the first time, the Welcome Page MUST tell them: who the data controller is and how to contact them, which data PutWiki processes and why, that Students are Pseudoanonymous rather than anonymous, how long data is kept, including that a Posting Restriction outlives a deleted Account for up to 6 months, that a deleted Opinion under a Report is kept for up to 30 days, that a removed Opinion is kept for 6 months, and their rights under the GDPR.

- **Verification:** review of the Welcome Page against GDPR articles 13 and 14.
- **Priority:** Must.
- **Status:** open: the data controller is not decided yet. The team settles it with PUT's data protection officer before the public launch.

### NFR-32 Erasure

When a Student deletes their Account, PutWiki MUST erase their data from the database immediately ([BR-36](./business-rules.md#br-36-account-deletion), with the exceptions in [BR-37](./business-rules.md#br-37-keeping-reported-content) and [BR-56](./business-rules.md#br-56-posting-restriction-outlives-the-account)), and the backups that still contain it MUST expire within 14 days.

- **Verification:** an automated test of [UC-16](./functional.md#uc-16-delete-account), and the backup retention set in NFR-19.
- **Priority:** Must.

### NFR-33 Notice and action

Every Student MUST be able to Report an Opinion ([UC-17](./functional.md#uc-17-report-opinion)). The author of a removed Opinion, a Student whose Nickname was reset and a restricted Student MUST be told the reason and where to ask for a review ([BR-41](./business-rules.md#br-41-reason-for-removal), [BR-64](./business-rules.md#br-64-nickname-reset), [BR-42](./business-rules.md#br-42-posting-restriction)). Anyone without an Account MUST be able to report content through a contact email address shown on the Welcome Page.

- **Verification:** review of [UC-17](./functional.md#uc-17-report-opinion), [UC-19](./functional.md#uc-19-remove-opinion), [UC-20](./functional.md#uc-20-impose-posting-restriction) and [UC-26](./functional.md#uc-26-reset-nickname) and of the Welcome Page.
- **Priority:** Must.

### NFR-34 Lecturer data

PutWiki shows Lecturers' data that it takes from USOS, not from the Lecturers themselves. The Welcome Page MUST tell Lecturers which of their data PutWiki shows, where it comes from and why, and that they can ask through the contact email address to have it hidden ([UC-24](./functional.md#uc-24-hide-lecturer-data)).

- **Verification:** review of the Welcome Page against GDPR article 14.
- **Priority:** Must.
- **Status:** open: the legal basis for showing Lecturer data is settled with PUT's data protection officer, together with NFR-31.
