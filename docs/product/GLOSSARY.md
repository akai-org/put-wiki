# PutWiki

Each term below is given in English with its Polish equivalent in parentheses.

See also USOS API vocabulary and diagrams: \
https://apps.usos.edu.pl/developers/api/definitions/vocabulary/
https://apps.usos.edu.pl/developers/api/definitions/diagrams/

## Study programmes

**Field of Study** _(kierunek studiów)_:
A named area of study offered by a faculty, e.g. Informatyka.
_Avoid_: Major, degree course

**Study Level** _(stopień studiów)_:
The cycle of studies: first-cycle (I stopień) or second-cycle (II stopień).
_Avoid_: Degree, degree level

**Study Mode** _(tryb studiów)_:
Whether studies are full-time (stacjonarne) or part-time (niestacjonarne).
_Avoid_: Study type, study form

**Study Programme** _(program studiów)_:
A **Field of Study** offered at one **Study Level** in one **Study Mode**, e.g. full-time first-cycle Informatyka. Identified by its USOS programme code, e.g. `S1Inf1`, taken as a whole: its parts carry no meaning for PutWiki.
_Avoid_: Programme of study, curriculum, degree course

**Academic Year** _(rok akademicki)_:
The yearly teaching cycle in which **Class Groups** run, e.g. 2025/2026.
_Avoid_: cycle

**Term** _(semestr akademicki)_:
The winter or summer half of an **Academic Year**, e.g. winter 2025/2026. USOS identifies it by the year in which the **Academic Year** starts and a letter: `2025Z` is winter 2025/2026 and `2025L` is summer 2025/2026, not summer 2025.
_Avoid_: Semester (for this meaning), session

**Semester** _(semestr)_:
The position of a **Course** in the plan of its **Study Programme**, e.g. semester 3.
_Avoid_: Term (for this meaning)

## Courses and teaching

**Course** _(przedmiot)_:
A subject as defined in one **Study Programme**, identified by its USOS course code taken as a whole, e.g. `S1Inf1>ELEK`. It stays the same **Course** across **Academic Years**, but two **Study Programmes** never share one: `S1Inf1>ANAM` and `N1Inf1>ANAM` are different **Courses**.
_Avoid_: Subject, module

**Class Type** _(forma zajęć)_:
A kind of classes in which a **Course** is taught: lecture, laboratory, tutorial (ćwiczenia), project or seminar. Exams and internships are not **Class Types**, so they have no **Teaching Assignments**.
_Avoid_: Course type, subject type, course form

**Class Group** _(grupa zajęciowa)_:
A group of students taking one **Class Type** of a **Course** in one **Term**, taught by one or more **Lecturers**. Its **Course**, its **Class Type** and each of its **Lecturers** together point to one **Teaching Assignment**, so a **Class Group** taught by N **Lecturers** belongs to N **Teaching Assignments**.

**Lecturer** _(prowadzący)_:
A person who teaches at least one **Class Group**, regardless of their position or **Academic Title**, including doctoral students.
_Avoid_: Academic teacher, teacher, instructor, professor

**Academic Title** _(tytuł / stopień naukowy)_:
A scientific degree or title a **Lecturer** holds, e.g. dr inż. or prof.
_Avoid_: Degree

**Teaching Assignment** _(przydział zajęć)_:
A **Lecturer** teaching one **Class Type** of one **Course**, whatever the **Academic Year** or the number of **Class Groups**. It is what an **Opinion** is about.
_Avoid_: Course type, class, lecturer's course

**Inactive** _(nieprowadzony)_:
The state of a **Teaching Assignment** that had no **Class Group** in the current **Term** or the two **Terms** before it, and of a **Course** or **Lecturer** all of whose **Teaching Assignments** are **Inactive**. An **Inactive** item is kept with all its **Opinions**, never deleted.
_Avoid_: Archived, deleted

**Data Import** _(import danych)_:
The automatic transfer of **Courses**, **Teaching Assignments** and **Lecturers** from official PUT sources into PutWiki, run every day or on an **Administrator**'s request.
_Avoid_: Sync, scraping

## Pages

**Welcome Page** _(strona powitalna)_:
The only page a **Visitor** can see; it invites them to sign in through USOS and tells them what PutWiki offers, how it treats their data and how to contact the team.
_Avoid_: Landing page, home page

**Home Page** _(strona główna)_:
The first page a signed-in **Student** sees, with an overview and a way to the catalogues.
_Avoid_: Dashboard, welcome page

**Onboarding** _(wprowadzenie)_:
The short, skippable sequence of steps a **Student** goes through right after their first sign-in.
_Avoid_: Tutorial, wizard, first-run

**Course Catalogue** _(katalog przedmiotów)_:
The page for finding **Courses** by name and narrowing them by **Study Programme** attributes and by whether they are taught in winter **Terms**, summer **Terms** or both.
_Avoid_: Course list, course search

**Lecturer Catalogue** _(katalog prowadzących)_:
The page for finding **Lecturers** by name and narrowing them by the **Study Programmes** they teach in.
_Avoid_: Lecturer list, lecturer search

**Course Profile** _(profil przedmiotu)_:
The page that presents one **Course**: its official information, its **Teaching Assignments** and what **Students** have shared about them.
_Avoid_: Course page, course card (that is PUT's official syllabus document)

**Lecturer Profile** _(profil prowadzącego)_:
The page that presents one **Lecturer**: their official information, taken only from PUT sources, and their **Teaching Assignments**.
_Avoid_: Lecturer page, teacher profile

**Public Profile** _(profil publiczny)_:
The page that presents an **Account** to other signed-in **Students**.
_Avoid_: Student profile, user profile

**Private Profile** _(profil prywatny)_:
The page that presents an **Account** to its owner only. It shows the **Account**'s data and content and any **Administrator** decisions about them, and lets the owner manage them.
_Avoid_: Account (for this meaning), account page, settings

## Grades

**Exam Report** _(protokół)_:
PUT's official record of final grades for one **Class Type** of a **Course** in one **Term**, kept in USOS. Its type says whether it records an exam, a graded credit (zaliczenie) or a pass/fail credit; the **Exam Report** of an exam belongs to the lecture.
_Avoid_: Protocol, grade sheet

**Grade Distribution** _(rozkład ocen)_:
The share of each final grade in one **Exam Report**, in whole percent, as published by USOS.
_Avoid_: Grade statistics, grade histogram

**Pass Rate** _(zdawalność)_:
The share of passing grades in a **Grade Distribution**.
_Avoid_: Success rate, pass percentage

## Accounts

**Visitor** _(gość)_:
A person who has not signed in. A **Visitor** sees only the **Welcome Page**.
_Avoid_: Guest, anonymous user

**Account** _(konto)_:
A person's identity in PutWiki, created on their first sign-in through USOS, which is allowed only to an **Active Student**. It holds no name, contact data or USOS identifier of the person.
_Avoid_: User, student account, private profile

**Pseudoanonymous Identity** _(tożsamość pseudoanonimowa)_:
The identity PutWiki derives from a person's USOS identifier without storing the identifier itself. It is the same for every **Account** the person ever has, so a **Posting Restriction** stays with it after the **Account** is deleted.
_Avoid_: USOS ID, hashed ID, user ID

**Student** _(student)_:
A person who has an **Account**. Their **Student Status** is either **Active Student** or **Former Student**.
_Avoid_: User, member

**Active Student** _(aktywny student)_:
A **Student** whom USOS reports as currently studying at PUT. Only an **Active Student** without a **Posting Restriction** may **Publish**.
_Avoid_: Verified student, current student

**Former Student** _(były student)_:
A **Student** whom USOS no longer reports as currently studying at PUT, e.g. a graduate. A **Former Student** can read, delete their own content and **Report** **Opinions**, but cannot **Publish**.
_Avoid_: Graduate, alumnus, inactive user

**Student Status** _(status studenta)_:
Whether a **Student** is an **Active Student** or a **Former Student**, as last reported by USOS. It is independent of any **Posting Restriction**.
_Avoid_: Student standing, account status, account state

**Participation** _(udział w zajęciach)_:
The fact that a **Student** was in a **Class Group** of a **Teaching Assignment**, in any **Academic Year**, as reported by USOS. A **Student** may **Publish** an **Opinion** or a **Rating** only about a **Teaching Assignment** they have **Participation** in.
_Avoid_: Enrolment, attendance, registration

**Login Method** _(metoda logowania)_:
A way a person proves they own an **Account**. USOS is the only one an **Account** can be created with. Others can only be added to an existing **Account**.
_Avoid_: Login provider, identity provider

**Administrator** _(administrator)_:
A **Student** whose **Account** has the administrator role, which is granted manually and allows moderating content and maintaining data. The role is independent of their **Student Status** and of any **Posting Restriction**.
_Avoid_: Moderator, admin user, editor

**Nickname** _(pseudonim)_:
The name under which an **Account** appears to others, chosen by its owner.
_Avoid_: Username, display name, login

## Opinions

**Opinion** _(opinia)_:
A plain-text statement written by a **Student** about one **Teaching Assignment** they took part in.
_Avoid_: Review, comment, rating

**Vote** _(głos)_:
A **Student**'s up or down judgement of another **Student**'s **Opinion**; one per **Student** per **Opinion**.
_Avoid_: Like, reaction, upvote (as a noun for both directions)

**Vote Balance** _(bilans głosów)_:
The number of up **Votes** on an **Opinion** minus the number of its down **Votes**.
_Avoid_: Score, karma, likes

**Rating** _(ocena)_:
A **Student**'s score from 1 to 5 stars for one **Teaching Assignment** they took part in; one per **Student** per **Teaching Assignment**, independent of any **Opinion**.
_Avoid_: Course rating, stars, score, grade (a grade is what PUT gives a student)

**Publish** _(publikować)_:
To make an **Opinion** public, cast or change a **Vote**, or give or change a **Rating**. Reporting an **Opinion** and deleting or withdrawing one's own content are not Publishing.
_Avoid_: Post, contribute

## Moderation

**Content Check** _(automatyczna weryfikacja treści)_:
The automatic screening an **Opinion** passes before it is published; an **Opinion** that fails is rejected with a reason.
_Avoid_: Filter, auto-moderation

**Report** _(zgłoszenie)_:
A **Student**'s notice to **Administrators** that an **Opinion** may be illegal or break the rules, with a reason category.
_Avoid_: Flag, complaint, notice

**Removal** _(usunięcie przez administratora)_:
An **Administrator**'s decision to take down an **Opinion**; its author sees that it was removed and why. An **Administrator** can undo it while the **Opinion** is kept, which restores the **Opinion**.
_Avoid_: Moderation, ban, deletion (deletion is what an author does to their own **Opinion**)

**Nickname Reset** _(reset pseudonimu)_:
An **Administrator**'s decision to take a **Student**'s **Nickname** away; the **Student** sees it and why, and can set a new **Nickname** at once.
_Avoid_: Nickname removal, rename, nickname ban

**Posting Restriction** _(blokada publikowania)_:
An **Administrator**'s decision that a **Student** may not **Publish** until a set end date, at most 6 months ahead, or until it is lifted earlier; the **Student** sees it, why and until when. Deleting the **Account** does not end it.
_Avoid_: Ban, ban flag, suspension
