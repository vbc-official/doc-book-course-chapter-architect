#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="418"
SKILL_SLUG="doc-book-course-chapter-architect"
REPO_URL="https://github.com/vbc-official/doc-book-course-chapter-architect.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Topic & Reader Transformation" "Subject matter, target reader/student level, and what they can do after finishing."
  printf '  - %s: %s\n' "Format & Scope" "Book (chapter count / target word count) or Course (module count / hours of instruction)."
  printf '  - %s: %s\n' "Core Pillars & Prerequisites" "Key themes to cover, assumed starting knowledge, and explicit out-of-scope topics."
  printf '  - %s: %s\n' "Hands-On Artifacts" "Projects, exercises, templates, or quizzes to reinforce each module."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Reader/Learner Positioning Statement and 4-6 measurable Learning Outcomes."
  printf '%s\n' "2. [ ] Full Table of Contents / Syllabus organized into Parts with balanced word/time budgets."
  printf '%s\n' "3. [ ] Detailed blueprint for every chapter/module (Objective, Subsections, Exercise, Takeaway)."
  printf '%s\n' "4. [ ] Prerequisite dependency check and out-of-scope list completed."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
