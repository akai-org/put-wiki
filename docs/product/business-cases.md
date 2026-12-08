# Business Cases

> [!NOTE]
> Terms written with capital letters (Course, Teaching Assignment, Opinion, …) are defined in the [glossary](./GLOSSARY.md). Why PutWiki exists and what it deliberately does not do is described in the [product vision](./vision.md).

A business case (BC) describes, at business level, how people achieve a goal with PutWiki: who takes part, what starts it and in which order things happen. Each step refers to the use cases (UC) that support it. The use cases are specified in the functional requirements.

Conventions:

- Business cases are numbered `BC1`, `BC2`, …, and each one is tracked as one Business Case issue on GitHub.
- Use cases are numbered `UC-01`, `UC-02`, … in one sequence across all business cases. A number never changes and is never reused, even if the use case moves to another business case or is dropped, so tests and issues can refer to it safely. The overview below shows which use cases support which business case.
- A step marked _(system)_ is done by PutWiki without a person acting.

## Actors

| Actor | Kind | Role |
|---|---|---|
| Visitor | Person | Someone who has not signed in. |
| Student | Person | An Active Student or a Former Student, signed in with their Account. |
| Administrator | Person | A Student with the administrator role who moderates content and maintains data. |
| USOS | External system | PUT's student information system. It signs people in and provides Student Status, class participation, Grade Distributions and official data about Courses and Lecturers. |
| Scheduler | Time | Starts work that PutWiki runs on a schedule. |

## Overview

| Business case | Primary actor | Use cases |
|---|---|---|
| [BC1 Joining PutWiki](#bc1-joining-putwiki) | Visitor | UC-01, UC-02, UC-03 |
| [BC2 Researching a course](#bc2-researching-a-course) | Student | UC-04, UC-05, UC-06, UC-07, UC-08 |
| [BC3 Sharing experience](#bc3-sharing-experience) | Active Student | UC-09, UC-10, UC-11, UC-12 |
| [BC4 Managing own account](#bc4-managing-own-account) | Student | UC-13, UC-14, UC-15, UC-16 |
| [BC5 Moderating content](#bc5-moderating-content) | Student, Administrator | UC-17, UC-18, UC-19, UC-20, UC-21 |
| [BC6 Keeping data current](#bc6-keeping-data-current) | Scheduler, Administrator | UC-22, UC-23, UC-24 |

---

## BC1 Joining PutWiki

**Goal:** A PUT student gets an Account and starts using PutWiki without revealing who they are.
**Primary actor:** Visitor. **Supporting actor:** USOS.
**Trigger:** A Visitor opens PutWiki.

1. The Visitor reads on the Welcome Page what PutWiki offers and how it treats their data.
2. The Visitor signs in through USOS. On their first sign-in PutWiki creates an Account, provided USOS reports them as an Active Student. **[UC-01 Sign in with USOS]**
3. _(system)_ On every sign-in PutWiki refreshes the Student's Student Status and collects the Grade Distributions of the Courses they took part in. **[UC-23 Collect Grade Distributions]**
4. After their first sign-in the Student goes through Onboarding, where they can set their Nickname or skip it. **[UC-02 Complete Onboarding, UC-14 Set Nickname]**
5. The Student lands on the Home Page and continues with BC2 or BC3.
6. The Student signs out when they are done. **[UC-03 Sign out]**

**Outcome:** The Student has an Account that holds no data identifying them.

**Variations:**

- A person whom USOS does not report as an Active Student and who has no Account gets no Account and is told why.
- A Former Student who already has an Account signs in and can read and delete their own content, but cannot publish.
- If USOS is unavailable, nobody can sign in. The Welcome Page says so.

---

## BC2 Researching a course

**Goal:** A Student learns what to expect from a Course and its Lecturers before or during taking it, e.g. when choosing an elective or preparing for an exam.
**Primary actor:** Student (Active or Former).
**Trigger:** The Student wants to know more about a Course or a Lecturer.

1. The Student finds the Course in the Course Catalogue by its name, optionally narrowing the results by Field of Study, Study Level, Study Mode and Semester. **[UC-04 Find Course]**
2. The Student opens the Course Profile. It shows the Course's official information, its Teaching Assignments, their Ratings, the Course's Grade Distribution and Pass Rate, and a link to the official course card. **[UC-05 View Course Profile]**
3. The Student reads the Opinions, filtering them by Class Type or Lecturer and sorting them by date or by Votes. **[UC-06 Browse Opinions]**
4. The Student follows a Lecturer to their Lecturer Profile, or finds a Lecturer directly in the Lecturer Catalogue. **[UC-07 Find Lecturer, UC-08 View Lecturer Profile]**
5. For anything binding, the Student follows the links to official PUT pages.

**Outcome:** The Student has a structured picture of the Course and its Lecturers, built from official data and the experience of other Students.

---

## BC3 Sharing experience

**Goal:** A Student passes on what the classes they took part in were really like, so that others can benefit.
**Primary actor:** Active Student. **Supporting actor:** USOS.
**Trigger:** The Student has taken part in classes of a Course, during or after the semester.

1. The Student opens the Course Profile of a Course they took part in.
2. The Student rates the Teaching Assignment they took part in. **[UC-11 Rate Teaching Assignment]**
3. The Student writes an Opinion about that Teaching Assignment. PutWiki checks with USOS that the Student took part in it and runs the Content Check before publishing it. **[UC-09 Publish Opinion]**
4. Other Students read the Opinion and Vote on it. **[UC-12 Vote on Opinion]**
5. The author can later delete the Opinion, for example to fix a mistake, and write a new one. **[UC-10 Delete own Opinion]**

**Outcome:** The Opinion and the Rating are visible to all Students on the Course Profile and on the Lecturer Profile.

**Variations:**

- A Student without a Nickname must set one before publishing an Opinion. **[UC-14 Set Nickname]**
- A Student who did not take part in the Teaching Assignment, has a Posting Restriction or is a Former Student cannot publish and is told why.
- An Opinion that fails the Content Check is not published. The Student sees the reason and can correct the Opinion.

---

## BC4 Managing own account

**Goal:** A Student stays in control of how they appear in PutWiki and of the content they created.
**Primary actor:** Student (Active or Former).
**Trigger:** The Student wants to review or change something about their Account.

1. The Student opens their Account. It shows their Opinions, any Removal of them with its reason, any Posting Restriction with its reason, and the outcome of Reports they sent. **[UC-13 View own Account]**
2. The Student changes their Nickname, at most once every 30 days. **[UC-14 Set Nickname]**
3. The Student looks at another Student's Public Profile, reached from one of their Opinions. **[UC-15 View Public Profile]**
4. The Student deletes their Account, which also erases their Opinions, Votes and Ratings. **[UC-16 Delete Account]**

**Outcome:** The Student's Account reflects their choices, or it no longer exists.

---

## BC5 Moderating content

**Goal:** Opinions stay lawful and civil while Administrators spend as little effort on them as possible.
**Primary actors:** Student, Administrator.
**Trigger:** An Opinion breaks the rules, or a Student believes it does.

1. _(system)_ The Content Check stops obvious problems, such as spam, links and vulgar words, before an Opinion is published. This is part of UC-09.
2. A Student who believes a published Opinion is illegal or breaks the rules Reports it. **[UC-17 Report Opinion]**
3. An Administrator reviews the Report and either dismisses it or takes the Opinion down. The Student who sent the Report sees the outcome. **[UC-18 Review Report, UC-19 Remove Opinion]**
4. The author of a removed Opinion sees on their Account that it was removed and why.
5. When a Student keeps breaking the rules, an Administrator imposes a Posting Restriction on them and lifts it later. **[UC-20 Impose Posting Restriction, UC-21 Lift Posting Restriction]**

**Outcome:** Content that breaks the rules is taken down, and the people involved know what happened and why.

> BC5 must be released together with BC3: Opinions must not become public before they can be reported and removed.

---

## BC6 Keeping data current

**Goal:** Official information about Courses, Teaching Assignments and Lecturers stays accurate without anyone maintaining it by hand.
**Primary actors:** Scheduler, Administrator. **Supporting actor:** USOS.
**Trigger:** A new semester starts, a scheduled refresh is due, a Student signs in, or a Lecturer asks for a correction.

1. _(system)_ At the start of each semester PutWiki runs a Data Import of Courses, Teaching Assignments and Lecturers. An Administrator can also run it on request. **[UC-22 Import Data]**
2. _(system)_ Courses and Teaching Assignments that are not taught in the current Academic Year become Inactive. They are never deleted, and their Opinions stay visible.
3. _(system)_ PutWiki refreshes Lecturers' contact data and consultation hours at least daily. This is part of UC-22.
4. _(system)_ Each time a Student signs in, PutWiki collects the Grade Distributions of the Courses they took part in. **[UC-23 Collect Grade Distributions]**
5. When a Lecturer asks by email to correct or hide their data, an Administrator does it. **[UC-24 Correct Lecturer Data]**

**Outcome:** Course Profiles and Lecturer Profiles show current official data, each with the date of its last update.
