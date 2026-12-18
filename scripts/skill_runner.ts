import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "418",
  "slug": "doc-book-course-chapter-architect",
  "title": "Outlining Non-Fiction Books, Guides, and Course Syllabi",
  "description": "Architects comprehensive outlines for non-fiction books, technical handbooks, and multi-module course syllabi with clear learner progression, chapter blueprints, and practical exercises.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Topic & Reader Transformation",
      "detail": "Subject matter, target reader/student level, and what they can do after finishing."
    },
    {
      "field": "Format & Scope",
      "detail": "Book (chapter count / target word count) or Course (module count / hours of instruction)."
    },
    {
      "field": "Core Pillars & Prerequisites",
      "detail": "Key themes to cover, assumed starting knowledge, and explicit out-of-scope topics."
    },
    {
      "field": "Hands-On Artifacts",
      "detail": "Projects, exercises, templates, or quizzes to reinforce each module."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define the Reader Persona and Transformation Promise",
      "actions": [
        "Write a 1-paragraph positioning statement defining who the book/course is for, who it is NOT for, and the concrete skill gained.",
        "List 4-6 overarching Learning Outcomes using measurable verbs (build, diagnose, design, evaluate)."
      ]
    },
    {
      "stepTitle": "Sequence the Parts and Macro-Arc",
      "actions": [
        "Group chapters/modules into 3-4 logical Parts (e.g., Foundations -> Core Workflows -> Production & Scale -> Case Studies).",
        "Check prerequisite dependencies so no chapter requires a concept taught later."
      ]
    },
    {
      "stepTitle": "Build Chapter-by-Chapter / Module Blueprints",
      "actions": [
        "For every chapter/module, specify: Title, 1-sentence Objective, 3-5 Subsections, Key Takeaway, and Exercise/Project.",
        "Assign an estimated word count (books) or duration (courses) to each unit for balanced pacing."
      ]
    },
    {
      "stepTitle": "Design Capstone and Reinforcement Loops",
      "actions": [
        "Include hands-on checkpoints, checklists, or quizzes at the end of each Part.",
        "Ensure the final chapter or capstone ties all earlier modules together in a realistic scenario."
      ]
    },
    {
      "stepTitle": "Audit Scope Creep and Pacing",
      "actions": [
        "Cut or move tangential topics to an Appendix or Bonus section to protect the core arc.",
        "Verify total word count or instructional hours match the target format."
      ]
    }
  ],
  "rules": [
    "Chapter Blueprint Formula: Hook + 3-5 Core Sections + Worked Example + Practice Exercise + Key Takeaways.",
    "Bloom's Alignment: Match exercises to the chapter's level (Apply/Build for practical guides, Analyze/Evaluate for advanced topics).",
    "Scope Guardrail: Explicitly list 3-5 'What This Does Not Cover' topics in the Preface/Overview."
  ],
  "pitfalls": [
    "Front-loading 4 chapters of dry theory before the learner builds or applies anything.",
    "Creating wildly uneven chapters (e.g., Chapter 2 is 800 words while Chapter 5 is 9,000 words).",
    "Listing vague chapter titles ('Advanced Topics', 'Miscellaneous') with no clear learning outcome."
  ],
  "checklist": [
    "Reader/Learner Positioning Statement and 4-6 measurable Learning Outcomes.",
    "Full Table of Contents / Syllabus organized into Parts with balanced word/time budgets.",
    "Detailed blueprint for every chapter/module (Objective, Subsections, Exercise, Takeaway).",
    "Prerequisite dependency check and out-of-scope list completed."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
