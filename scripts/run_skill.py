#!/usr/bin/env python3
"""Python runner and input validator for doc-book-course-chapter-architect."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
