# Business Cases

> [!NOTE]
> Terms written with capital letters (Course, Teaching Assignment, Opinion, …) are defined in the [glossary](./GLOSSARY.md). Why PutWiki exists and what it deliberately does not do is described in the [product vision](./vision.md).

A business case (BC) describes, at business level, how people achieve a goal with PutWiki: who takes part, what starts it and in which order things happen. Each step refers to the use cases (UC) that support it. The use cases are specified in the [functional requirements](./requirements/functional.md).

Conventions:

- Business cases are numbered `BC1`, `BC2`, …, and each one is tracked as one Business Case issue on GitHub.
- Use cases are numbered `UC-01`, `UC-02`, … in one sequence across all business cases. A number never changes and is never reused, even if the use case moves to another business case or is dropped, so code and issues can refer to it safely. The overview below shows which use cases support which business case.
- A step marked _(system)_ is done by PutWiki without a person acting.

## Actors

| Actor | Kind | Role |
|---|---|---|
| Visitor | Person | Reads the Welcome Page and signs in. |
| Student | Person | Researches Courses and Lecturers, Reports Opinions and manages their own content and Account. |
| Active Student | Person | Does everything a Student does, and also sets a Nickname and Publishes. |
| Administrator | Person | Moderates content and maintains data. |
| USOS | External system | PUT's student information system. It signs people in and provides Student Status, Participation, Grade Distributions and official data about Courses and Lecturers. |
| Scheduler | Time | Starts work that PutWiki runs on a schedule. |

## Overview

| Business case | Primary actor | Use cases |
|---|---|---|
| [BC1 Joining PutWiki](#bc1-joining-putwiki) | Visitor | [UC-01](./requirements/functional.md#uc-01-sign-in-with-usos), [UC-02](./requirements/functional.md#uc-02-complete-onboarding), [UC-03](./requirements/functional.md#uc-03-sign-out) |
| [BC2 Researching a course](#bc2-researching-a-course) | Student | [UC-04](./requirements/functional.md#uc-04-find-course), [UC-05](./requirements/functional.md#uc-05-view-course-profile), [UC-06](./requirements/functional.md#uc-06-browse-opinions), [UC-07](./requirements/functional.md#uc-07-find-lecturer), [UC-08](./requirements/functional.md#uc-08-view-lecturer-profile) |
| [BC3 Sharing experience](#bc3-sharing-experience) | Active Student | [UC-09](./requirements/functional.md#uc-09-publish-opinion), [UC-10](./requirements/functional.md#uc-10-delete-own-opinion), [UC-11](./requirements/functional.md#uc-11-rate-teaching-assignment), [UC-12](./requirements/functional.md#uc-12-vote-on-opinion) |
| [BC4 Managing own account](#bc4-managing-own-account) | Student | [UC-13](./requirements/functional.md#uc-13-view-private-profile), [UC-14](./requirements/functional.md#uc-14-set-nickname), [UC-15](./requirements/functional.md#uc-15-view-public-profile), [UC-16](./requirements/functional.md#uc-16-delete-account) |
| [BC5 Moderating content](#bc5-moderating-content) | Student, Administrator | [UC-17](./requirements/functional.md#uc-17-report-opinion), [UC-18](./requirements/functional.md#uc-18-review-report), [UC-19](./requirements/functional.md#uc-19-remove-opinion), [UC-20](./requirements/functional.md#uc-20-impose-posting-restriction), [UC-21](./requirements/functional.md#uc-21-lift-posting-restriction), [UC-25](./requirements/functional.md#uc-25-restore-opinion), [UC-26](./requirements/functional.md#uc-26-reset-nickname) |
| [BC6 Keeping data current](#bc6-keeping-data-current) | Scheduler, Administrator | [UC-22](./requirements/functional.md#uc-22-import-data), [UC-23](./requirements/functional.md#uc-23-refresh-student-data), [UC-24](./requirements/functional.md#uc-24-hide-lecturer-data) |

---

## BC1 Joining PutWiki

**Goal:** A PUT student gets an Account and starts using PutWiki without revealing who they are.
**Primary actor:** Visitor. **Supporting actor:** USOS.
**Trigger:** A Visitor opens PutWiki.

1. The Visitor reads on the Welcome Page what PutWiki offers and how it treats their data.
2. The Visitor signs in through USOS. On their first sign-in PutWiki creates an Account, provided USOS reports them as an Active Student. **[UC-01 Sign in with USOS](./requirements/functional.md#uc-01-sign-in-with-usos)**
3. _(system)_ On every sign-in PutWiki refreshes the Student's Student Status and Participation. **[UC-23 Refresh Student Data](./requirements/functional.md#uc-23-refresh-student-data)**
4. After their first sign-in the Student goes through Onboarding, where they can set their Nickname or skip it. **[UC-02 Complete Onboarding](./requirements/functional.md#uc-02-complete-onboarding), [UC-14 Set Nickname](./requirements/functional.md#uc-14-set-nickname)**
5. The Student lands on the Home Page and continues with BC2 or BC3.
6. The Student signs out when they are done. **[UC-03 Sign out](./requirements/functional.md#uc-03-sign-out)**

**Outcome:** The Student has an Account that holds no name, contact data or USOS identifier of theirs.

**Variations:**

- A person whom USOS does not report as an Active Student and who has no Account gets no Account and is told why.
- A Former Student who already has an Account signs in and can read, delete their own content and Report Opinions, but cannot Publish.
- If USOS is unavailable, nobody can sign in. The Welcome Page says so.
- A session ends at the latest 30 days after sign-in. The Student signs in through USOS again, which refreshes their data.

---

## BC2 Researching a course

**Goal:** A Student learns what to expect from a Course and its Lecturers before or during taking it, e.g. when choosing an elective course or preparing for an exam.
**Primary actor:** Student (Active or Former).
**Trigger:** The Student wants to know more about a Course or a Lecturer.

1. The Student finds the Course in the Course Catalogue by its name, optionally narrowing the results by Field of Study, Study Level, Study Mode and whether it is taught in winter or summer Terms. **[UC-04 Find Course](./requirements/functional.md#uc-04-find-course)**
2. The Student opens the Course Profile. It shows the Course's official information, its Teaching Assignments, their Ratings, the Grade Distribution and Pass Rate of each of its Exam Reports, by Class Type and Academic Year, and a link to its official page in USOS. **[UC-05 View Course Profile](./requirements/functional.md#uc-05-view-course-profile)**
3. The Student reads the Opinions, filtering them by Class Type or Lecturer and sorting them by date or by Votes. **[UC-06 Browse Opinions](./requirements/functional.md#uc-06-browse-opinions)**
4. The Student follows a Lecturer to their Lecturer Profile, or finds a Lecturer directly in the Lecturer Catalogue. **[UC-07 Find Lecturer](./requirements/functional.md#uc-07-find-lecturer), [UC-08 View Lecturer Profile](./requirements/functional.md#uc-08-view-lecturer-profile)**
5. For anything binding, the Student follows the links to official PUT pages.

**Outcome:** The Student has a structured picture of the Course and its Lecturers, built from official data and the experience of other Students.

---

## BC3 Sharing experience

**Goal:** A Student passes on what the classes they took part in were really like, so that others can benefit.
**Primary actor:** Active Student.
**Trigger:** The Student has taken part in classes of a Course, during or after the Term.

1. The Student opens the Course Profile of a Course they took part in.
2. The Student rates the Teaching Assignment they took part in. **[UC-11 Rate Teaching Assignment](./requirements/functional.md#uc-11-rate-teaching-assignment)**
3. The Student writes an Opinion about that Teaching Assignment. PutWiki checks the Student's Participation in it and runs the Content Check before publishing it. **[UC-09 Publish Opinion](./requirements/functional.md#uc-09-publish-opinion)**
4. Other Students read the Opinion and Vote on it. **[UC-12 Vote on Opinion](./requirements/functional.md#uc-12-vote-on-opinion)**
5. The author can later delete the Opinion, for example to fix a mistake, and write a new one. **[UC-10 Delete own Opinion](./requirements/functional.md#uc-10-delete-own-opinion)**

**Outcome:** The Opinion is visible to all Students on the Course Profile and on the Lecturer Profile, and the Rating counts towards the averages shown there.

**Variations:**

- A Student without a Nickname must set one before Publishing an Opinion. **[UC-14 Set Nickname](./requirements/functional.md#uc-14-set-nickname)**
- A Former Student or a Student with a Posting Restriction cannot Publish and is told why.
- A Student without Participation in the Teaching Assignment cannot write an Opinion or give a Rating about it and is told why. If they took part but PutWiki does not know it yet, signing in through USOS again refreshes their Participation.
- An Opinion that fails the Content Check is not published. The Student sees the reason and can correct the Opinion.

---

## BC4 Managing own account

**Goal:** A Student stays in control of how they appear in PutWiki and of the content they created.
**Primary actor:** Student (Active or Former).
**Trigger:** The Student wants to review or change something about their Account.

1. The Student opens their Private Profile. It shows their Opinions, any Removal of them with its reason, any Posting Restriction with its reason and end date, and the outcome of Reports they sent. **[UC-13 View Private Profile](./requirements/functional.md#uc-13-view-private-profile)**
2. The Student changes their Nickname, at most once every 30 days. **[UC-14 Set Nickname](./requirements/functional.md#uc-14-set-nickname)**
3. The Student looks at another Student's Public Profile, reached from one of their Opinions. **[UC-15 View Public Profile](./requirements/functional.md#uc-15-view-public-profile)**
4. The Student deletes their Account, which also erases their Opinions, Votes and Ratings. **[UC-16 Delete Account](./requirements/functional.md#uc-16-delete-account)**

**Outcome:** The Student's Account reflects their choices, or it no longer exists.

---

## BC5 Moderating content

**Goal:** Opinions and Nicknames stay lawful and civil while Administrators spend as little effort on them as possible.
**Primary actors:** Student, Administrator.
**Trigger:** An Opinion or a Nickname breaks the rules, or a Student believes an Opinion does.

1. _(system)_ The Content Check stops obvious problems, such as spam, links and vulgar words, before an Opinion is published. This is part of [UC-09](./requirements/functional.md#uc-09-publish-opinion).
2. A Student who believes a published Opinion is illegal or breaks the rules Reports it. **[UC-17 Report Opinion](./requirements/functional.md#uc-17-report-opinion)**
3. An Administrator reviews the Report and either dismisses it or takes the Opinion down. The Student who sent the Report sees the outcome. **[UC-18 Review Report](./requirements/functional.md#uc-18-review-report), [UC-19 Remove Opinion](./requirements/functional.md#uc-19-remove-opinion)**
4. The author of a removed Opinion sees in their Private Profile that it was removed, why, and where to ask for a review. If an Administrator finds the Removal was wrong, they restore the Opinion. Until then, and while PutWiki keeps the removed Opinion, the author cannot write another Opinion about the same Teaching Assignment. **[UC-25 Restore Opinion](./requirements/functional.md#uc-25-restore-opinion)**
5. When a Student's Nickname breaks the rules, an Administrator reaches the Student through one of their Opinions and resets the Nickname. The Student sees why and can set a new Nickname at once. **[UC-26 Reset Nickname](./requirements/functional.md#uc-26-reset-nickname)**
6. When a Student keeps breaking the rules, an Administrator imposes a Posting Restriction on them for up to 6 months and can lift it earlier. Deleting the Account does not end the Posting Restriction. **[UC-20 Impose Posting Restriction](./requirements/functional.md#uc-20-impose-posting-restriction), [UC-21 Lift Posting Restriction](./requirements/functional.md#uc-21-lift-posting-restriction)**

**Outcome:** Content that breaks the rules is taken down, and the people involved know what happened and why.

> BC5 must be released together with BC3: Opinions must not become public before they can be reported and removed.

---

## BC6 Keeping data current

**Goal:** Official information about Courses, Teaching Assignments and Lecturers stays accurate without anyone maintaining it by hand.
**Primary actors:** Scheduler, Administrator. **Supporting actor:** USOS.
**Trigger:** The daily Data Import is due, a Student signs in, or a Lecturer asks for a correction.

1. _(system)_ Every day PutWiki runs a Data Import of Courses, Teaching Assignments and Lecturers, including Lecturers' contact data and consultation hours and the Grade Distributions of Exam Reports. The first Data Import of a Study Programme also reads the previous Academic Year. An Administrator can also run it on request. **[UC-22 Import Data](./requirements/functional.md#uc-22-import-data)**
2. _(system)_ Teaching Assignments that had no Class Group in the current Term or the two Terms before it become Inactive, and so do Courses and Lecturers all of whose Teaching Assignments are Inactive. They are never deleted, and their Opinions stay visible.
3. _(system)_ Each time a Student signs in, PutWiki refreshes their Student Status and Participation. **[UC-23 Refresh Student Data](./requirements/functional.md#uc-23-refresh-student-data)**
4. When a Lecturer asks by email to hide or correct their data, an Administrator hides it and explains that corrections must be made in the official PUT sources, from which the next Data Import takes them. **[UC-24 Hide Lecturer Data](./requirements/functional.md#uc-24-hide-lecturer-data)**

**Outcome:** Course Profiles and Lecturer Profiles show current official data, each with the date of the last Data Import that checked it.
