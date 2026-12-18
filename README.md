# Outlining Non-Fiction Books, Guides, and Course Syllabi (Lập dàn ý sách phi hư cấu, cẩm nang và giáo trình khóa học)

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-book-course-chapter-architect` | **License:** MIT

- **EN:** Architects comprehensive outlines for non-fiction books, technical handbooks, and multi-module course syllabi with clear learner progression, chapter blueprints, and practical exercises.
- **VI:** **Lập dàn ý sách phi hư cấu, cẩm nang và giáo trình khóa học** - Kiến trúc dàn ý toàn diện cho sách phi hư cấu, sổ tay kỹ thuật và giáo trình nhiều học phần với lộ trình tiến bộ rõ ràng, khung từng chương và bài tập thực hành.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Outlining Non-Fiction Books, Guides, and Course Syllabi** (**Lập dàn ý sách phi hư cấu, cẩm nang và giáo trình khóa học**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Planning a technical book proposal, comprehensive field guide, or multi-chapter ebook.
- Designing a structured online course syllabus, workshop curriculum, or cohort bootcamp.
- Reorganizing scattered notes and blog posts into a cohesive, progressive curriculum.

**Sample Prompts (EN / VI):**
- *"Use `doc-book-course-chapter-architect` to execute Outlining Non-Fiction Books, Guides, and Course Syllabi for my current project."*
- *"Áp dụng skill `doc-book-course-chapter-architect` (Lập dàn ý sách phi hư cấu, cẩm nang và giáo trình khóa học) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Outlining Non-Fiction Books, Guides, and Course Syllabi."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Transformation-driven design: define the exact before-and-after capability of the reader/learner before naming chapters.
- Scaffolded progression: introduce concepts only when needed, building from concrete wins to advanced synthesis.
- Consistent chapter anatomy: every chapter or module follows a predictable rhythm (Hook -> Core Concept -> Worked Example -> Practice).

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Topic & Reader Transformation** | Subject matter, target reader/student level, and what they can do after finishing. |
| **Format & Scope** | Book (chapter count / target word count) or Course (module count / hours of instruction). |
| **Core Pillars & Prerequisites** | Key themes to cover, assumed starting knowledge, and explicit out-of-scope topics. |
| **Hands-On Artifacts** | Projects, exercises, templates, or quizzes to reinforce each module. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Topic & Reader Transformation": "<Subject matter, target reader/student level, and>",
  "Format & Scope": "<Book (chapter count / target word count) or Cour>",
  "Core Pillars & Prerequisites": "<Key themes to cover, assumed starting knowledge,>",
  "Hands-On Artifacts": "<Projects, exercises, templates, or quizzes to re>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Define the Reader Persona and Transformation Promise
  - Write a 1-paragraph positioning statement defining who the book/course is for, who it is NOT for, and the concrete skill gained.
  - List 4-6 overarching Learning Outcomes using measurable verbs (build, diagnose, design, evaluate).

### Step 2: Sequence the Parts and Macro-Arc
  - Group chapters/modules into 3-4 logical Parts (e.g., Foundations -> Core Workflows -> Production & Scale -> Case Studies).
  - Check prerequisite dependencies so no chapter requires a concept taught later.

### Step 3: Build Chapter-by-Chapter / Module Blueprints
  - For every chapter/module, specify: Title, 1-sentence Objective, 3-5 Subsections, Key Takeaway, and Exercise/Project.
  - Assign an estimated word count (books) or duration (courses) to each unit for balanced pacing.

### Step 4: Design Capstone and Reinforcement Loops
  - Include hands-on checkpoints, checklists, or quizzes at the end of each Part.
  - Ensure the final chapter or capstone ties all earlier modules together in a realistic scenario.

### Step 5: Audit Scope Creep and Pacing
  - Cut or move tangential topics to an Appendix or Bonus section to protect the core arc.
  - Verify total word count or instructional hours match the target format.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Chapter Blueprint Formula: Hook + 3-5 Core Sections + Worked Example + Practice Exercise + Key Takeaways.
- Bloom's Alignment: Match exercises to the chapter's level (Apply/Build for practical guides, Analyze/Evaluate for advanced topics).
- Scope Guardrail: Explicitly list 3-5 'What This Does Not Cover' topics in the Preface/Overview.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Front-loading 4 chapters of dry theory before the learner builds or applies anything.
- [!] Creating wildly uneven chapters (e.g., Chapter 2 is 800 words while Chapter 5 is 9,000 words).
- [!] Listing vague chapter titles ('Advanced Topics', 'Miscellaneous') with no clear learning outcome.

### Verification Checklist
- [ ] Reader/Learner Positioning Statement and 4-6 measurable Learning Outcomes.
- [ ] Full Table of Contents / Syllabus organized into Parts with balanced word/time budgets.
- [ ] Detailed blueprint for every chapter/module (Objective, Subsections, Exercise, Takeaway).
- [ ] Prerequisite dependency check and out-of-scope list completed.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-book-course-chapter-architect.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-book-course-chapter-architect` (Windows) or `~/.gemini/config/plugins/doc-book-course-chapter-architect` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-book-course-chapter-architect/` into `.agents/skills/doc-book-course-chapter-architect` or `.claude/skills/doc-book-course-chapter-architect`.

### Repository Layout / Cấu trúc tệp
```text
doc-book-course-chapter-architect/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-book-course-chapter-architect/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
