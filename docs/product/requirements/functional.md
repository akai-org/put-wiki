# Functional Requirements

> [!NOTE]
> Terms written with capital letters (Course, Teaching Assignment, Opinion, …) are defined in the [glossary](../GLOSSARY.md).

This document specifies what PutWiki does, as use cases (UC). Each use case supports a step of a [business case](../business-cases.md) and refers to the [business rules](./business-rules.md) it must respect. How well PutWiki must do it (speed, availability, privacy, …) is in the non-functional requirements.

Conventions:

- Use cases are numbered `UC-01`, `UC-02`, … in one sequence. A number never changes and is never reused, even if the use case moves to another business case or is dropped.
- Each use case states its goal, actors, preconditions and outcome, a main scenario of 3 to 9 steps and its extensions. An extension is numbered after the step it branches from: `4a` is the first alternative to step 4.
- Scenarios describe behaviour, not screens: they never mention buttons, fields or layout.
- The actors are described in the [business cases](../business-cases.md#actors).

## Use cases

| Use case | Business case | Primary actor |
|---|---|---|
| [UC-01 Sign in with USOS](#uc-01-sign-in-with-usos) | BC1 | Visitor |
| [UC-02 Complete Onboarding](#uc-02-complete-onboarding) | BC1 | Active Student |
| [UC-03 Sign out](#uc-03-sign-out) | BC1 | Student |
| [UC-04 Find Course](#uc-04-find-course) | BC2 | Student |
| [UC-05 View Course Profile](#uc-05-view-course-profile) | BC2 | Student |
| [UC-06 Browse Opinions](#uc-06-browse-opinions) | BC2 | Student |
| [UC-07 Find Lecturer](#uc-07-find-lecturer) | BC2 | Student |
| [UC-08 View Lecturer Profile](#uc-08-view-lecturer-profile) | BC2 | Student |
| [UC-09 Publish Opinion](#uc-09-publish-opinion) | BC3 | Active Student |
| [UC-10 Delete own Opinion](#uc-10-delete-own-opinion) | BC3 | Student |
| [UC-11 Rate Teaching Assignment](#uc-11-rate-teaching-assignment) | BC3 | Active Student |
| [UC-12 Vote on Opinion](#uc-12-vote-on-opinion) | BC3 | Active Student |
| [UC-13 View Private Profile](#uc-13-view-private-profile) | BC4 | Student |
| [UC-14 Set Nickname](#uc-14-set-nickname) | BC4 | Active Student |
| [UC-15 View Public Profile](#uc-15-view-public-profile) | BC4 | Student |
| [UC-16 Delete Account](#uc-16-delete-account) | BC4 | Student |
| [UC-17 Report Opinion](#uc-17-report-opinion) | BC5 | Student |
| [UC-18 Review Report](#uc-18-review-report) | BC5 | Administrator |
| [UC-19 Remove Opinion](#uc-19-remove-opinion) | BC5 | Administrator |
| [UC-20 Impose Posting Restriction](#uc-20-impose-posting-restriction) | BC5 | Administrator |
| [UC-21 Lift Posting Restriction](#uc-21-lift-posting-restriction) | BC5 | Administrator |
| [UC-25 Restore Opinion](#uc-25-restore-opinion) | BC5 | Administrator |
| [UC-26 Reset Nickname](#uc-26-reset-nickname) | BC5 | Administrator |
| [UC-22 Import Data](#uc-22-import-data) | BC6 | Scheduler, Administrator |
| [UC-23 Refresh Student Data](#uc-23-refresh-student-data) | BC6 | PutWiki (included in UC-01) |
| [UC-24 Hide Lecturer Data](#uc-24-hide-lecturer-data) | BC6 | Administrator |

---

## BC1 Joining PutWiki

### UC-01 Sign in with USOS

- **Goal:** The person gets into PutWiki under their own Account.
- **Actors:** Visitor (primary), USOS.
- **Preconditions:** None.
- **Outcome:** The person is signed in as a Student, and their Account exists and has a current Student Status and Participation.

**Main scenario**

1. The Visitor chooses to sign in.
2. PutWiki sends the Visitor to USOS.
3. The Visitor signs in at USOS and allows PutWiki to access their data.
4. USOS returns the person's identity and student status to PutWiki.
5. PutWiki finds the person's Account, or creates it if they sign in for the first time.
6. PutWiki refreshes the Student's data ([UC-23](#uc-23-refresh-student-data)).
7. PutWiki signs the Student in and shows Onboarding after the first sign-in ([UC-02](#uc-02-complete-onboarding)), or the Home Page otherwise.

**Extensions**

- **3a.** The Visitor does not allow access at USOS: PutWiki shows the Welcome Page and creates nothing.
- **4a.** USOS is unavailable: PutWiki shows the Welcome Page with information that signing in is not possible at the moment.
- **5a.** The person has no Account and USOS does not report them as currently studying at PUT: PutWiki creates no Account, tells them why and shows the Welcome Page.
- **5b.** A Posting Restriction from the person's deleted Account is still kept: PutWiki gives it to the new Account.
- **6a.** USOS no longer reports the Student as currently studying at PUT: PutWiki signs them in as a Former Student.
- **6b.** Refreshing Participation fails: PutWiki continues signing the Student in with the data it already holds.

**Business rules:** [BR-01](./business-rules.md#br-01-visitor-access), [BR-02](./business-rules.md#br-02-account-creation), [BR-03](./business-rules.md#br-03-student-status-refresh), [BR-07](./business-rules.md#br-07-onboarding), [BR-53](./business-rules.md#br-53-participation-refresh), [BR-56](./business-rules.md#br-56-posting-restriction-outlives-the-account).

### UC-02 Complete Onboarding

- **Goal:** A new Student learns what PutWiki offers and sets their Nickname.
- **Actors:** Active Student (primary).
- **Preconditions:** The Student has just signed in for the first time.
- **Outcome:** The Student has seen Onboarding or skipped it, and possibly has a Nickname.

**Main scenario**

1. PutWiki presents what PutWiki offers and how Opinions, Ratings and Votes work.
2. PutWiki explains how the Student's data is treated and that they appear only under a Nickname.
3. PutWiki asks the Student to set a Nickname ([UC-14](#uc-14-set-nickname)).
4. PutWiki shows the Home Page.

**Extensions**

- **1–3a.** The Student skips Onboarding: PutWiki shows the Home Page without a Nickname being set. The Home Page invites the Student to set a Nickname until they do.

**Business rules:** [BR-07](./business-rules.md#br-07-onboarding).

### UC-03 Sign out

- **Goal:** The Student ends their session.
- **Actors:** Student (primary).
- **Preconditions:** The Student is signed in.
- **Outcome:** The session is ended and the person is a Visitor again.

**Main scenario**

1. The Student chooses to sign out.
2. PutWiki ends the Student's session.
3. PutWiki shows the Welcome Page.

---

## BC2 Researching a course

### UC-04 Find Course

- **Goal:** The Student finds the Course they want to know about.
- **Actors:** Student (primary).
- **Preconditions:** The Student is signed in.
- **Outcome:** The Student opens the Course Profile of the Course they were looking for.

**Main scenario**

1. The Student enters a Course name, or part of it, in the search on the Home Page or in the Course Catalogue.
2. PutWiki shows in the Course Catalogue the matching Courses with their Study Programme, whether they are taught in winter Terms, summer Terms or both, average Rating and number of Opinions.
3. The Student narrows the results by Field of Study, Study Level, Study Mode or whether they are taught in winter or summer Terms.
4. The Student sorts the results by name, average Rating or number of Opinions.
5. The Student chooses a Course and PutWiki shows its Course Profile ([UC-05](#uc-05-view-course-profile)).

**Extensions**

- **1a.** The Student enters no name: PutWiki shows all Courses.
- **2a.** No Course matches: PutWiki says so and keeps the search for the Student to change.

**Business rules:** [BR-29](./business-rules.md#br-29-rating-threshold), [BR-30](./business-rules.md#br-30-course-average), [BR-51](./business-rules.md#br-51-matching-names), [BR-52](./business-rules.md#br-52-inactive-items-in-the-catalogues).

### UC-05 View Course Profile

- **Goal:** The Student learns what to expect from a Course.
- **Actors:** Student (primary).
- **Preconditions:** The Student is signed in.
- **Outcome:** The Student has seen the Course's official information and what other Students shared about it.

**Main scenario**

1. The Student opens a Course Profile.
2. PutWiki shows the Course's name, USOS course code, Study Programme, whether it is taught in winter Terms, summer Terms or both, ECTS points, Class Types with their hours, and whether the Course is Inactive.
3. PutWiki shows the Course's Teaching Assignments, each with its Class Type, Lecturer and average Rating, and marks the Inactive ones.
4. PutWiki shows the Course's average Rating.
5. PutWiki shows the Grade Distributions of the latest Academic Year, one for each Exam Report, each with its Class Type, the type of the Exam Report, its Term and its Pass Rate.
6. PutWiki shows a link to the Course's official page in USOS and the date of the last Data Import that checked the official data.
7. PutWiki shows the Course's Opinions ([UC-06](#uc-06-browse-opinions)).

**Extensions**

- **3a.** The Student chooses a Lecturer: PutWiki shows their Lecturer Profile ([UC-08](#uc-08-view-lecturer-profile)).
- **3b.** The Student rates a Teaching Assignment ([UC-11](#uc-11-rate-teaching-assignment)) or writes an Opinion about it ([UC-09](#uc-09-publish-opinion)).
- **5a.** USOS has published no Grade Distribution for a Class Type: PutWiki says that it is not available yet.
- **5b.** The Student chooses an earlier Academic Year: PutWiki shows the Grade Distributions and Pass Rates of that year.

**Business rules:** [BR-29](./business-rules.md#br-29-rating-threshold), [BR-30](./business-rules.md#br-30-course-average), [BR-49](./business-rules.md#br-49-showing-grade-distributions), [BR-50](./business-rules.md#br-50-pass-rate).

### UC-06 Browse Opinions

Extends [UC-05](#uc-05-view-course-profile) and [UC-08](#uc-08-view-lecturer-profile).

- **Goal:** The Student reads the Opinions that matter to them.
- **Actors:** Student (primary).
- **Preconditions:** The Student is on a Course Profile or a Lecturer Profile.
- **Outcome:** The Student has read the Opinions they were interested in.

**Main scenario**

1. PutWiki shows the Opinions about the Teaching Assignments on the profile, newest first.
2. The Student narrows the Opinions to one Class Type or one Lecturer.
3. The Student sorts the Opinions by publication date or by Vote Balance.
4. The Student reads an Opinion and the Vote they cast on it, if any.

**Extensions**

- **1a.** There are no Opinions: PutWiki says so.
- **4a.** The Student opens the author's Public Profile ([UC-15](#uc-15-view-public-profile)), unless the author has no Nickname after a Nickname Reset ([UC-26](#uc-26-reset-nickname)).
- **4b.** The Student Votes on the Opinion ([UC-12](#uc-12-vote-on-opinion)).
- **4c.** The Student Reports the Opinion ([UC-17](#uc-17-report-opinion)).

**Business rules:** [BR-12](./business-rules.md#br-12-current-nickname-is-shown), [BR-19](./business-rules.md#br-19-what-an-opinion-shows), [BR-33](./business-rules.md#br-33-votes-are-anonymous), [BR-34](./business-rules.md#br-34-vote-balance).

### UC-07 Find Lecturer

- **Goal:** The Student finds the Lecturer they want to know about.
- **Actors:** Student (primary).
- **Preconditions:** The Student is signed in.
- **Outcome:** The Student opens the Lecturer Profile of the Lecturer they were looking for.

**Main scenario**

1. The Student enters a Lecturer's name, or part of it, in the search on the Home Page or in the Lecturer Catalogue.
2. PutWiki shows in the Lecturer Catalogue the matching Lecturers with their Academic Titles, and marks the Inactive ones.
3. The Student narrows the results by the Field of Study, Study Level or Study Mode of the Study Programmes the Lecturers teach in.
4. The Student sorts the results by surname.
5. The Student chooses a Lecturer and PutWiki shows their Lecturer Profile ([UC-08](#uc-08-view-lecturer-profile)).

**Extensions**

- **1a.** The Student enters no name: PutWiki shows all Lecturers.
- **2a.** No Lecturer matches: PutWiki says so and keeps the search for the Student to change.

**Business rules:** [BR-51](./business-rules.md#br-51-matching-names), [BR-52](./business-rules.md#br-52-inactive-items-in-the-catalogues).

### UC-08 View Lecturer Profile

- **Goal:** The Student learns who a Lecturer is, where to find them and what they teach.
- **Actors:** Student (primary).
- **Preconditions:** The Student is signed in.
- **Outcome:** The Student has seen the Lecturer's official information and what other Students shared about their classes.

**Main scenario**

1. The Student opens a Lecturer Profile.
2. PutWiki shows the Lecturer's name, Academic Titles, photo and short description.
3. PutWiki shows the Lecturer's email address, phone number, consultation hours and links to their official PUT pages.
4. PutWiki shows the Lecturer's Teaching Assignments grouped by Course, each with its average Rating, and marks the Inactive ones.
5. PutWiki shows the date of the last Data Import that checked the official data.
6. PutWiki shows the Opinions about the Lecturer's Teaching Assignments ([UC-06](#uc-06-browse-opinions)).

**Extensions**

- **2–3a.** An Administrator has hidden a piece of the Lecturer's data ([UC-24](#uc-24-hide-lecturer-data)): PutWiki leaves it out.
- **3b.** The Lecturer is Inactive: PutWiki leaves out their contact data and consultation hours and marks the Lecturer as Inactive.
- **4a.** The Student chooses a Course: PutWiki shows its Course Profile ([UC-05](#uc-05-view-course-profile)).

**Business rules:** [BR-29](./business-rules.md#br-29-rating-threshold), [BR-47](./business-rules.md#br-47-hidden-lecturer-data-stays-hidden), [BR-58](./business-rules.md#br-58-inactive-lecturer-data).

---

## BC3 Sharing experience

### UC-09 Publish Opinion

- **Goal:** The Student shares what the classes of a Teaching Assignment were like.
- **Actors:** Active Student (primary).
- **Preconditions:** The Student is signed in.
- **Outcome:** The Opinion is published on the Course Profile and on the Lecturer Profile.

**Main scenario**

1. The Student chooses to write an Opinion about a Teaching Assignment.
2. PutWiki checks that the Student is an Active Student without a Posting Restriction, has a Nickname and Participation in the Teaching Assignment, has neither another Opinion about it nor a removed Opinion about it that PutWiki still keeps, and has not reached the daily limit of Opinions.
3. The Student writes the Opinion and submits it.
4. PutWiki runs the Content Check.
5. PutWiki publishes the Opinion with the Student's Nickname and the publication date.

**Extensions**

- **2a.** The Student is a Former Student or has a Posting Restriction: PutWiki refuses and tells them why.
- **2b.** The Student has no Nickname: PutWiki asks them to set one ([UC-14](#uc-14-set-nickname)) and then continues.
- **2c.** The Student already has an Opinion about this Teaching Assignment: PutWiki tells them so. They can delete it ([UC-10](#uc-10-delete-own-opinion)) and write a new one.
- **2d.** PutWiki still keeps a removed Opinion of the Student about this Teaching Assignment: PutWiki refuses and tells them why and until when.
- **2e.** The Student has no Participation in the Teaching Assignment: PutWiki refuses and tells them that, if they took part, signing in again through USOS refreshes their Participation.
- **2f.** The Student has Published 10 Opinions within the last 24 hours: PutWiki refuses and tells them when they can Publish an Opinion again.
- **4a.** The Opinion fails the Content Check: PutWiki rejects it and tells the Student which rule it broke. The Student can correct it and submit it again (step 3).

**Business rules:** [BR-04](./business-rules.md#br-04-publishing-eligibility), [BR-05](./business-rules.md#br-05-former-student-is-read-only), [BR-13](./business-rules.md#br-13-nickname-required-for-opinions), [BR-14](./business-rules.md#br-14-participation-check), [BR-15](./business-rules.md#br-15-missing-participation), [BR-16](./business-rules.md#br-16-one-opinion-per-teaching-assignment), [BR-17](./business-rules.md#br-17-removal-closes-the-teaching-assignment), [BR-19](./business-rules.md#br-19-what-an-opinion-shows), [BR-20](./business-rules.md#br-20-opinions-about-inactive-teaching-assignments), [BR-22](./business-rules.md#br-22-opinion-length), [BR-23](./business-rules.md#br-23-no-links), [BR-24](./business-rules.md#br-24-no-forbidden-words), [BR-25](./business-rules.md#br-25-no-duplicates), [BR-26](./business-rules.md#br-26-daily-limit), [BR-27](./business-rules.md#br-27-reason-for-rejection).

### UC-10 Delete own Opinion

- **Goal:** The Student takes back their Opinion, for example to fix a mistake.
- **Actors:** Student (primary).
- **Preconditions:** The Student is signed in and has a published Opinion.
- **Outcome:** The Opinion and its Votes are gone, and the Student can write a new Opinion about the same Teaching Assignment.

**Main scenario**

1. The Student chooses to delete one of their Opinions.
2. PutWiki asks the Student to confirm.
3. The Student confirms.
4. PutWiki deletes the Opinion and its Votes.

**Extensions**

- **1a.** The Opinion has been removed: PutWiki refuses and tells the Student that it is erased 6 months after the Removal or together with their Account.
- **3a.** The Student does not confirm: nothing changes.
- **4a.** A Report about the Opinion is unresolved: PutWiki hides the Opinion from everyone except Administrators until the Report is resolved.

**Business rules:** [BR-05](./business-rules.md#br-05-former-student-is-read-only), [BR-21](./business-rules.md#br-21-deleting-an-own-opinion), [BR-37](./business-rules.md#br-37-keeping-reported-content), [BR-38](./business-rules.md#br-38-keeping-removed-opinions).

### UC-11 Rate Teaching Assignment

- **Goal:** The Student scores a Teaching Assignment they took part in.
- **Actors:** Active Student (primary).
- **Preconditions:** The Student is signed in.
- **Outcome:** The Student's Rating is counted in the averages of the Teaching Assignment and its Course.

**Main scenario**

1. The Student chooses a number of stars for a Teaching Assignment.
2. PutWiki checks that the Student is an Active Student without a Posting Restriction and has Participation in the Teaching Assignment.
3. PutWiki saves the Rating, replacing the Student's earlier Rating of the Teaching Assignment if there is one.

**Extensions**

- **1a.** The Student withdraws their Rating: PutWiki deletes it. A Former Student can do this too.
- **2a.** The Student is a Former Student or has a Posting Restriction: PutWiki refuses and tells them why.
- **2b.** The Student has no Participation in the Teaching Assignment: PutWiki refuses and tells them that, if they took part, signing in again through USOS refreshes their Participation.

**Business rules:** [BR-04](./business-rules.md#br-04-publishing-eligibility), [BR-05](./business-rules.md#br-05-former-student-is-read-only), [BR-14](./business-rules.md#br-14-participation-check), [BR-15](./business-rules.md#br-15-missing-participation), [BR-20](./business-rules.md#br-20-opinions-about-inactive-teaching-assignments), [BR-28](./business-rules.md#br-28-rating-scale), [BR-29](./business-rules.md#br-29-rating-threshold), [BR-30](./business-rules.md#br-30-course-average).

### UC-12 Vote on Opinion

- **Goal:** The Student shows whether they found another Student's Opinion useful.
- **Actors:** Active Student (primary).
- **Preconditions:** The Student is signed in and reads an Opinion.
- **Outcome:** The Student's Vote is counted in the Opinion's Vote Balance.

**Main scenario**

1. The Student Votes up or down on an Opinion.
2. PutWiki checks that the Student is an Active Student without a Posting Restriction and is not the author of the Opinion.
3. PutWiki saves the Vote, replacing the Student's earlier Vote on the Opinion if there is one.
4. PutWiki shows the updated Vote Balance.

**Extensions**

- **1a.** The Student withdraws their Vote: PutWiki deletes it. A Former Student can do this too.
- **2a.** The Student is a Former Student or has a Posting Restriction: PutWiki refuses and tells them why.
- **2b.** The Student is the author of the Opinion: PutWiki refuses.

**Business rules:** [BR-04](./business-rules.md#br-04-publishing-eligibility), [BR-05](./business-rules.md#br-05-former-student-is-read-only), [BR-31](./business-rules.md#br-31-one-vote-per-opinion), [BR-32](./business-rules.md#br-32-no-votes-on-own-opinions), [BR-33](./business-rules.md#br-33-votes-are-anonymous), [BR-34](./business-rules.md#br-34-vote-balance).

---

## BC4 Managing own account

### UC-13 View Private Profile

- **Goal:** The Student reviews what PutWiki holds about them and what happened to their content.
- **Actors:** Student (primary).
- **Preconditions:** The Student is signed in.
- **Outcome:** The Student has seen the state of their Account.

**Main scenario**

1. The Student opens their Private Profile.
2. PutWiki shows their Nickname, or that none is set, the date the Account was created and their Student Status. After a Nickname Reset it shows the reason category and the contact email address for asking for a review.
3. PutWiki shows their Posting Restriction with its reason and end date, if they have one.
4. PutWiki shows their Opinions, including removed ones with the reason category of the Removal and the contact email address for asking for a review, and marks restored ones.
5. PutWiki shows their Ratings.
6. PutWiki shows the outcome of the Reports they sent.

**Extensions**

- **2a.** The Student sets or changes their Nickname ([UC-14](#uc-14-set-nickname)).
- **4a.** The Student deletes one of their Opinions ([UC-10](#uc-10-delete-own-opinion)).
- **5a.** The Student withdraws a Rating ([UC-11](#uc-11-rate-teaching-assignment)).
- **6a.** The Student deletes their Account ([UC-16](#uc-16-delete-account)).

**Business rules:** [BR-38](./business-rules.md#br-38-keeping-removed-opinions), [BR-40](./business-rules.md#br-40-resolving-reports), [BR-41](./business-rules.md#br-41-reason-for-removal), [BR-42](./business-rules.md#br-42-posting-restriction), [BR-61](./business-rules.md#br-61-restoring-a-removed-opinion), [BR-64](./business-rules.md#br-64-nickname-reset).

### UC-14 Set Nickname

- **Goal:** The Student chooses the name under which others see them.
- **Actors:** Active Student (primary).
- **Preconditions:** The Student is signed in.
- **Outcome:** The Student has the new Nickname, and all their Opinions show it.

**Main scenario**

1. The Student enters a Nickname.
2. PutWiki checks the Nickname's format and that it contains no forbidden words.
3. PutWiki checks that no other Account has the Nickname.
4. PutWiki checks that the Student may change their Nickname now.
5. PutWiki saves the Nickname. All Opinions of the Student and their Public Profile show it from now on.

**Extensions**

- **1a.** The Student is a Former Student: PutWiki refuses.
- **2a.** The format is wrong or the Nickname contains a forbidden word: PutWiki tells the Student what is wrong.
- **3a.** Another Account has the Nickname: PutWiki tells the Student it is taken.
- **4a.** The Student changed their Nickname less than 30 days ago: PutWiki tells them from which day they can change it. Setting the first Nickname, or a Nickname after a Nickname Reset, is always possible.

**Business rules:** [BR-05](./business-rules.md#br-05-former-student-is-read-only), [BR-08](./business-rules.md#br-08-nickname-format), [BR-09](./business-rules.md#br-09-nickname-uniqueness), [BR-10](./business-rules.md#br-10-nickname-change-frequency), [BR-11](./business-rules.md#br-11-nickname-cannot-be-removed), [BR-12](./business-rules.md#br-12-current-nickname-is-shown), [BR-24](./business-rules.md#br-24-no-forbidden-words).

### UC-15 View Public Profile

- **Goal:** The Student learns how active and how well received the author of an Opinion is.
- **Actors:** Student (primary).
- **Preconditions:** The Student is signed in and reads an Opinion.
- **Outcome:** The Student has seen the author's Public Profile.

**Main scenario**

1. The Student chooses the author of an Opinion.
2. PutWiki shows the author's Public Profile: their Nickname, the month and year their Account was created, the number of their published Opinions and the sum of their Vote Balances.

**Business rules:** [BR-35](./business-rules.md#br-35-what-a-public-profile-shows).

### UC-16 Delete Account

- **Goal:** The Student leaves PutWiki and takes their content with them.
- **Actors:** Student (primary).
- **Preconditions:** The Student is signed in.
- **Outcome:** The Account, its Opinions, Votes, Ratings and Reports no longer exist, apart from reported Opinions and unresolved Reports kept until they are resolved, and a Posting Restriction kept for a new Account.

**Main scenario**

1. The Student chooses to delete their Account.
2. PutWiki explains that the deletion erases their Opinions, Votes and Ratings and cannot be undone, and asks the Student to confirm.
3. The Student confirms.
4. PutWiki erases the Account with all its content.
5. PutWiki ends the session and shows the Welcome Page.

**Extensions**

- **2a.** The Student has a Posting Restriction: PutWiki also explains that the Posting Restriction stays until its end date and applies to a new Account they create.
- **3a.** The Student does not confirm: nothing changes.
- **4a.** A Report about one of the Student's Opinions is unresolved: PutWiki keeps that Opinion hidden from everyone except Administrators until the Report is resolved.
- **4b.** The Student has a Posting Restriction: PutWiki keeps it, linked only to the Student's Pseudoanonymous Identity.
- **4c.** A Report the Student sent is unresolved: PutWiki keeps it, no longer linked to any Account, until it is resolved.

**Business rules:** [BR-05](./business-rules.md#br-05-former-student-is-read-only), [BR-36](./business-rules.md#br-36-account-deletion), [BR-37](./business-rules.md#br-37-keeping-reported-content), [BR-38](./business-rules.md#br-38-keeping-removed-opinions), [BR-56](./business-rules.md#br-56-posting-restriction-outlives-the-account), [BR-60](./business-rules.md#br-60-keeping-reports).

---

## BC5 Moderating content

### UC-17 Report Opinion

- **Goal:** The Student alerts Administrators to an Opinion they believe is illegal or breaks the rules.
- **Actors:** Student (primary).
- **Preconditions:** The Student is signed in and reads another Student's Opinion. Their Student Status and any Posting Restriction do not matter: Reporting is not Publishing.
- **Outcome:** The Report waits for an Administrator's decision. The Opinion stays published until then.

**Main scenario**

1. The Student chooses to Report an Opinion.
2. The Student chooses a reason category and optionally describes the problem.
3. PutWiki records the Report and confirms it to the Student.

**Extensions**

- **1a.** The Opinion is the Student's own, or the Student has already Reported it: PutWiki refuses and tells them why.

**Business rules:** [BR-05](./business-rules.md#br-05-former-student-is-read-only), [BR-39](./business-rules.md#br-39-report-content).

### UC-18 Review Report

- **Goal:** An Administrator decides whether a Reported Opinion may stay.
- **Actors:** Administrator (primary).
- **Preconditions:** The Administrator is signed in and there is an unresolved Report.
- **Outcome:** The Report is resolved, and every Student who Reported the Opinion sees the outcome.

**Main scenario**

1. The Administrator asks for unresolved Reports.
2. PutWiki lists them, oldest first, each with the Opinion, the reason categories, the descriptions and the number of Reports about the Opinion. Reports about the Administrator's own Opinions are left out.
3. The Administrator chooses a Report and decides to dismiss it.
4. PutWiki resolves all unresolved Reports about the Opinion as dismissed and records the decision.

**Extensions**

- **3a.** The Administrator decides the Opinion must go: they remove it ([UC-19](#uc-19-remove-opinion)).
- **3b.** The author has deleted the Opinion meanwhile: PutWiki still shows it to the Administrator. Whatever the decision, PutWiki erases the Opinion once the Report is resolved.

**Business rules:** [BR-37](./business-rules.md#br-37-keeping-reported-content), [BR-40](./business-rules.md#br-40-resolving-reports), [BR-43](./business-rules.md#br-43-no-lookup-by-personal-data), [BR-54](./business-rules.md#br-54-independent-roles), [BR-55](./business-rules.md#br-55-no-self-moderation).

### UC-19 Remove Opinion

- **Goal:** An Administrator takes down an Opinion that breaks the rules.
- **Actors:** Administrator (primary).
- **Preconditions:** The Administrator is signed in and reads an Opinion, either from a Report or published on a profile.
- **Outcome:** The Opinion is visible only to its author and Administrators, its author knows why and how to ask for a review, and they cannot Publish another Opinion about the same Teaching Assignment while the removed Opinion is kept.

**Main scenario**

1. The Administrator chooses to remove an Opinion.
2. The Administrator chooses the reason category.
3. PutWiki hides the Opinion from everyone except its author and Administrators.
4. PutWiki shows the author in their Private Profile that the Opinion was removed, why, and the contact email address for asking for a review.
5. PutWiki resolves all unresolved Reports about the Opinion as upheld and records the decision.

**Extensions**

- **1a.** The Opinion is the Administrator's own: PutWiki refuses. Another Administrator must decide.
- **1b.** The author had deleted the Opinion before the Removal: PutWiki erases it once the Reports are resolved instead of keeping it ([BR-37](./business-rules.md#br-37-keeping-reported-content)).

**Business rules:** [BR-17](./business-rules.md#br-17-removal-closes-the-teaching-assignment), [BR-38](./business-rules.md#br-38-keeping-removed-opinions), [BR-40](./business-rules.md#br-40-resolving-reports), [BR-41](./business-rules.md#br-41-reason-for-removal), [BR-43](./business-rules.md#br-43-no-lookup-by-personal-data), [BR-54](./business-rules.md#br-54-independent-roles), [BR-55](./business-rules.md#br-55-no-self-moderation).

### UC-20 Impose Posting Restriction

- **Goal:** An Administrator stops a Student who keeps breaking the rules from Publishing.
- **Actors:** Administrator (primary).
- **Preconditions:** The Administrator is signed in and reads an Opinion of the Student.
- **Outcome:** The Student cannot Publish until the end date of the Posting Restriction and knows why.

**Main scenario**

1. The Administrator chooses to restrict the author of an Opinion.
2. The Administrator gives the reason and the end date.
3. PutWiki records the Posting Restriction and the decision.
4. PutWiki shows the Student the Posting Restriction, its reason and its end date in their Private Profile.

**Extensions**

- **1a.** The Student already has a Posting Restriction: PutWiki says so.
- **1b.** The author of the Opinion is the Administrator: PutWiki refuses.
- **2a.** The end date is more than 6 months ahead: PutWiki refuses and tells the Administrator the latest possible date.

**Business rules:** [BR-04](./business-rules.md#br-04-publishing-eligibility), [BR-42](./business-rules.md#br-42-posting-restriction), [BR-43](./business-rules.md#br-43-no-lookup-by-personal-data), [BR-54](./business-rules.md#br-54-independent-roles), [BR-55](./business-rules.md#br-55-no-self-moderation).

### UC-21 Lift Posting Restriction

- **Goal:** An Administrator lets a restricted Student Publish again before the end date of their Posting Restriction.
- **Actors:** Administrator (primary).
- **Preconditions:** The Administrator is signed in, and a Student has a Posting Restriction.
- **Outcome:** The Student can Publish again if they are an Active Student.

**Main scenario**

1. The Administrator asks for Students with a Posting Restriction.
2. PutWiki lists the Posting Restrictions with their reasons, the dates they were imposed and their end dates, each with the restricted Student's Nickname, or a note that their Account was deleted.
3. The Administrator lifts one of them.
4. PutWiki removes the Posting Restriction and records the decision.

**Extensions**

- **3a.** The Posting Restriction is the Administrator's own: PutWiki refuses. Another Administrator must lift it.

**Business rules:** [BR-42](./business-rules.md#br-42-posting-restriction), [BR-43](./business-rules.md#br-43-no-lookup-by-personal-data), [BR-54](./business-rules.md#br-54-independent-roles), [BR-55](./business-rules.md#br-55-no-self-moderation).

### UC-25 Restore Opinion

- **Goal:** An Administrator undoes a Removal that turned out to be wrong.
- **Actors:** Administrator (primary).
- **Preconditions:** The Administrator is signed in, and PutWiki still keeps a removed Opinion, usually one whose author asked by email for the Removal to be reviewed.
- **Outcome:** The Opinion is published again with its Votes, and its author sees that it was restored.

**Main scenario**

1. The Administrator asks for the removed Opinions that PutWiki still keeps.
2. PutWiki lists them, latest Removal first, each with its text, its Teaching Assignment, the reason category and the date of the Removal.
3. The Administrator chooses one and restores it.
4. PutWiki publishes the Opinion again with its Votes, ends the Removal and records the decision.
5. PutWiki shows the author in their Private Profile that the Opinion was restored.

**Extensions**

- **3a.** The Opinion is the Administrator's own: PutWiki refuses. Another Administrator must decide.

**Business rules:** [BR-17](./business-rules.md#br-17-removal-closes-the-teaching-assignment), [BR-38](./business-rules.md#br-38-keeping-removed-opinions), [BR-43](./business-rules.md#br-43-no-lookup-by-personal-data), [BR-54](./business-rules.md#br-54-independent-roles), [BR-55](./business-rules.md#br-55-no-self-moderation), [BR-61](./business-rules.md#br-61-restoring-a-removed-opinion).

### UC-26 Reset Nickname

- **Goal:** An Administrator takes away a Nickname that breaks the rules.
- **Actors:** Administrator (primary).
- **Preconditions:** The Administrator is signed in and reads an Opinion of the Student, either from a Report or published on a profile.
- **Outcome:** The Student has no Nickname and knows why and how to ask for a review. Until they set a new one, their Opinions show that an Administrator reset their Nickname.

**Main scenario**

1. The Administrator chooses to reset the Nickname of the author of an Opinion.
2. The Administrator chooses the reason category.
3. PutWiki takes the Nickname away from the Student's Account, makes it free for others and records the decision.
4. PutWiki shows on the Student's Opinions that an Administrator reset their Nickname, without a link to their Public Profile.
5. PutWiki shows the Student in their Private Profile that their Nickname was reset, why, and the contact email address for asking for a review.

**Extensions**

- **1a.** The author of the Opinion is the Administrator: PutWiki refuses. Another Administrator must decide.
- **1b.** The author's Nickname has already been reset and they have not set a new one: PutWiki says so.

**Business rules:** [BR-12](./business-rules.md#br-12-current-nickname-is-shown), [BR-43](./business-rules.md#br-43-no-lookup-by-personal-data), [BR-54](./business-rules.md#br-54-independent-roles), [BR-55](./business-rules.md#br-55-no-self-moderation), [BR-64](./business-rules.md#br-64-nickname-reset).

---

## BC6 Keeping data current

### UC-22 Import Data

- **Goal:** PutWiki holds current official data about Courses, Teaching Assignments, Lecturers and Grade Distributions.
- **Actors:** Scheduler or Administrator (primary), USOS.
- **Preconditions:** None.
- **Outcome:** The Courses, Teaching Assignments, Lecturers and Grade Distributions of the Study Programmes in scope match official PUT sources, and each item the Data Import checked records the date of this Data Import, whether or not it changed.

**Main scenario**

1. The Scheduler starts a Data Import, once a day.
2. PutWiki reads from official PUT sources the Courses of the Study Programmes in scope, except the excluded ones, with their ECTS points, Class Types, hours and links to their official pages in USOS.
3. PutWiki reads the Class Groups of the current Term and the two Terms before it with their Lecturers, leaving out exams and internships, and from them the Teaching Assignments.
4. PutWiki creates new Courses, Teaching Assignments and Lecturers and updates existing ones. Whether a Course is taught in winter Terms, summer Terms or both follows from the Terms of its Class Groups.
5. PutWiki reads the Exam Reports of the Courses in the same Terms and stores the Grade Distribution of each, replacing an earlier copy of the same Exam Report.
6. PutWiki marks Teaching Assignments without a Class Group in any of those Terms as Inactive, together with Courses and Lecturers all of whose Teaching Assignments are Inactive, and marks those taught again as active.
7. PutWiki records a summary of the Data Import: what was created, updated and marked Inactive, and any errors.

**Extensions**

- **1a.** An Administrator starts the Data Import on request.
- **1b.** A Study Programme is imported for the first time: in steps 3 and 5 PutWiki reads the Class Groups and Exam Reports of every Term of the current and the previous Academic Year.
- **2a.** A source is unavailable: PutWiki stops the Data Import without changing anything and records the error. The next day's Data Import retries.
- **7a.** An Administrator asks for the summaries of recent Data Imports: PutWiki lists them, newest first.

**Business rules:** [BR-44](./business-rules.md#br-44-course-identity-on-import), [BR-45](./business-rules.md#br-45-inactive-instead-of-deleted), [BR-46](./business-rules.md#br-46-which-lecturers-are-imported), [BR-47](./business-rules.md#br-47-hidden-lecturer-data-stays-hidden), [BR-49](./business-rules.md#br-49-showing-grade-distributions), [BR-54](./business-rules.md#br-54-independent-roles), [BR-58](./business-rules.md#br-58-inactive-lecturer-data), [BR-59](./business-rules.md#br-59-exams-and-internships), [BR-62](./business-rules.md#br-62-lecturer-and-teaching-assignment-identity-on-import), [BR-63](./business-rules.md#br-63-excluded-courses).

> **Open question:** how the Data Import learns which Courses belong to a Study Programme in step 2. The USOS API offers no list of the Courses of a Study Programme, and BR-44 forbids deriving the Study Programme from the parts of a course code. A spike on the USOS API and other official PUT sources will answer it.

> **Open question:** whether two Study Programmes can share one USOS course code. The [glossary](../GLOSSARY.md) says they never do, but no business rule covers it: under [BR-44](./business-rules.md#br-44-course-identity-on-import) a Data Import that finds the same code in a second Study Programme would update the existing Course instead of creating another one. The same spike will answer it.

### UC-23 Refresh Student Data

Included in [UC-01](#uc-01-sign-in-with-usos).

- **Goal:** PutWiki knows the Student's current Student Status and Participation without asking USOS again later.
- **Actors:** PutWiki (primary), USOS.
- **Preconditions:** A Student is signing in.
- **Outcome:** PutWiki holds the Student's current Student Status and Participation.

**Main scenario**

1. PutWiki sets the Student's Student Status from what USOS reported at sign-in.
2. PutWiki asks USOS for the Class Groups the Student took part in.
3. PutWiki records the Student's Participation in the Teaching Assignments of those Class Groups that are in PutWiki.

**Extensions**

- **2a.** USOS does not answer: PutWiki keeps the Participation it already holds.

**Business rules:** [BR-03](./business-rules.md#br-03-student-status-refresh), [BR-53](./business-rules.md#br-53-participation-refresh).

### UC-24 Hide Lecturer Data

- **Goal:** A Lecturer's request to stop showing some of their data is honoured.
- **Actors:** Administrator (primary).
- **Preconditions:** A Lecturer asked by email to hide or correct their data.
- **Outcome:** PutWiki no longer shows the data, even after later Data Imports.

**Main scenario**

1. The Administrator finds the Lecturer.
2. The Administrator chooses which pieces of the Lecturer's data to hide.
3. PutWiki hides them on the Lecturer Profile and records the decision.
4. The Administrator replies to the Lecturer by email that PutWiki shows the data held by official PUT sources, so a correction made there reaches PutWiki with the next Data Import, after which the Administrator can show the data again.

**Extensions**

- **2a.** The Lecturer asks to show the data again: the Administrator shows it, and PutWiki records the decision.

**Business rules:** [BR-47](./business-rules.md#br-47-hidden-lecturer-data-stays-hidden), [BR-54](./business-rules.md#br-54-independent-roles).

---

## Future

These capabilities are planned after the MVP. They get use case numbers when they are specified.

- **My Courses** on the Home Page: the Student's Courses from USOS, grouped by Academic Year, with shortcuts to rate them and write Opinions.
- **Additional Login Methods**, such as a Google account, so that a Former Student can still sign in after USOS stops letting them in.
  > **Open question:** which business rule will say that a Login Method other than USOS can only be added to an existing Account and never creates one. The [glossary](../GLOSSARY.md) already defines it this way, but [BR-02](./business-rules.md#br-02-account-creation) covers only signing in through USOS. The rule is to be written when this capability is specified.
- **Karma**: a score of a Student's contribution shown on their Public Profile.
- **Community scales** for Courses, such as difficulty and workload, and **tags**.
- **Material Links**: links to notes and materials useful for a Course, managed by Administrators.
- **Administrator panel** replacing the API-only administration of the MVP.
- **AI-based Content Check** that also catches personal attacks written without forbidden words.
- **Second-cycle studies** with specialisations, and further Fields of Study and faculties.
- **Lecturer data from their own websites**, read from the website address given in USOS.
- **Semester** of each Course in the plan of its Study Programme, once an official source for it is found. The MVP shows only whether a Course is taught in winter Terms, summer Terms or both.
