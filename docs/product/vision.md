# Product Vision

> [!NOTE]
> Terms written with capital letters (Course, Teaching Assignment, Opinion, …) are defined in the [glossary](./GLOSSARY.md).

## Vision statement

For **students of Poznan University of Technology (PUT)**, **PutWiki** is a web application that brings official information about Courses and Lecturers together with the experience of other Students.

Unlike official pages and private chat groups, it keeps both in one place, updates official data automatically and accepts Opinions only from Students who took part in the classes.

## Problem

Information about courses and lecturers at PUT is scattered across official pages, course cards, USOS and informal student channels. Some of it is outdated and its quality varies. Opinions shared in chat groups are hard to find, impossible to verify and easily lost from year to year. This makes it hard for students to make informed academic decisions.

## Stakeholders' Goals

- **PUT students**
  Choose courses and prepare for them with information they can trust, and share their own experience safely.

- **Lecturers**
  Have their official data presented accurately and be discussed only in the context of classes they actually taught.

- **Project team members**
  Build a valuable, maintainable product, develop technical and organizational skills, and deliver a high-quality solution.

- **AKAI**
  Strengthen its portfolio with a meaningful student-driven initiative and increase engagement within the academic community.

## Product principles

1. **Official information is imported or linked, never rewritten.** Nobody edits it by hand in PutWiki.
2. **Pseudoanonymity comes first.** PutWiki keeps Students Pseudoanonymous: it stores no Student's name, student number, email address or USOS identifier, and Students appear only under their Nickname.
3. **Experience is tied to what a Student actually attended.** Opinions and Ratings are always about one Teaching Assignment, never about a Lecturer, a Course or a Study Programme as a whole. PutWiki accepts them only from Students whose Participation in it is verified by USOS.
4. **Moderation takes little effort.** Automatic Content Checks and Reports from Students do most of the work, so a small team of Administrators can handle the rest.
5. **PutWiki is for PUT students only.** Everything except the Welcome Page requires signing in through USOS.

## Scope

### MVP

PutWiki is meant for all PUT students, but the MVP covers only **first-cycle Informatyka** at the Faculty of Computing and Telecommunications, **full-time and part-time** (Study Programmes `S1Inf1` and `N1Inf1`). Further Fields of Study, other faculties and second-cycle studies follow after the MVP.

In the MVP Administrators work only through the API, without a user interface.

What PutWiki does is described in the [business cases](./business-cases.md).

### Out of scope

PutWiki does not:

- **Host files** such as notes or past exams. Storage is costly and uploaded material raises copyright issues.
- **Copy official documents** such as syllabuses or course cards. PUT is responsible for them, so PutWiki links to them instead.
- **Provide communication between Students**, such as chats, comments on Opinions. Existing channels already do this.
