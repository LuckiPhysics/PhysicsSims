# Instructions for AP Physics 1 mini-lessons (PhysicsSims)

This repo is published with GitHub Pages at https://luckiphysics.github.io/PhysicsSims/ (repo: LuckiPhysics/PhysicsSims).

> **New lesson work now happens in a separate repo.** This repo is the public shelf: add only things meant to be public, and never move, rename, or delete existing files (printed QR codes point at `ap1/`). Edit listing pages here by hand; don't run `gen.py` on this repo. `_config.yml` keeps the CLAUDE.md files off the website; list any new one there too.

Every flipped-classroom unit follows the format set by `ap1/momentum/ml1-momentum.html`. Use that file as the reference.
**Honors Physics lessons:** also read `honors/CLAUDE.md`. It covers Honors notation (E<sub>g</sub>, E<sub>el</sub>, LOL diagrams, no open/closed systems) and how to port the AP Energy review lessons.

## Ground rules
- **Never change an existing file without asking first.** Adding new files is fine.
- **Assessments are off-limits.** Never open the teacher's tests or quizzes (in Google Drive or anywhere else), and never put assessment content (question wording, numbers, diagrams, or answer choices) in this repo. Use only the unit's `unit-N-assessment-blueprint.md` in `teaching-materials`, which lists topics, skills, and results by topic. Practice problems must not copy or closely paraphrase a test item.
- **No teaching to the test.** The CED (with the slides) decides what gets taught; the blueprint is only a check. Build the unit map from the CED first, with every learning objective given a place, and open the blueprint only after the map is done. Use it to (1) flag gaps to the teacher, not fill them silently, (2) shape wrong-answer feedback around the misconceptions it lists, and (3) plan review and reteaching from results. Never give a topic more time because it is tested, or less because it isn't. A topic the blueprint marks "assessed later" is as important as any other.
- Put each unit's files in `ap1/<unit>/` (for example, `ap1/momentum/`). Name files `ml<N>-<topic>.html` and `ml<N>-<topic>-notes.pdf`.
- Answer keys and anything with answers for the teacher go in the unit's materials folder, **not** in this repo, because the site is public.
- Build from the teacher's materials in this order: slides first, then the CED for anything the slides skip. Use the binder pages for lab names and practice problems.
- **Binder lookup:** don't read the 241-page binder PDF directly. Start with `teaching-materials/General AP Physics 1 Materials/binder-index.md` (every lab, problem set, notes guide, and worksheet with PDF page numbers), then open only the matching unit file in `binder-text/`. Render a page image only when its diagram or table matters.
- **CED lookup:** don't read the CED PDF directly. Start with `teaching-materials/General AP Physics 1 Materials/ced-index.md`, then open the unit's file in `ced/` (learning objectives, essential knowledge, boundary statements, skills, equations, sample activities). Use `ced/lo-checklist.csv` to start each unit's coverage table. Boundary statements say what is *not* on the AP exam, so don't spend mini-lesson time beyond them.
- Plan the whole unit before building: a day-by-day map with which days get a mini-lesson, what each one covers, and a 5-minute opener for the next class. No mini-lesson is due on a lab or test day. Stop for the teacher's review after the map and after the first prototype.
- Every unit map ends with a **coverage table**: one row per CED learning objective, with where it is taught (mini-lesson, class day, lab, practice) and where it is assessed (this unit's test, a later unit, or AP exam only). Thin or missing rows are raised with the teacher.

## Mini-lesson requirements
- **Self-contained HTML.** No outside libraries, fonts, CDNs, or images. Inline all CSS and JS, and draw diagrams as inline SVG.
- **iPad-first.** Students use school iPads, not laptops.
  - Tap targets at least 48px tall, and main buttons 56px.
  - Say "tap," never "click."
  - Must work in portrait, with no sideways scrolling.
  - Body text at least 18px, single column, max width about 720px.
  - The iPad number pad has no minus key, so give numeric answers a big ± toggle button next to the input.
  - Use `touch-action: manipulation` on buttons, and respect `env(safe-area-inset-bottom)`.
- **Light and dark mode.** Follow the system setting, plus a Theme button that cycles Auto / Light / Dark. The localStorage read/write must be wrapped in try/catch.
- **Length:** 10–15 minutes, in short chunks, one per screen, with a progress bar and fixed Back / Next buttons at the bottom.
- **Structure:**
  1. A start screen where the student types their name (required to start), with the due date and a "have your notes sheet out" reminder.
  2. 3–4 concept chunks. Each chunk has an orange "Notes · Box X" tag that matches a box on the guided-notes sheet. Include at least one interactive piece, such as a slider or a tap-to-reveal step.
  3. One worked example, taken from the teacher's slides, shown one step at a time ("Tap to show the next step").
  4. 2–3 check questions, one per screen.
     - Give instant feedback. Wrong-answer feedback targets the specific mistake, such as a sign error.
     - Students get up to 3 tries before moving on.
     - Record first-try results.
  5. A results card for students to screenshot. It shows:
     - name, date and time, and the lesson title
     - first-try score
     - each question marked "first try," "after N tries," or "review in class"
     - a "notes sheet done" self-check
     - an optional "still unsure about" note
     - a short check code
     Put the iPad screenshot instructions above the card: top button + volume up, or top button + Home on older iPads. Students turn screenshots in on **OnCampus**.
- **Look:** neutral slate backgrounds with the school's maroon and gold as accents only, never full coverage (chosen look: "sample C").
  - Buttons, links, and the progress bar are maroon (`--accent: #7a1f2e`; `#c05467` in dark mode, with light text links `#e6a3ae`).
  - Each card gets a thin gold top edge (`--gold: #e8bf55`). Notes tags stay amber.
  - Physics colors don't change: blue/red carts, green/red feedback.
  - The theme block is at the end of the lesson CSS; copy it from `ap1/momentum/ml1-momentum.html`.
- **Back link:** put a "← Unit N: Name" link at the top that goes to the unit page (`index.html` in the same folder).
- **Teacher view:** every mini-lesson supports `?teacher` at the end of its URL (copy the block from `ml1-momentum.html`). It shows:
  - all parts on one page, labeled "Part N of M"
  - every tap-to-reveal step opened
  - correct answers highlighted, with the feedback students get for each wrong answer
  - a sample results card
  - no bottom nav and no gating
  - a `noindex` tag
  List each lesson on the unlisted `teacher/index.html`, with Teacher view, Student view, and Notes PDF buttons. Never link to the teacher page from student pages. The site is public, so treat it as unlisted, not private.

## Notation (from Unit 4 ML6 on)
- **No prime marks** (v′). They are hard to see and track.
- **Use i and f subscripts** for before and after: v<sub>i</sub>, v<sub>f</sub>. With two objects, put the object first: v<sub>Ai</sub>, v<sub>Bf</sub>.
- **Multi-stage problems** (e.g., the ballistic pendulum): label the moments as locations a, b, c, d on the diagram, and use those letters as subscripts (v<sub>b</sub>, v<sub>c</sub>). Include a one-line key under the diagram, e.g., "a spring compressed · b just before the catch."
- Use the same notation on the notes sheet and KEY.

## Guided-notes PDF requirements
- One page, letter size, printable, with matching boxes A, B, C, and so on, in the same order as the lesson's notes tags.
- Diagrams are already drawn, so students fill in key ideas in blanks instead of copying slides.
- Each box's diagram must be the same kind of picture as the lesson part with that tag. If the lesson shows a force bar, the box shows a force bar, not a graph that a later lesson introduces. Before shipping, compare every box with its lesson part.
- A work space for each check question, plus a "Big idea in one sentence" line.
- A QR code in the header that opens the lesson on the iPad camera. Decode it to confirm the address is correct.
- Also make an answer-key version (blanks filled in), saved outside this repo (in the private `teaching-materials` repo, in the unit's materials folder).
- **Combined PDFs, rebuilt every time a notes sheet is added or changed:**
  - `ap1/<unit>/<unit>-all-notes.pdf` holds every student notes sheet for the unit, in lesson order. The unit page links to it as "Print all notes sheets."
  - `<unit>-all-notes-KEY.pdf` holds all the answer keys and lives in `teaching-materials`, next to the individual keys.
  - One-page sheets go back to back, so double-sided printing puts two lessons on one sheet. If a sheet ever runs to an odd number of pages greater than 1, add a blank page after it so the next lesson starts on a new sheet.

## Unit workflow (how Unit 4: Momentum was run; repeat it)
- **Tools:** the build scripts live in the private `teaching-materials/tools/` folder (see its README): shared lesson CSS and engine, notes-PDF builder, combined-PDF script, listing-page generator, smoke test, openers deck, sub-plan template. Use them instead of rebuilding, so every unit looks and feels the same.
- **Unit map:** a living doc with a day-by-day table (date, class activity, what's due), then a short section per mini-lesson. Keep it updated when the calendar shifts.
- **Mini-lesson days:** a lesson can be due on a quiz day (quizzes take ~30 min of the block) or a lab day (as a pre-lab or tie-in to an earlier unit). None is due on a unit test day. Optional lessons are marked "Optional."
- **Mastering Physics:** check each lesson against that unit's assigned Mastering problems so the lessons prepare students for the homework. Practice problems use new numbers, not Mastering's.
- **Slides:** the teacher keeps the class Google Slides deck (with its date slides for pacing). Give a list of slides the lessons now cover, so he can fly over them in class. Openers and "Tonight" closers for each day go in a separate deck (pptx imported to Google Slides), with answers in the speaker notes, plus a list of where to place each one.
- **In-class pages:** for practice days and sub days, add self-checking pages to the unit folder (for example `practice-impulse.html`), built on the shared engine, with a results card, a back link, and `?teacher`. List them under "In-class pages" on the unit page and on the teacher page. Pages for a sub who doesn't know physics must run themselves.
- **Sub plans:** one printable page per day (timed plan, what goes on OnCampus, a backup if the site is down, answer key). Save in `teaching-materials`, never in this repo.
- **Syncing:** the teacher commits and pushes with GitHub Desktop and works from more than one computer, so remind him to Fetch/Pull first. When saving into his folders, check file sizes afterward.

## Before handing off
- Test in Playwright with an iPad device profile in both light and dark mode: walk through every step, check that there are no console errors, and check that there is no horizontal scroll.
- Render the notes PDF and look at it, and confirm it's exactly one page.
- **Site layout.** The hub's Physics button opens `index.html`, which links to three sections:
  - `simulations/index.html` lists the sims. The sim files themselves stay at the repo root so old links keep working.
  - `ap1/index.html` has AP Physics 1 unit cards. Each live unit has its own page, such as `ap1/momentum/index.html`, listing that unit's mini-lessons with "Start lesson" and "Notes sheet (PDF)" buttons.
  - `honors/index.html` has Honors Physics unit cards (Energy, Circuits, Forces, Motion, Waves). Live units have pages such as `honors/circuits/index.html`.
- **When a new mini-lesson is ready,** turn on its card on the unit page by replacing "Opens soon" with the two buttons. When a new unit starts, turn on its card on the course page and create its unit page in the same style. These pages share the same inline CSS, so copy it from an existing page.
- Updating these listing pages is expected when adding lessons. Any other change to existing files still needs the teacher's OK first.
- Tell the teacher what to push in GitHub Desktop (Commit to main, then Push origin).
