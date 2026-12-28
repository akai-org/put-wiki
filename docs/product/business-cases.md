# Business Cases

> [!NOTE]
> Terms written with capital letters (Course, Teaching Assignment, Opinion, ...) are defined in the [glossary](./GLOSSARY.md). Why PutWiki exists and what it deliberately does not do is described in the [product vision](./vision.md).

A business case (BC) describes, at business level, how people achieve a goal with PutWiki: who takes part, what starts it and in which order things happen. Each step refers to the use cases (UC) that support it. The use cases are specified in the [functional requirements](./requirements/functional.md).

Conventions:

- Business cases are numbered `BC1`, `BC2`, …, and each one is tracked as one Business Case issue on GitHub.
- Use cases are numbered `UC-01`, `UC-02`, … in one sequence across all business cases. A number never changes and is never reused, even if the use case moves to another business case or is dropped, so code and issues can refer to it safely. The overview below shows which use cases support which business case.
- Each business case states its actors, a short description, a main scenario and its alternative scenarios. An alternative scenario is numbered after the step it branches from: `2a` is the first alternative to step 2.
- A business case says only who does what and in which order. Exact rules are not listed here.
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
| [BC5 Moderating content](#bc5-moderating-content) | Student, Administrator | [UC-17](./requirements/functional.md#uc-17-report-opinion), [UC-18](./requirements/functional.md#uc-18-review-report), [UC-19](./requirements/functional.md#uc-19-remove-opinion), [UC-20](./requirements/functional.md#uc-20-impose-posting-restriction), [UC-21](./requirements/functional.md#uc-21-lift-posting-restriction), [UC-25](./requirements/functional.md#uc-25-restore-opinion), [UC-26](./requirements/functional.md#uc-26-reset-nickname), [UC-27](./requirements/functional.md#uc-27-erase-expired-content) |
| [BC6 Keeping data current](#bc6-keeping-data-current) | Scheduler, Administrator | [UC-22](./requirements/functional.md#uc-22-import-data), [UC-23](./requirements/functional.md#uc-23-refresh-student-data), [UC-24](./requirements/functional.md#uc-24-hide-lecturer-data) |

---

## BC1 Joining PutWiki

- **Actors:** Visitor, USOS.
- **Short description:** A PUT student gets an Account and starts using PutWiki without revealing who they are. It starts when a Visitor opens PutWiki. In the end they have an Account that holds no name, contact data or USOS identifier of theirs.

**Main scenario**

1. The Visitor learns on the Welcome Page what PutWiki offers and how it treats their data.
2. The Visitor signs in through USOS for the first time. USOS confirms that they study at PUT, and PutWiki creates their Account. **[UC-01 Sign in with USOS](./requirements/functional.md#uc-01-sign-in-with-usos), [UC-23 Refresh Student Data](./requirements/functional.md#uc-23-refresh-student-data)**
3. The new Student goes through Onboarding and sets their Nickname. **[UC-02 Complete Onboarding](./requirements/functional.md#uc-02-complete-onboarding), [UC-14 Set Nickname](./requirements/functional.md#uc-14-set-nickname)**
4. The Student researches Courses ([BC2](#bc2-researching-a-course)) or shares their experience ([BC3](#bc3-sharing-experience)).
5. The Student signs out. **[UC-03 Sign out](./requirements/functional.md#uc-03-sign-out)**

**Alternative scenarios**

- **2a.** The person already has an Account: PutWiki signs them in and refreshes their data. They continue with step 4.
- **2b.** The person has no Account and USOS does not report them as currently studying at PUT: they get no Account and are told why.
- **2c.** The person is a Former Student who already has an Account: they sign in and can read, delete their own content and Report Opinions, but cannot Publish.
- **2d.** USOS is unavailable: nobody can sign in, and the Welcome Page says so.
- **3a.** The Student skips Onboarding: they use PutWiki without a Nickname and can set it later.
- **5a.** The Student does not sign out: their session ends by itself after a limited time, and they sign in through USOS again.

---

## BC2 Researching a course

- **Actors:** Student.
- **Short description:** A Student learns what to expect from a Course and its Lecturers before or while taking it, e.g. when choosing an elective course or preparing for an exam. In the end they have a structured picture built from official data and the experience of other Students.

**Main scenario**

1. The Student finds the Course in the Course Catalogue. **[UC-04 Find Course](./requirements/functional.md#uc-04-find-course)**
2. The Student learns from the Course Profile what the Course involves, who teaches it, how Students rate it and what grades they get. **[UC-05 View Course Profile](./requirements/functional.md#uc-05-view-course-profile)**
3. The Student reads the Opinions of other Students about the Course. **[UC-06 Browse Opinions](./requirements/functional.md#uc-06-browse-opinions)**
4. The Student looks up the Lecturers of the Course on their Lecturer Profiles. **[UC-08 View Lecturer Profile](./requirements/functional.md#uc-08-view-lecturer-profile)**
5. For official details, the Student follows the links to official PUT pages.

**Alternative scenarios**

- **1a.** The Student is interested in a Lecturer rather than a Course: they find the Lecturer in the Lecturer Catalogue and reach their Courses from the Lecturer Profile. **[UC-07 Find Lecturer](./requirements/functional.md#uc-07-find-lecturer), [UC-08 View Lecturer Profile](./requirements/functional.md#uc-08-view-lecturer-profile)**
- **1b.** The Course is not in PutWiki: the Student finds no match and can change the search.
- **3a.** Nobody has written an Opinion yet: the Student sees it clearly and relies on the official data and any Ratings.

---

## BC3 Sharing experience

- **Actors:** Active Student, other Students.
- **Short description:** A Student passes on what the classes they took part in were really like, so that others can benefit. It starts during or after the Term in which they took part in classes of a Course. In the end their Opinion is visible to all Students and their Rating counts towards the averages.

**Main scenario**

1. The Student opens the Course Profile of a Course they took part in. **[UC-05 View Course Profile](./requirements/functional.md#uc-05-view-course-profile)**
2. The Student rates the Teaching Assignment they took part in. **[UC-11 Rate Teaching Assignment](./requirements/functional.md#uc-11-rate-teaching-assignment)**
3. The Student writes an Opinion about that Teaching Assignment. PutWiki verifies their Participation and the content, and publishes the Opinion. **[UC-09 Publish Opinion](./requirements/functional.md#uc-09-publish-opinion)**
4. Other Students read the Opinion and Vote on it. **[UC-06 Browse Opinions](./requirements/functional.md#uc-06-browse-opinions), [UC-12 Vote on Opinion](./requirements/functional.md#uc-12-vote-on-opinion)**

**Alternative scenarios**

- **2–3a.** The Student is a Former Student or has a Posting Restriction: they cannot Publish and are told why.
- **2–3b.** PutWiki knows of no Participation of the Student in the Teaching Assignment: they cannot rate it or write an Opinion about it and are told why. If they did take part, signing in again refreshes their Participation.
- **3a.** The Student has no Nickname: they set one before Publishing the Opinion. **[UC-14 Set Nickname](./requirements/functional.md#uc-14-set-nickname)**
- **3b.** The Opinion fails the Content Check: it is not published. The Student sees the reason and can correct it.
- **4a.** The author wants to change their Opinion, for example to fix a mistake: they delete it and write a new one. **[UC-10 Delete own Opinion](./requirements/functional.md#uc-10-delete-own-opinion), [UC-09 Publish Opinion](./requirements/functional.md#uc-09-publish-opinion)**

---

## BC4 Managing own account

- **Actors:** Student.
- **Short description:** A Student stays in control of how they appear in PutWiki and of the content they created. It starts when they want to review or change something about their Account. In the end the Account reflects their choices or no longer exists. Steps below are independent: the Student takes only those they need.

**Main scenario**

1. The Student reviews their Account, their content and any moderation decisions about it in their Private Profile. **[UC-13 View Private Profile](./requirements/functional.md#uc-13-view-private-profile)**
2. The Student changes their Nickname. **[UC-14 Set Nickname](./requirements/functional.md#uc-14-set-nickname)**
3. The Student looks at another Student's Public Profile, reached from one of their Opinions. **[UC-15 View Public Profile](./requirements/functional.md#uc-15-view-public-profile)**
4. The Student who no longer wants to use PutWiki deletes their Account together with their content. **[UC-16 Delete Account](./requirements/functional.md#uc-16-delete-account)**

**Alternative scenarios**

- **2a.** The Student is a Former Student: they cannot change their Nickname.
- **2b.** The Student changed their Nickname recently: they are told from when they can change it again.
- **4a.** The Student has a Posting Restriction: it outlives the Account and applies to a new one they create.
- **4b.** One of the Student's Opinions has a Report: PutWiki hides the Opinion until an Administrator decides on the Report, and then erases it.

---

## BC5 Moderating content

- **Actors:** Student, Administrator, Scheduler.
- **Short description:** Opinions and Nicknames stay in accordance with the law while Administrators spend as little effort on them as possible. It starts when an Opinion or a Nickname breaks the rules, or a Student believes an Opinion does. In the end content that breaks the rules is taken down, and the people involved know what happened and why.

**Main scenario**

1. _(system)_ The Content Check stops obvious problems before an Opinion is published. **[UC-09 Publish Opinion](./requirements/functional.md#uc-09-publish-opinion)**
2. A Student who believes a published Opinion is illegal or breaks the rules Reports it. **[UC-17 Report Opinion](./requirements/functional.md#uc-17-report-opinion)**
3. An Administrator reviews the Report and removes the Opinion. **[UC-18 Review Report](./requirements/functional.md#uc-18-review-report), [UC-19 Remove Opinion](./requirements/functional.md#uc-19-remove-opinion)**
4. The author sees that the Opinion was removed, why, and where to ask for a review. **[UC-13 View Private Profile](./requirements/functional.md#uc-13-view-private-profile)**
5. _(system)_ PutWiki erases removed Opinions, and other content it keeps only for a while, once their time is up. **[UC-27 Erase Expired Content](./requirements/functional.md#uc-27-erase-expired-content)**

**Alternative scenarios**

- **3a.** The Opinion does not break the rules: the Administrator dismisses the Report and the Opinion stays published.
- **3b.** The author's Nickname breaks the rules: an Administrator resets it. The Student sees why, and an Active Student can set a new one. **[UC-26 Reset Nickname](./requirements/functional.md#uc-26-reset-nickname), [UC-14 Set Nickname](./requirements/functional.md#uc-14-set-nickname)**
- **3c.** The author keeps breaking the rules: an Administrator stops them from Publishing for a limited time with a Posting Restriction, and can lift it earlier. Deleting the Account does not end it. **[UC-20 Impose Posting Restriction](./requirements/functional.md#uc-20-impose-posting-restriction), [UC-21 Lift Posting Restriction](./requirements/functional.md#uc-21-lift-posting-restriction)**
- **4a.** The Removal turns out to be wrong: an Administrator restores the Opinion. **[UC-25 Restore Opinion](./requirements/functional.md#uc-25-restore-opinion)**

---

## BC6 Keeping data current

- **Actors:** Scheduler, Administrator, USOS.
- **Short description:** Official information about Courses, Teaching Assignments and Lecturers stays accurate without anyone maintaining it by hand. It starts when the daily Data Import is due, a Student signs in, or a Lecturer asks for a correction. In the end Course Profiles and Lecturer Profiles show current official data.

**Main scenario**

1. _(system)_ Every day PutWiki imports official data about Courses, Teaching Assignments, Lecturers and Grade Distributions. **[UC-22 Import Data](./requirements/functional.md#uc-22-import-data)**
2. _(system)_ PutWiki marks Courses, Teaching Assignments and Lecturers that are no longer current as Inactive. They are never deleted, and their Opinions stay visible. **[UC-22 Import Data](./requirements/functional.md#uc-22-import-data)**
3. _(system)_ Each time a Student signs in, PutWiki refreshes their Student Status and Participation. **[UC-23 Refresh Student Data](./requirements/functional.md#uc-23-refresh-student-data)**
4. Students see the current official data on the profiles, with the date of the last Data Import that checked it. **[UC-05 View Course Profile](./requirements/functional.md#uc-05-view-course-profile), [UC-08 View Lecturer Profile](./requirements/functional.md#uc-08-view-lecturer-profile)**

**Alternative scenarios**

- **1a.** The data is needed sooner: an Administrator runs the Data Import on request. **[UC-22 Import Data](./requirements/functional.md#uc-22-import-data)**
- **1b.** An official source is unavailable: PutWiki keeps the data it has and tries again the next day.
- **3a.** USOS does not provide the Participation: PutWiki keeps what it already holds.
- **4a.** A Lecturer asks by email to hide or correct their data: an Administrator hides it and explains that corrections must be made in the official PUT sources, from which the next Data Import takes them. **[UC-24 Hide Lecturer Data](./requirements/functional.md#uc-24-hide-lecturer-data)**
