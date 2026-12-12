# Product Vision

> [!NOTE]
> Terms written with capital letters (Course, Teaching Assignment, Opinion, …) are defined in the [glossary](./GLOSSARY.md).

## Vision statement

For **students of Poznan University of Technology (PUT)** who need reliable, structured information about courses and lecturers to plan and get through their studies, **PutWiki** is a web application that brings official information about Courses and Lecturers together with the experience of other Students.

Unlike scattered official pages, outdated student tutorials and closed chat groups, PutWiki keeps official data up to date automatically, ties every Opinion to classes its author actually took part in, and lets Students share their experience under a Nickname without revealing who they are.

## Problem

Information about courses and lecturers at PUT is fragmented across official pages, course cards, USOS and many informal student channels. Much of it is outdated, its quality varies, and opinions shared in chat groups and other places are hard to find, impossible to verify and could get lost every year. Students struggle to find reliable, centralized and up-to-date information to make informed academic decisions.

## Stakeholders

- **PUT students**
  _Goal:_ Get easy access to reliable, structured and up-to-date information about Courses and Lecturers, and share their own experience safely.

- **Lecturers**
  _Goal:_ Have their official data presented accurately and be discussed only in the context of classes they actually taught.

- **Project team members**
  _Goal:_ Build a valuable, maintainable product, develop technical and organizational skills, and deliver a high-quality solution.

- **AKAI**
  _Goal:_ Strengthen its portfolio with a meaningful student-driven initiative and increase engagement within the academic community.

- **Politechnika Poznańska**
  _Goal:_ Improve transparency, enhance the quality of education through feedback loops, and increase student satisfaction.

## Product principles

These principles settle scope questions that the requirements do not answer directly.

1. **Official information is imported or linked, never rewritten.** PutWiki shows official data taken from PUT sources and links to official pages for anything binding, such as course ECTS cards and regulations. It does not edit official data by hand.
2. **Pseudonymity comes first.** PutWiki keeps Students pseudonymous: it stores no Student's name, student number, email address or USOS identifier, and Students appear only under their Nickname.
3. **Experience is tied to what a Student actually attended.** Opinions and Ratings are about a Teaching Assignment, and PutWiki accepts them only from authors whose Participation in it USOS reported.
4. **Moderation stays light.** Automatic Content Checks and Reports from Students do most of the work, so a small team of Administrators can keep up.
5. **PutWiki is for PUT students only.** Everything except the Welcome Page requires signing in through USOS.

## Scope

### MVP

PutWiki is meant for all PUT students. It starts small and grows one Study Programme at a time.

The MVP covers the **Informatyka** Field of Study at the Faculty of Computing and Telecommunications, **first-cycle**, in both **full-time and part-time** Study Modes, i.e. the Study Programmes `S1Inf1` and `N1Inf1`. Further Fields of Study, other faculties and second-cycle studies, which add specialisations, follow after the MVP. The model is therefore generic: a new Study Programme is added by listing its USOS programme code and its Field of Study in the configuration, not with code changes.

In the MVP Administrators work only through the API, without a user interface. An Administrator panel follows after the MVP.

What PutWiki does is described as [business cases](./business-cases.md):

| Business case | What it gives |
|---|---|
| BC1 Joining PutWiki | A PUT student gets an Account through USOS without revealing who they are. |
| BC2 Researching a course | A Student learns what to expect from a Course and its Lecturers. |
| BC3 Sharing experience | A Student Publishes Opinions and Ratings about classes they took part in, and others Vote on them. |
| BC4 Managing own account | A Student controls their Nickname, their content and their Account. |
| BC5 Moderating content | Students and Administrators keep Opinions and Nicknames lawful and civil. |
| BC6 Keeping data current | Official data stays up to date without manual upkeep. |

### Out of scope

PutWiki deliberately does not:

- **Host files** such as notes or past exams. Storage is costly and uploaded material raises copyright issues.
- **Copy official documents** such as syllabi or course cards, or publish official or legal information. PUT is responsible for these, so PutWiki links to them instead.
- **Provide communication between Students**, such as chats, comments on Opinions. Existing channels already do this.
- **Accept Opinions about a Lecturer, a Course or a Study Programme as a whole.** An Opinion is always about one Teaching Assignment.
- **Let authors edit Opinions.** An author can delete an Opinion and write a new one.
