# Business Rules

> [!NOTE]
> Terms written with capital letters (Course, Teaching Assignment, Opinion, …) are defined in the [glossary](../GLOSSARY.md).

Business rules are the constraints PutWiki enforces regardless of how a given use case is implemented. The [use cases](./functional.md) refer to them instead of repeating them, so each rule is stated once, here.

Conventions:

- Rules are numbered `BR-01`, `BR-02`, … in one sequence. A number never changes and is never reused, even if the rule is dropped. Tests and issues refer to rules by their number.
- Each rule follows one of the [EARS](https://alistairmavin.com/ears/) patterns:
  - _always_: "PutWiki MUST …",
  - _event_: "When …, PutWiki MUST …",
  - _state_: "While …, PutWiki MUST …",
  - _unwanted behaviour_: "If …, then PutWiki MUST …".
- The keywords MUST, MUST NOT, SHOULD and MAY are used as defined in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119).

## Access and accounts

### BR-01 Visitor access

While a person is not signed in, PutWiki MUST show them only the Welcome Page.

### BR-02 Account creation

When a person without an Account signs in through USOS, PutWiki MUST create an Account for them only if USOS reports them as currently studying at PUT.

### BR-03 Student Status refresh

When a Student signs in, PutWiki MUST set their Student Status to Active Student if USOS reports them as currently studying at PUT, and to Former Student otherwise. PutWiki MUST end every session at the latest 30 days after the sign-in that started it, so that Student Status and Participation are refreshed at least that often.

### BR-04 Publishing eligibility

PutWiki MUST let a Student Publish only while they are an Active Student without a Posting Restriction.

### BR-05 Former Student is read-only

While a Student is a Former Student, PutWiki MUST NOT let them change anything in PutWiki, except deleting their own Opinions, withdrawing their own Votes and Ratings, Reporting Opinions and deleting their Account.

### BR-06 Administrator role

PutWiki MUST NOT let anyone obtain the administrator role through PutWiki. The project team grants it outside PutWiki.

### BR-54 Independent roles

PutWiki MUST let an Administrator review Reports, remove and restore Opinions, reset Nicknames, impose and lift Posting Restrictions, start Data Imports and hide or show Lecturer data regardless of their Student Status and of any Posting Restriction. What an Administrator may do as a Student MUST depend only on the rules for Students, never on the administrator role.

### BR-07 Onboarding

When a Student signs in for the first time, PutWiki MUST show them Onboarding. The Student MAY skip it at any step. PutWiki MUST NOT show Onboarding to the same Account again.

## Nickname

### BR-08 Nickname format

A Nickname MUST be 3 to 30 characters long after trimming surrounding spaces. It MUST start and end with a letter or a digit, MUST contain only letters, digits, spaces, hyphens and underscores, and MUST NOT contain two spaces in a row. It MUST NOT contain words from the list of forbidden words used by the Content Check ([BR-24](#br-24-no-forbidden-words)).

### BR-09 Nickname uniqueness

PutWiki MUST NOT give one Nickname to two Accounts. Two Nicknames that differ only in letter case are the same Nickname.

### BR-10 Nickname change frequency

If a Student changed their Nickname less than 30 days ago, then PutWiki MUST reject a new Nickname and tell them when they can change it. Setting the first Nickname is not a change and does not start this period. An Active Student MAY set a Nickname after a Nickname Reset (BR-64) at any time, but doing so starts this period.

### BR-11 Nickname cannot be removed

PutWiki MUST NOT let a Student remove their Nickname once it is set. Only a Nickname Reset (BR-64) takes it away.

### BR-12 Current Nickname is shown

Wherever PutWiki shows the author of an Opinion, it MUST show the author's current Nickname, including on Opinions published before a Nickname change. While the author has no Nickname after a Nickname Reset (BR-64), PutWiki MUST show instead that an Administrator reset their Nickname, and MUST NOT link to their Public Profile.

### BR-13 Nickname required for Opinions

If a Student without a Nickname tries to Publish an Opinion, then PutWiki MUST ask them to set a Nickname first.

## Opinions

### BR-14 Participation check

PutWiki MUST accept an Opinion or a Rating about a Teaching Assignment only from a Student who has Participation in it.

### BR-15 Missing Participation

If a Student without Participation in a Teaching Assignment tries to Publish an Opinion or a Rating about it, then PutWiki MUST refuse and tell them that signing in again through USOS refreshes their Participation.

### BR-53 Participation refresh

When a Student signs in, PutWiki MUST record their Participation in every Teaching Assignment in PutWiki to which a Class Group that USOS reports for them belongs. A Class Group of a Teaching Assignment that is not in PutWiki, or of a Term that has not started, gives no Participation. PutWiki MUST keep Participation that USOS no longer reports, and MUST NOT store the Class Group or the Academic Year of a Participation.

### BR-16 One Opinion per Teaching Assignment

PutWiki MUST NOT let a Student have more than one published Opinion about the same Teaching Assignment.

### BR-26 Daily limit

If a Student has Published 10 Opinions within the last 24 hours, then PutWiki MUST reject their next Opinion until the oldest of them is more than 24 hours old, and MUST tell them when they can Publish an Opinion again. Opinions their author has deleted MUST NOT count towards the limit; removed Opinions MUST count.

### BR-17 Removal closes the Teaching Assignment

While PutWiki keeps a Student's removed Opinion about a Teaching Assignment (BR-38), PutWiki MUST reject any further Opinion of that Student about that Teaching Assignment. Deleting the Account ends this, because BR-38 then erases the removed Opinion.

### BR-18 No editing

PutWiki MUST NOT let anyone change the text of a published Opinion.

### BR-19 What an Opinion shows

PutWiki MUST show an Opinion with its text, its author's Nickname, the month and year of its publication, its Vote Balance and its Teaching Assignment (Course, Class Type and Lecturer). PutWiki MUST NOT show the exact publication date or the Academic Year in which the author took part.

### BR-20 Opinions about Inactive Teaching Assignments

PutWiki MUST accept Opinions and Ratings about an Inactive Teaching Assignment under the same rules as for any other Teaching Assignment.

### BR-21 Deleting an own Opinion

When an author deletes their Opinion, PutWiki MUST delete its Votes and MUST let the author Publish a new Opinion about the same Teaching Assignment.

## Content Check

### BR-22 Opinion length

An Opinion MUST be 30 to 2000 characters long.

### BR-23 No links

An Opinion MUST NOT contain web addresses.

### BR-24 No forbidden words

An Opinion MUST NOT contain words from the list of forbidden words maintained by the project team.

### BR-25 No duplicates

An Opinion MUST NOT have the same text as another Opinion of the same author that PutWiki still keeps.

### BR-27 Reason for rejection

If an Opinion fails the Content Check, then PutWiki MUST reject it and tell the Student which rule it broke.

## Ratings

### BR-28 Rating scale

A Rating MUST be a whole number of stars from 1 to 5. A Student MUST NOT have more than one Rating per Teaching Assignment. They MAY change it while BR-04 lets them Publish, and MAY withdraw it at any time.

### BR-29 Rating threshold

PutWiki MUST NOT show the average Rating of a Teaching Assignment until it has at least 3 Ratings. Until then it MUST show only that there are not enough Ratings yet.

### BR-30 Course average

PutWiki MUST compute the average Rating of a Course as the average of all Ratings of its Teaching Assignments, and MUST NOT show it until the Course has at least 3 Ratings.

## Votes

### BR-31 One Vote per Opinion

A Vote MUST be either up or down. A Student MUST NOT have more than one Vote per Opinion. They MAY change it while BR-04 lets them Publish, and MAY withdraw it at any time.

### BR-32 No Votes on own Opinions

PutWiki MUST NOT let a Student Vote on their own Opinion.

### BR-33 Votes are anonymous

PutWiki MUST NOT show anyone who cast a Vote.

### BR-34 Vote Balance

The Vote Balance of an Opinion MUST be its number of up Votes minus its number of down Votes.

## Public Profile

### BR-35 What a Public Profile shows

A Public Profile MUST show only the Nickname, the month and year the Account was created, the number of published Opinions and the sum of their Vote Balances. Only Opinions visible to all Students count: removed Opinions and Opinions kept under BR-37 do not. It MUST NOT list the Student's Opinions or Ratings.

## Deletion and retention

### BR-36 Account deletion

When a Student deletes their Account, PutWiki MUST immediately erase the Account with all its Opinions, Votes, Ratings and Reports, except for Opinions kept under BR-37 and a Posting Restriction kept under BR-56.

### BR-37 Keeping reported content

If an Opinion is deleted by its author, or together with their Account, while there is a Report about it, then PutWiki MUST hide it from everyone except Administrators, MUST keep it linked to its author's Pseudoanonymous Identity, so that an Administrator can still impose a Posting Restriction on the author, and MUST erase it once no Report about it is left, at the latest 30 days after the deletion.

### BR-38 Keeping removed Opinions

PutWiki MUST keep a removed Opinion visible only to its author and to Administrators for 6 months after the Removal, and MUST erase it afterwards, or earlier if its author deletes their Account. PutWiki MUST NOT let the author delete a removed Opinion on its own. This does not apply to an Opinion its author deleted before the Removal: PutWiki MUST erase it as BR-37 states.

### BR-56 Posting Restriction outlives the Account

When a Student with a Posting Restriction deletes their Account, or an Administrator imposes a Posting Restriction on the author of an Opinion kept under BR-37 whose Account was deleted, PutWiki MUST keep the Posting Restriction, linked only to their Pseudoanonymous Identity, until it ends or an Administrator lifts it. If the same person has or creates a new Account meanwhile, PutWiki MUST give the Posting Restriction to the new Account.

### BR-60 Erasing Reports

When PutWiki erases an Opinion, it MUST erase all Reports about it. When a Student deletes their Account, PutWiki MUST erase the Reports they sent.

## Moderation

### BR-39 Report content

A Report MUST have one reason category (illegal content, personal attack, spam or other). A Student MUST NOT Report their own Opinion, or Report an Opinion again before an Administrator has decided on their earlier Report about it.

### BR-40 Resolving Reports

When an Administrator decides on a Report, PutWiki MUST apply the decision to all Reports about the same Opinion, MUST record the decision and MUST then erase those Reports. PutWiki MUST NOT show the decision to the Students who sent them.

### BR-41 Reason for Removal

A Removal MUST have one reason category from BR-39. PutWiki MUST show the author of the removed Opinion the reason category and the contact email address through which they can ask for the Removal to be reviewed.

### BR-61 Restoring a removed Opinion

When an Administrator restores a removed Opinion, PutWiki MUST publish it again with its Votes, MUST end its Removal and MUST show its author that it was restored. PutWiki MUST NOT restore an Opinion it no longer keeps under BR-38.

### BR-42 Posting Restriction

A Posting Restriction MUST have one reason category from BR-39 and an end date at most 6 months after it is imposed. PutWiki MUST show the restricted Student the reason category, the end date and the contact email address through which they can ask for the Posting Restriction to be reviewed. It MUST end on its end date, or earlier if an Administrator lifts it. Deleting the Account MUST NOT end it (BR-56). PutWiki MUST NOT impose a Posting Restriction on a Student who already has one, and MUST NOT extend a Posting Restriction.

### BR-64 Nickname Reset

When an Administrator resets a Student's Nickname, PutWiki MUST take the Nickname away from the Account and make it free for any other Account at once. PutWiki MUST NOT let the same Account set the reset Nickname again. A Nickname Reset MUST have one reason category from BR-39. PutWiki MUST show the Student the reason category and the contact email address through which they can ask for the Nickname Reset to be reviewed.

### BR-43 No lookup by personal data

PutWiki MUST let an Administrator reach a Student only through that Student's Opinions or their Posting Restriction. PutWiki MUST NOT offer a way to find an Account by data about the person.

### BR-55 No self-moderation

PutWiki MUST NOT let an Administrator decide on Reports about their own Opinion, remove or restore their own Opinion, reset their own Nickname, or impose or lift a Posting Restriction on themselves.

## Data

### BR-44 Course identity on import

When a Data Import finds a Course with the same USOS course code as an existing Course, PutWiki MUST update the existing Course instead of creating a new one. PutWiki MUST treat USOS course codes and programme codes as whole identifiers and MUST NOT derive anything from their parts.

### BR-65 One Study Programme per Course

PutWiki MUST assign each Course to exactly one Study Programme in scope and MUST ignore Study Programmes out of scope. If a Data Import finds the USOS course code of an existing Course in another Study Programme in scope, then PutWiki MUST keep the Course in its current Study Programme and MUST record an error in the summary of the Data Import.

### BR-62 Lecturer and Teaching Assignment identity on import

When a Data Import finds a Lecturer with the same USOS identifier as an existing Lecturer, PutWiki MUST update the existing Lecturer instead of creating a new one, even if their name or Academic Title changed. PutWiki MUST NOT recognise a Lecturer by their name, because two Lecturers can share one. PutWiki MUST recognise a Teaching Assignment only by its Lecturer, Course and Class Type, so that the Class Groups of every Term belong to the same Teaching Assignment.

### BR-45 Inactive instead of deleted

When a Data Import finds that a Teaching Assignment had no Class Group in the current Term or in the two Terms before it, PutWiki MUST mark it Inactive and MUST NOT delete it. The current Term is the latest Term that has started. PutWiki MUST mark a Course or a Lecturer Inactive when all their Teaching Assignments are Inactive, and a Course Inactive when it has no Teaching Assignment, and MUST NOT delete them either. When a Data Import finds an Inactive item taught again, PutWiki MUST mark it active again.

### BR-46 Which Lecturers are imported

PutWiki MUST import only Lecturers who have at least one Teaching Assignment.

### BR-58 Inactive Lecturer data

While a Lecturer is Inactive, PutWiki MUST NOT show their contact data or consultation hours.

### BR-59 Exams and internships

When a Data Import finds exams or internships of a Course, PutWiki MUST NOT create Teaching Assignments for them.

### BR-63 Excluded Courses

PutWiki MUST NOT import a Course that the configuration lists as excluded. A Course is excluded when its Class Groups gather Lecturers who do not teach the Students together, such as diploma thesis preparation, where one Class Group has every thesis supervisor as a Lecturer.

### BR-47 Hidden Lecturer data stays hidden

When a Data Import updates a Lecturer, PutWiki MUST keep hidden every piece of their data that an Administrator hid, until an Administrator shows it again.

### BR-49 Showing Grade Distributions

PutWiki MUST show each Grade Distribution separately, with its Class Type, the type of its Exam Report and its Term, one Academic Year at a time, by default the latest Academic Year that has any. PutWiki MUST NOT merge Grade Distributions, because USOS publishes them only as percentages.

### BR-50 Pass Rate

The Pass Rate MUST be the sum of the percentages of the grades in a Grade Distribution that USOS's grading scale marks as passing, at most 100%. Absence (NB) and an incomplete grade (NK) MUST count as not passing.

## Search

### BR-51 Matching names

When a Student searches the Course Catalogue or the Lecturer Catalogue, PutWiki MUST match names regardless of letter case and Polish diacritics, so that "lodz" finds "Łódź".

### BR-52 Inactive items in the catalogues

PutWiki MUST include Inactive Courses in the Course Catalogue and Inactive Lecturers in the Lecturer Catalogue, and MUST mark them as Inactive.
