#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
